/* 机场与 VPN 横向对比工具（数据源由 src/data/airports.ts 同步生成） */
(function () {
  "use strict";

  var container = document.getElementById("compare-app");
  if (!container) return;

  var airports = Array.isArray(window.YIMAO_AIRPORTS) ? window.YIMAO_AIRPORTS : [];
  if (airports.length === 0) return;

  var rootPrefix = document.documentElement.getAttribute("data-root") || "";
  var selectedIds = airports.slice(0, 3).map(function (a) {
    return a.id;
  });

  var selectEl = document.getElementById("compare-select");
  var addBtn = document.getElementById("compare-add-btn");
  var chipsEl = document.getElementById("compare-chips");
  var tableArea = document.getElementById("compare-table-area");

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatPrice(a) {
    if (a.startingPrice === 0) {
      var paid = a.plans.find(function (p) {
        return p.price > 0;
      });
      return paid
        ? "免费档 $0 起 / 付费 " + paid.currency + " " + paid.price + "/月"
        : "免费起步（" + (a.currency || "USD") + " 0）";
    }
    return a.startingPrice !== undefined
      ? (a.currency || "") + " " + a.startingPrice + "/月起"
      : "尚未核实";
  }

  function formatQuota(a) {
    var parts = a.plans.map(function (p) {
      if (p.dataGb === null) return p.name + "：官方不限流量";
      if (p.dataGb === undefined) return p.name + "：尚未核实";
      return p.name + "：" + p.dataGb + " GB";
    });
    return parts.join("<br>");
  }

  function formatPerGb(a) {
    var notes = [];
    a.plans.forEach(function (p) {
      if (!p.verified) {
        notes.push(p.name + "：尚未核实");
      } else if (p.isUnlimitedTime) {
        notes.push(p.name + "：不限时流量包不按月折算");
      } else if (p.dataGb === null) {
        notes.push(p.name + "：不限流量（按时间计费）");
      } else if (typeof p.dataGb === "number" && p.dataGb > 0) {
        var mult = p.multiplier || 1;
        var months = p.billingCycle === "annual" ? 12 : 1;
        var cost = (p.price / ((p.dataGb / mult) * months)).toFixed(3);
        notes.push(p.name + "：" + p.currency + " " + cost + "/GB");
      }
    });
    return notes.length ? notes.join("<br>") : "尚未核实";
  }

  function renderSelect() {
    if (!selectEl) return;
    selectEl.innerHTML = airports
      .map(function (a) {
        var disabled = selectedIds.indexOf(a.id) !== -1 ? " disabled" : "";
        return '<option value="' + escapeHtml(a.id) + '"' + disabled + ">" + escapeHtml(a.name) + "</option>";
      })
      .join("");
  }

  function renderChips() {
    if (!chipsEl) return;
    chipsEl.innerHTML = selectedIds
      .map(function (id) {
        var item = airports.find(function (a) {
          return a.id === id;
        });
        if (!item) return "";
        return (
          '<span class="compare-chip">' +
          escapeHtml(item.name) +
          ' <button type="button" data-remove="' +
          escapeHtml(id) +
          '" aria-label="移除 ' +
          escapeHtml(item.name) +
          '">×</button></span>'
        );
      })
      .join("");

    var btns = chipsEl.querySelectorAll("button[data-remove]");
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function (e) {
        var targetId = e.currentTarget.getAttribute("data-remove");
        selectedIds = selectedIds.filter(function (id) {
          return id !== targetId;
        });
        render();
      });
    }
  }

  function renderTable() {
    if (!tableArea) return;
    if (selectedIds.length < 2) {
      tableArea.innerHTML =
        '<div class="callout callout-warn"><span class="callout-title">至少选择 2 个品牌进行横向对比</span>请从上方下拉框添加候选品牌（当前已选 ' +
        selectedIds.length +
        " 个，支持对比 2–4 个）。</div>";
      return;
    }

    var chosen = selectedIds
      .map(function (id) {
        return airports.find(function (a) {
          return a.id === id;
        });
      })
      .filter(Boolean);

    var rows = [
      { label: "起步价格（官方公开）", fn: formatPrice },
      { label: "套餐流量", fn: formatQuota },
      { label: "每 GB 成本核算", fn: formatPerGb },
      {
        label: "节点地区",
        fn: function (a) {
          return escapeHtml(a.regions.join("、"));
        }
      },
      {
        label: "支持协议",
        fn: function (a) {
          return escapeHtml(a.protocols.join("、"));
        }
      },
      {
        label: "设备限制",
        fn: function (a) {
          return escapeHtml(a.deviceLimit || "尚未核实");
        }
      },
      {
        label: "AI 服务支持",
        fn: function (a) {
          return escapeHtml((a.aiSupport || ["尚未核实"]).join("；"));
        }
      },
      {
        label: "流媒体支持",
        fn: function (a) {
          return escapeHtml((a.streamingSupport || ["尚未核实"]).join("；"));
        }
      },
      {
        label: "主要优点",
        fn: function (a) {
          return "<ul style='margin:0;padding-left:1.1rem;'>" + a.advantages.map(function (x) { return "<li>" + escapeHtml(x) + "</li>"; }).join("") + "</ul>";
        }
      },
      {
        label: "局限与注意事项",
        fn: function (a) {
          return "<ul style='margin:0;padding-left:1.1rem;'>" + a.disadvantages.map(function (x) { return "<li>" + escapeHtml(x) + "</li>"; }).join("") + "</ul>";
        }
      },
      {
        label: "核验状态",
        fn: function (a) {
          return "官方公开资料已核对（" + escapeHtml(a.lastVerified || "尚未核实") + "），本地测速尚未核实";
        }
      },
      {
        label: "详情与评测",
        fn: function (a) {
          return (
            '<a href="' +
            rootPrefix +
            "airport/" +
            escapeHtml(a.slug) +
            '/index.html">资料页</a> · <a href="' +
            rootPrefix +
            "review/" +
            escapeHtml(a.slug) +
            '/index.html">深度评测</a>'
          );
        }
      }
    ];

    var thead =
      "<thead><tr><th>比较维度</th>" +
      chosen
        .map(function (a) {
          return "<th>" + escapeHtml(a.name) + "</th>";
        })
        .join("") +
      "</tr></thead>";

    var tbody =
      "<tbody>" +
      rows
        .map(function (r) {
          return (
            "<tr><th>" +
            escapeHtml(r.label) +
            "</th>" +
            chosen
              .map(function (a) {
                return "<td>" + r.fn(a) + "</td>";
              })
              .join("") +
            "</tr>"
          );
        })
        .join("") +
      "</tbody>";

    tableArea.innerHTML = '<div class="table-wrap"><table>' + thead + tbody + "</table></div>";
  }

  function render() {
    renderSelect();
    renderChips();
    renderTable();
  }

  if (addBtn && selectEl) {
    addBtn.addEventListener("click", function () {
      var val = selectEl.value;
      if (!val || selectedIds.indexOf(val) !== -1) return;
      if (selectedIds.length >= 4) {
        alert("横向对比最多同时选择 4 个品牌，请先移除一个再添加。");
        return;
      }
      selectedIds.push(val);
      render();
    });
  }

  render();
})();
