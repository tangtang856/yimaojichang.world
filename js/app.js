/* 一毛机场资讯 - 轻量原生交互脚本（零框架依赖，兼容 file:// 与 HTTPS） */
(function () {
  "use strict";

  var rootPrefix = document.documentElement.getAttribute("data-root") || "";

  // 移动端导航折叠
  var menuBtn = document.getElementById("mobile-menu-btn");
  var mainNav = document.getElementById("main-nav");
  if (menuBtn && mainNav) {
    menuBtn.addEventListener("click", function () {
      var isOpen = mainNav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  }

  // 全站搜索弹窗
  var searchBtn = document.getElementById("search-open-btn");
  var overlay = document.getElementById("search-overlay");
  var closeBtn = document.getElementById("search-close-btn");
  var searchInput = document.getElementById("search-input");
  var searchResults = document.getElementById("search-results");

  function renderSearch(query) {
    if (!searchResults) return;
    var items = Array.isArray(window.YIMAO_SEARCH_INDEX) ? window.YIMAO_SEARCH_INDEX : [];
    var q = (query || "").trim().toLowerCase();
    var matched = q
      ? items.filter(function (item) {
          var haystack = (item.title + " " + item.category + " " + (item.keywords || "")).toLowerCase();
          return haystack.indexOf(q) !== -1;
        })
      : items.slice(0, 8);

    if (matched.length === 0) {
      searchResults.innerHTML =
        '<div style="padding:1rem;color:#64748b;font-size:0.92rem;">未找到匹配内容，可尝试搜索：机场推荐、性价比、微风网络、飞猫云、隐形人、Clash。</div>';
      return;
    }

    searchResults.innerHTML = matched
      .slice(0, 10)
      .map(function (item) {
        return (
          '<a class="search-result-item" href="' +
          rootPrefix +
          item.path +
          '">' +
          '<span class="search-result-title">' +
          item.title +
          "</span>" +
          '<span class="search-result-meta">' +
          item.category +
          "</span>" +
          "</a>"
        );
      })
      .join("");
  }

  function openSearch() {
    if (!overlay) return;
    overlay.classList.add("open");
    renderSearch(searchInput ? searchInput.value : "");
    if (searchInput) {
      setTimeout(function () {
        searchInput.focus();
      }, 20);
    }
  }

  function closeSearch() {
    if (!overlay) return;
    overlay.classList.remove("open");
  }

  if (searchBtn) searchBtn.addEventListener("click", openSearch);
  if (closeBtn) closeBtn.addEventListener("click", closeSearch);
  if (overlay) {
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) closeSearch();
    });
  }
  if (searchInput) {
    searchInput.addEventListener("input", function () {
      renderSearch(searchInput.value);
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeSearch();
      closeContact();
    }
  });

  // 联络我们弹窗
  var contactBtn = document.getElementById("contact-open-btn");
  var contactOverlay = document.getElementById("contact-overlay");
  var contactCloseBtn = document.getElementById("contact-close-btn");

  function openContact() {
    if (!contactOverlay) return;
    closeSearch();
    contactOverlay.classList.add("open");
    if (contactCloseBtn) {
      setTimeout(function () {
        contactCloseBtn.focus();
      }, 20);
    }
  }

  function closeContact() {
    if (!contactOverlay) return;
    contactOverlay.classList.remove("open");
  }

  if (contactBtn) contactBtn.addEventListener("click", openContact);
  if (contactCloseBtn) contactCloseBtn.addEventListener("click", closeContact);
  if (contactOverlay) {
    contactOverlay.addEventListener("click", function (e) {
      if (e.target === contactOverlay) closeContact();
    });
  }

  // 首页 Hero 速选面板切换
  var quickTabs = document.querySelectorAll("[data-quick-tab]");
  var quickGroups = document.querySelectorAll("[data-quick-group]");
  for (var qt = 0; qt < quickTabs.length; qt++) {
    quickTabs[qt].addEventListener("click", function (e) {
      var target = e.currentTarget.getAttribute("data-quick-tab");
      for (var i = 0; i < quickTabs.length; i++) {
        quickTabs[i].classList.remove("btn-primary");
        quickTabs[i].classList.add("btn-secondary");
      }
      e.currentTarget.classList.remove("btn-secondary");
      e.currentTarget.classList.add("btn-primary");
      for (var j = 0; j < quickGroups.length; j++) {
        quickGroups[j].style.display =
          quickGroups[j].getAttribute("data-quick-group") === target ? "grid" : "none";
      }
    });
  }

  // 首页综合表快捷过滤
  var rankFilterBtns = document.querySelectorAll("[data-rank-filter]");
  var rankRows = document.querySelectorAll("#home-ranking-body tr");
  for (var rf = 0; rf < rankFilterBtns.length; rf++) {
    rankFilterBtns[rf].addEventListener("click", function (e) {
      var mode = e.currentTarget.getAttribute("data-rank-filter");
      for (var i = 0; i < rankFilterBtns.length; i++) {
        rankFilterBtns[i].classList.remove("btn-primary");
        rankFilterBtns[i].classList.add("btn-secondary");
      }
      e.currentTarget.classList.remove("btn-secondary");
      e.currentTarget.classList.add("btn-primary");
      for (var r = 0; r < rankRows.length; r++) {
        var tags = rankRows[r].getAttribute("data-tags") || "";
        rankRows[r].style.display = mode === "all" || tags.indexOf(mode) !== -1 ? "" : "none";
      }
    });
  }

  // 列表页分类标签 + 关键词实时筛选（blog/index.html & guides/index.html）
  var filterBars = document.querySelectorAll("[data-filter-bar]");
  for (var f = 0; f < filterBars.length; f++) {
    (function (bar) {
      var listId = bar.getAttribute("data-filter-bar");
      var listEl = document.getElementById(listId);
      if (!listEl) return;
      var btns = bar.querySelectorAll("button[data-cat]");
      var searchBox = document.querySelector('[data-archive-search="' + listId + '"]');
      var items = listEl.querySelectorAll("[data-cat]");
      var activeCat = "all";

      function applyFilter() {
        var q = searchBox ? searchBox.value.trim().toLowerCase() : "";
        var visibleCount = 0;
        for (var k = 0; k < items.length; k++) {
          var itemCat = items[k].getAttribute("data-cat");
          var text = items[k].textContent.toLowerCase();
          var catMatch = activeCat === "all" || itemCat === activeCat;
          var qMatch = !q || text.indexOf(q) !== -1;
          var show = catMatch && qMatch;
          items[k].style.display = show ? "" : "none";
          if (show) visibleCount++;
        }
        var countEl = document.querySelector('[data-archive-count="' + listId + '"]');
        if (countEl) {
          countEl.textContent = "当前显示 " + visibleCount + " / " + items.length + " 篇";
        }
      }

      for (var b = 0; b < btns.length; b++) {
        btns[b].addEventListener("click", function (e) {
          activeCat = e.currentTarget.getAttribute("data-cat");
          for (var j = 0; j < btns.length; j++) {
            btns[j].classList.remove("btn-primary");
            btns[j].classList.add("btn-secondary");
          }
          e.currentTarget.classList.remove("btn-secondary");
          e.currentTarget.classList.add("btn-primary");
          applyFilter();
        });
      }

      if (searchBox) {
        searchBox.addEventListener("input", applyFilter);
      }
    })(filterBars[f]);
  }

  // 一键复制优惠码与联系账号
  function copyTextToClipboard(text, btn, successLabel) {
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(function () {});
    }
    var orig = btn.getAttribute("data-orig") || btn.textContent;
    btn.setAttribute("data-orig", orig);
    btn.textContent = successLabel;
    setTimeout(function () {
      btn.textContent = orig;
    }, 1800);
  }

  var copyBtns = document.querySelectorAll("[data-copy-coupon]");
  for (var c = 0; c < copyBtns.length; c++) {
    copyBtns[c].addEventListener("click", function (e) {
      var btn = e.currentTarget;
      var code = btn.getAttribute("data-copy-coupon");
      if (code) copyTextToClipboard(code, btn, "已复制: " + code);
    });
  }

  var copyTextBtns = document.querySelectorAll("[data-copy-text]");
  for (var ct = 0; ct < copyTextBtns.length; ct++) {
    copyTextBtns[ct].addEventListener("click", function (e) {
      var btn = e.currentTarget;
      var val = btn.getAttribute("data-copy-text");
      if (val) copyTextToClipboard(val, btn, "已复制");
    });
  }
  // 回到顶部按钮
  var topBtn = document.getElementById("back-to-top-btn");
  if (topBtn) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 360) topBtn.classList.add("visible");
      else topBtn.classList.remove("visible");
    });
    topBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
