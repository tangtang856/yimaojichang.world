import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

interface IndexNowConfig {
  host: string;
  key: string;
  keyLocation: string;
  endpoint: string;
  stateFile: string;
  logFile: string;
  batchSize: number;
  maxRetries: number;
}

const ROOT = process.cwd();

function loadConfig(): IndexNowConfig {
  const cfgPath = path.join(ROOT, "indexnow.config.json");
  return JSON.parse(fs.readFileSync(cfgPath, "utf-8")) as IndexNowConfig;
}

function verifyKeyFile(config: IndexNowConfig) {
  const keyFilePath = path.join(ROOT, `${config.key}.txt`);
  if (!fs.existsSync(keyFilePath)) {
    throw new Error(`IndexNow key file missing: ${keyFilePath}`);
  }
  const content = fs.readFileSync(keyFilePath, "utf-8").trim();
  if (content !== config.key) {
    throw new Error(`IndexNow key file content mismatch. Expected ${config.key}, got ${content}`);
  }
}

function urlToLocalFile(url: string, host: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.host !== host) return null;
    const p = parsed.pathname;
    if (p === "/" || p === "") return path.join(ROOT, "index.html");
    return path.join(ROOT, p.replace(/^\/+/, ""), "index.html");
  } catch {
    return null;
  }
}

function hashFile(filePath: string): string {
  const content = fs.readFileSync(filePath);
  return crypto.createHash("sha256").update(content).digest("hex");
}

function getSitemapUrls(): string[] {
  const sm = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf-8");
  return [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

function appendLog(logFile: string, entry: Record<string, unknown>) {
  const abs = path.join(ROOT, logFile);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.appendFileSync(abs, JSON.stringify({ timestamp: new Date().toISOString(), ...entry }) + "\n", "utf-8");
}

async function submitBatchWithRetry(
  config: IndexNowConfig,
  urlList: string[],
  dryRun: boolean
): Promise<void> {
  const payload = {
    host: config.host,
    key: config.key,
    keyLocation: config.keyLocation,
    urlList
  };

  if (dryRun) {
    console.log(`[DRY RUN] Would submit ${urlList.length} URL(s) to ${config.endpoint}:`);
    urlList.forEach((u) => console.log(`  - ${u}`));
    return;
  }

  let attempt = 0;
  while (attempt < config.maxRetries) {
    attempt++;
    try {
      const res = await fetch(config.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify(payload)
      });
      const text = await res.text();
      appendLog(config.logFile, {
        attempt,
        status: res.status,
        ok: res.ok,
        urlCount: urlList.length,
        urls: urlList,
        responseBody: text.slice(0, 300)
      });

      if (res.ok || res.status === 202) {
        console.log(
          `IndexNow accepted ${urlList.length} URL(s) (HTTP ${res.status}). Note: Acceptance does NOT guarantee Bing indexing.`
        );
        return;
      }

      if (res.status >= 400 && res.status < 500 && res.status !== 429) {
        throw new Error(`Client error HTTP ${res.status}: ${text}`);
      }
      console.warn(`Attempt ${attempt} failed with HTTP ${res.status}, retrying...`);
    } catch (err) {
      appendLog(config.logFile, {
        attempt,
        error: (err as Error).message,
        urlCount: urlList.length
      });
      if (attempt >= config.maxRetries) throw err;
    }
    await new Promise((r) => setTimeout(r, 1000 * attempt));
  }
}

async function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes("--dry-run");
  const initBaseline = args.includes("--init-baseline");
  const urlFlagIdx = args.indexOf("--url");
  const explicitUrls = urlFlagIdx !== -1 && args[urlFlagIdx + 1] ? [args[urlFlagIdx + 1]] : [];

  const config = loadConfig();
  verifyKeyFile(config);

  const statePath = path.join(ROOT, config.stateFile);
  const prevState: Record<string, string> = fs.existsSync(statePath)
    ? (JSON.parse(fs.readFileSync(statePath, "utf-8")) as Record<string, string>)
    : {};

  const allUrls = getSitemapUrls();
  const nextState: Record<string, string> = { ...prevState };
  let targetUrls: string[] = [];

  if (explicitUrls.length > 0) {
    targetUrls = explicitUrls;
    for (const u of targetUrls) {
      const f = urlToLocalFile(u, config.host);
      if (f && fs.existsSync(f)) nextState[u] = hashFile(f);
    }
  } else {
    for (const u of allUrls) {
      const f = urlToLocalFile(u, config.host);
      if (!f || !fs.existsSync(f)) continue;
      const h = hashFile(f);
      if (prevState[u] !== h) {
        targetUrls.push(u);
        nextState[u] = h;
      }
    }
  }

  if (initBaseline) {
    fs.writeFileSync(statePath, JSON.stringify(nextState, null, 2), "utf-8");
    console.log(`Initialized IndexNow baseline state for ${Object.keys(nextState).length} URLs (0 submitted).`);
    return;
  }

  if (targetUrls.length === 0) {
    console.log("No newly added or modified URLs detected. Skipping IndexNow submission.");
    return;
  }

  for (let i = 0; i < targetUrls.length; i += config.batchSize) {
    const batch = targetUrls.slice(i, i + config.batchSize);
    await submitBatchWithRetry(config, batch, dryRun);
  }

  if (!dryRun) {
    fs.writeFileSync(statePath, JSON.stringify(nextState, null, 2), "utf-8");
  }
}

main().catch((err) => {
  console.error("IndexNow failed:", err);
  process.exit(1);
});
