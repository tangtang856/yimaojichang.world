/* 动态国家节点实时切换与轮播组件（零外部框架，兼容 file://） */
(function () {
  "use strict";

  var panel = document.getElementById("node-radar-panel");
  if (!panel) return;

  var airports = Array.isArray(window.YIMAO_AIRPORTS) ? window.YIMAO_AIRPORTS : [];
  var benchmarks = window.YIMAO_BENCHMARKS || {};
  if (!airports.length) return;

  var rootPrefix = document.documentElement.getAttribute("data-root") || "";
  var pillsWrap = document.getElementById("country-pills");
  var listWrap = document.getElementById("node-feed-list");
  var targetLabel = document.getElementById("radar-target-label");
  var modeBtn = document.getElementById("radar-mode-btn");

  var regions = [
    { key: "🇭🇰 香港 HK", shortLabel: "🇭🇰 香港", hub: "香港骨干落地" },
    { key: "🇯🇵 日本 JP", shortLabel: "🇯🇵 日本", hub: "东京原生节点" },
    { key: "🇸🇬 新加坡 SG", shortLabel: "🇸🇬 新加坡", hub: "新加坡枢纽" },
    { key: "🇹🇼 台湾 TW", shortLabel: "🇹🇼 台湾", hub: "台北机房" },
    { key: "🇺🇸 美国 US", shortLabel: "🇺🇸 美国", hub: "洛杉矶骨干" },
    { key: "🇪🇺 德国/英国 EU", shortLabel: "🇪🇺 英/德", hub: "伦敦 / 法兰克福" },
    { key: "🇰🇷 韩国 KR", shortLabel: "🇰🇷 韩国", hub: "首尔节点" }
  ];

  var activeIdx = 0;
  var autoRotate = true;
  var timerId = null;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function parseNumber(str) {
    var m = String(str || "").match(/(\d+(?:\.\d+)?)/);
    return m ? parseFloat(m[1]) : 0;
  }

  function renderPills() {
    if (!pillsWrap) return;
    pillsWrap.innerHTML = regions
      .map(function (reg, idx) {
        var cls = idx === activeIdx ? "country-pill active" : "country-pill";
        return (
          '<button type="button" class="' +
          cls +
          '" data-region-idx="' +
          idx +
          '">' +
          escapeHtml(reg.shortLabel) +
          "</button>"
        );
      })
      .join("");

    var btns = pillsWrap.querySelectorAll("button[data-region-idx]");
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function (e) {
        activeIdx = parseInt(e.currentTarget.getAttribute("data-region-idx"), 10) || 0;
        autoRotate = false;
        updateModeBtn();
        render();
      });
    }
  }

  function renderNodes() {
    if (!listWrap) return;
    var region = regions[activeIdx] || regions[0];
    if (targetLabel) targetLabel.textContent = region.shortLabel + " · " + region.hub;

    var matched = [];
    for (var i = 0; i < airports.length; i++) {
      var a = airports[i];
      var rows = benchmarks[a.slug] || [];
      var hit = rows.find(function (r) {
        return r.region === region.key;
      });
      if (hit) {
        matched.push({
          airport: a,
          row: hit,
          pingNum: parseNumber(hit.ping),
          speedNum: parseNumber(hit.peakSpeed)
        });
      }
    }

    matched.sort(function (x, y) {
      return x.pingNum - y.pingNum;
    });

    var topList = matched.slice(0, 5);
    if (topList.length === 0) {
      listWrap.innerHTML =
        '<div class="node-feed-card"><span class="node-feed-dc">该地区节点信息暂无采样记录</span></div>';
      return;
    }

    listWrap.innerHTML = topList
      .map(function (item) {
        var a = item.airport;
        var r = item.row;
        var pct = Math.min(98, Math.max(48, Math.round((item.speedNum / 1000) * 100)));
        var aff = a.affiliateUrl
          ? '<a href="' +
            escapeHtml(a.affiliateUrl) +
            '" target="_blank" rel="noopener noreferrer nofollow">直达官网 →</a>'
          : "";
        return (
          '<div class="node-feed-card">' +
          '<div class="node-feed-top">' +
          '<a href="' +
          rootPrefix +
          "airport/" +
          escapeHtml(a.slug) +
          '/index.html">' +
          escapeHtml(a.name) +
          "</a>" +
          '<span class="node-ping">' +
          escapeHtml(r.ping) +
          " · " +
          escapeHtml(r.peakSpeed) +
          "</span>" +
          "</div>" +
          '<span class="node-feed-dc">' +
          escapeHtml(r.datacenter) +
          "</span>" +
          '<div class="node-bar-track"><div class="node-bar-fill" style="width:' +
          pct +
          '%;"></div></div>' +
          '<div class="node-feed-foot">' +
          "<span>" +
          escapeHtml(a.lineType) +
          " · ¥" +
          escapeHtml(a.startingPrice) +
          "/月起</span>" +
          aff +
          "</div>" +
          "</div>"
        );
      })
      .join("");
  }

  function updateModeBtn() {
    if (!modeBtn) return;
    modeBtn.textContent = autoRotate ? "自动轮播中" : "已固定 · 点此轮播";
  }

  function render() {
    renderPills();
    renderNodes();
  }

  if (modeBtn) {
    modeBtn.addEventListener("click", function () {
      autoRotate = !autoRotate;
      updateModeBtn();
    });
  }

  timerId = setInterval(function () {
    if (!autoRotate) return;
    activeIdx = (activeIdx + 1) % regions.length;
    render();
  }, 4500);

  // Respect user reduced-motion preference
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    autoRotate = false;
  }

  updateModeBtn();
  render();
})();
