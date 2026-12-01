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

  // 搜索弹窗交互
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
        var href = rootPrefix + item.path;
        return (
          '<a class="search-result-item" href="' +
          href +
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
    if (e.key === "Escape") closeSearch();
  });

  // 列表页分类筛选标签（渐进增强：无 JS 时全部静态展示）
  var filterContainers = document.querySelectorAll("[data-filter-bar]");
  for (var f = 0; f < filterContainers.length; f++) {
    (function (bar) {
      var listId = bar.getAttribute("data-filter-bar");
      var listEl = document.getElementById(listId);
      if (!listEl) return;
      var btns = bar.querySelectorAll("button[data-cat]");
      var cards = listEl.querySelectorAll("[data-cat]");
      for (var b = 0; b < btns.length; b++) {
        btns[b].addEventListener("click", function (e) {
          var selected = e.currentTarget.getAttribute("data-cat");
          for (var j = 0; j < btns.length; j++) {
            btns[j].classList.remove("btn-primary");
            btns[j].classList.add("btn-secondary");
          }
          e.currentTarget.classList.remove("btn-secondary");
          e.currentTarget.classList.add("btn-primary");
          for (var k = 0; k < cards.length; k++) {
            var cardCat = cards[k].getAttribute("data-cat");
            cards[k].style.display = selected === "all" || cardCat === selected ? "" : "none";
          }
        });
      }
    })(filterContainers[f]);
  }
})();
