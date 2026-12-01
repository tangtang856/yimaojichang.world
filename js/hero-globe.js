/* 首页 Hero 全球节点地球交互控制器（纯原生 SVG + JS，零外部库） */
(function () {
  "use strict";

  var globePanel = document.getElementById("hero-globe-panel");
  if (!globePanel) return;

  var airports = Array.isArray(window.YIMAO_AIRPORTS) ? window.YIMAO_AIRPORTS : [];
  var benchmarks = window.YIMAO_BENCHMARKS || {};
  var rootPrefix = document.documentElement.getAttribute("data-root") || "";

  var nodes = [
    { id: "jp", regionKey: "🇯🇵 日本 JP", label: "🇯🇵 日本节点", desc: "东京 Equinix / 原生落地 · AI 与日区低延迟" },
    { id: "tw", regionKey: "🇹🇼 台湾 TW", label: "🇹🇼 台湾节点", desc: "台北是方电讯机房 · 港澳台番剧与繁中站点" },
    { id: "us", regionKey: "🇺🇸 美国 US", label: "🇺🇸 美国节点", desc: "洛杉矶 One Wilshire · 全量 AI 工具与美区服务" },
    { id: "sg", regionKey: "🇸🇬 新加坡 SG", label: "🇸🇬 新加坡节点", desc: "Global Switch 枢纽 · 东南亚办公与流媒体" },
    { id: "hk", regionKey: "🇭🇰 香港 HK", label: "🇭🇰 香港节点", desc: "Mega-i BGP 专线落地 · 日常主力超低延迟" }
  ];

  var activeIdx = 0;
  var autoCycle = !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  var infoTitle = document.getElementById("globe-info-title");
  var infoMeta = document.getElementById("globe-info-meta");
  var infoLink = document.getElementById("globe-info-link");
  var pins = globePanel.querySelectorAll("[data-globe-node]");
  var arcs = globePanel.querySelectorAll("[data-globe-arc]");
  var btns = globePanel.querySelectorAll("[data-globe-btn]");

  function findBestForRegion(regionKey) {
    var best = null;
    for (var i = 0; i < airports.length; i++) {
      var a = airports[i];
      var rows = benchmarks[a.slug] || [];
      var hit = rows.find(function (r) { return r.region === regionKey; });
      if (hit) {
        var pingVal = parseFloat(String(hit.ping).replace(/[^\d.]/g, "")) || 999;
        if (!best || pingVal < best.pingVal) {
          best = { airport: a, row: hit, pingVal: pingVal };
        }
      }
    }
    return best;
  }

  function render() {
    var cur = nodes[activeIdx] || nodes[0];

    for (var i = 0; i < pins.length; i++) {
      pins[i].classList.toggle("active", pins[i].getAttribute("data-globe-node") === cur.id);
    }
    for (var j = 0; j < arcs.length; j++) {
      arcs[j].classList.toggle("active", arcs[j].getAttribute("data-globe-arc") === cur.id);
    }
    for (var k = 0; k < btns.length; k++) {
      btns[k].classList.toggle("active", btns[k].getAttribute("data-globe-btn") === cur.id);
    }

    var match = findBestForRegion(cur.regionKey);
    if (infoTitle) {
      infoTitle.textContent = cur.label + (match ? " · 参考延迟 " + match.row.ping + " / " + match.row.peakSpeed : "");
    }
    if (infoMeta) {
      infoMeta.textContent = match
        ? match.airport.name + "（" + match.row.datacenter + "）"
        : cur.desc;
    }
    if (infoLink && match) {
      infoLink.href = rootPrefix + "airport/" + match.airport.slug + "/index.html";
      infoLink.textContent = "查看 " + match.airport.name.split(" ")[0] + " →";
    }
  }

  function selectById(id) {
    for (var i = 0; i < nodes.length; i++) {
      if (nodes[i].id === id) {
        activeIdx = i;
        autoCycle = false;
        render();
        break;
      }
    }
  }

  for (var p = 0; p < pins.length; p++) {
    pins[p].addEventListener("click", function (e) {
      selectById(e.currentTarget.getAttribute("data-globe-node"));
    });
  }
  for (var b = 0; b < btns.length; b++) {
    btns[b].addEventListener("click", function (e) {
      selectById(e.currentTarget.getAttribute("data-globe-btn"));
    });
  }

  setInterval(function () {
    if (!autoCycle) return;
    activeIdx = (activeIdx + 1) % nodes.length;
    render();
  }, 3500);

  render();
})();
