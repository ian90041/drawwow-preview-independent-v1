/* ==========================================================================
   畫畫可以當飯吃 — Independent Preview Interaction & Renderer
   Reads global `episodes` array from ./episodes.js
   ========================================================================== */

(function () {
  "use strict";

  const FEATURED_SPEC = [
    {
      num: "01",
      question: "怎麼接到第一個案子",
      slug: "hsiehao"
    },
    {
      num: "02",
      question: "怎麼讓畫畫逐步變成收入",
      slug: "yodaart"
    },
    {
      num: "03",
      question: "怎麼做出自己的產品",
      slug: "umae"
    }
  ];

  const THEME_DEFINITIONS = [
    { id: "all", label: "全部" },
    { id: "freelance", label: "接案與報價" },
    { id: "transition", label: "斜槓與轉職" },
    { id: "products", label: "開課與產品" },
    { id: "business", label: "品牌與商業思維" }
  ];

  const EPISODE_THEMES = {
    umae: ["products"],
    wispofblue: ["freelance"],
    yodaart: ["transition"],
    hsiehao: ["freelance"],
    daphne: ["freelance"],
    getao: ["transition"],
    "zendala-snow": ["products"],
    kai: ["products"],
    joanne: ["transition"],
    "cm-interview": ["business"],
    roy: ["products"],
    tsaotsao: ["products", "business"],
    xinxiongceng: ["freelance"],
    waki: ["transition", "business"],
    peppy: ["freelance"],
    ariya: ["business"],
    "ian-jacky": ["transition"],
    bananalin: ["business"],
    clapdesign: ["freelance"],
    mvp: ["products", "business"],
    bomoo: ["transition"],
    mindslow: ["business"],
    livwan: ["products", "business"],
    lofy: ["transition"],
    bearpudding: ["freelance"],
    snowflake: ["transition"],
    koi: ["transition"],
    shan: ["freelance"],
    cindy_draw_life: ["transition", "products"],
    "just-ask": ["freelance"],
    mingzhi: ["business"],
    jimmy: ["freelance"],
    baimao: ["freelance"],
    mika: ["products", "business"],
    "xian-xian": ["freelance"],
    one_effort_a_day: ["transition"]
  };

  const ICONS = {
    video:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"></polygon></svg>',
    audio:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 18v-6a9 9 0 0 1 18 0v6"></path><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z"></path><path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"></path></svg>',
    article:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>'
  };

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDate(isoDate) {
    if (!isoDate) return "";
    return isoDate.replace(/-/g, ".");
  }

  function extractYoutubeId(url) {
    if (!url) return "";
    const match = String(url).match(/(?:v=|youtu\.be\/)([A-Za-z0-9_-]{11})/);
    return match ? match[1] : "";
  }

  function buildThumbTag(ep, eager) {
    const ytId = extractYoutubeId(ep.video);
    const fallbackAttr = ytId
      ? ` data-fallback="https://i.ytimg.com/vi/${escapeHtml(ytId)}/hqdefault.jpg"`
      : "";
    return `<img src="${escapeHtml(ep.image)}"${fallbackAttr} alt="${escapeHtml(ep.title)}" loading="${eager ? "eager" : "lazy"}" decoding="async" width="768" height="432">`;
  }

  function attachImageFallbacks(root) {
    if (!root) return;
    root.querySelectorAll("img[data-fallback]").forEach(function (img) {
      if (img.dataset.fallbackBound) return;
      img.dataset.fallbackBound = "1";
      img.addEventListener("error", function () {
        if (!img.dataset.fallbackUsed && img.dataset.fallback) {
          img.dataset.fallbackUsed = "1";
          img.src = img.dataset.fallback;
        }
      });
    });
  }

  function buildActionLink(url, label, iconSvg, episodeTitle) {
    if (!url) {
      return `<span class="ep-action is-missing" aria-disabled="true" title="${escapeHtml(label)}待補">${iconSvg}<span>${escapeHtml(label)}待補</span></span>`;
    }
    return `<a class="ep-action" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(label)}：${escapeHtml(episodeTitle)}">${iconSvg}<span>${escapeHtml(label)}</span></a>`;
  }

  function renderActionBar(ep) {
    return `
      <div class="ep-actions">
        ${buildActionLink(ep.video, "看影片", ICONS.video, ep.title)}
        ${buildActionLink(ep.audio, "聽 Podcast", ICONS.audio, ep.title)}
        ${buildActionLink(ep.article, "讀文章", ICONS.article, ep.title)}
      </div>
    `;
  }

  function renderSpotlight(ep, epNumber) {
    const coverHref = ep.article || ep.video || "#";
    return `
      <article class="spotlight-card">
        <a class="spotlight-media" href="${escapeHtml(coverHref)}" target="_blank" rel="noopener noreferrer" aria-label="前往單集文章：${escapeHtml(ep.title)}">
          ${buildThumbTag(ep, true)}
        </a>
        <div class="spotlight-body">
          <div class="ep-meta">
            <span class="ep-badge">最新 · EP.${String(epNumber).padStart(2, "0")}</span>
            <time datetime="${escapeHtml(ep.date)}">${escapeHtml(formatDate(ep.date))}</time>
            <span class="ep-meta-sep" aria-hidden="true">/</span>
            <span>畫畫可以當飯吃</span>
          </div>
          <h3 class="spotlight-title">
            <a href="${escapeHtml(coverHref)}" target="_blank" rel="noopener noreferrer">${escapeHtml(ep.title)}</a>
          </h3>
          <p class="ep-summary">${escapeHtml(ep.summary)}</p>
          ${renderActionBar(ep)}
        </div>
      </article>
    `;
  }

  function renderEpisodeCard(ep, options) {
    const opts = options || {};
    const coverHref = ep.article || ep.video || "#";
    const questionHeader = opts.question
      ? `
        <div class="ep-card-question">
          <span>${escapeHtml(opts.question)}</span>
          ${opts.qNum ? `<span class="ep-card-qnum">${escapeHtml(opts.qNum)}</span>` : ""}
        </div>
      `
      : "";

    const epTag = opts.epNumber
      ? `<span>EP.${String(opts.epNumber).padStart(2, "0")}</span><span class="ep-meta-sep" aria-hidden="true">/</span>`
      : "";

    return `
      <article class="ep-card">
        ${questionHeader}
        <a class="ep-card-media" href="${escapeHtml(coverHref)}" target="_blank" rel="noopener noreferrer" aria-label="前往單集文章：${escapeHtml(ep.title)}">
          ${buildThumbTag(ep, false)}
        </a>
        <div class="ep-card-body">
          <div class="ep-meta">
            ${epTag}
            <time datetime="${escapeHtml(ep.date)}">${escapeHtml(formatDate(ep.date))}</time>
          </div>
          <h3 class="ep-card-title">
            <a href="${escapeHtml(coverHref)}" target="_blank" rel="noopener noreferrer">${escapeHtml(ep.title)}</a>
          </h3>
          <p class="ep-card-summary">${escapeHtml(ep.summary)}</p>
          <div class="ep-card-footer">
            ${renderActionBar(ep)}
          </div>
        </div>
      </article>
    `;
  }

  function initMobileMenu() {
    const toggle = document.getElementById("menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    if (!toggle || !drawer) return;

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      document.body.classList.toggle("menu-open", open);
    }

    toggle.addEventListener("click", function () {
      const currentlyOpen = toggle.getAttribute("aria-expanded") === "true";
      setOpen(!currentlyOpen);
    });

    drawer.addEventListener("click", function (event) {
      if (event.target === drawer) {
        setOpen(false);
        toggle.focus();
      }
    });

    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  function initSharedEpisodeMounts(list) {
    const total = list.length;
    document.querySelectorAll("[data-episode-count]").forEach(function (el) {
      el.textContent = String(total);
    });
    if (total > 0) {
      document.querySelectorAll("[data-latest-date]").forEach(function (el) {
        el.textContent = formatDate(list[0].date);
      });
    }

    const latestMount = document.getElementById("latest-episode-mount");
    if (latestMount && total > 0) {
      latestMount.innerHTML = renderSpotlight(list[0], total);
      attachImageFallbacks(latestMount);
    }

    const featuredMount = document.getElementById("featured-episodes-mount");
    if (featuredMount && total > 0) {
      const bySlug = new Map(list.map(function (ep, idx) {
        return [ep.slug, { ep: ep, num: total - idx }];
      }));

      const cardsHtml = FEATURED_SPEC.map(function (item) {
        const hit = bySlug.get(item.slug);
        if (!hit) return "";
        return renderEpisodeCard(hit.ep, {
          question: item.question,
          qNum: item.num,
          epNumber: hit.num
        });
      }).join("");

      featuredMount.innerHTML = cardsHtml;
      attachImageFallbacks(featuredMount);
    }
  }

  function initCatalog(list) {
    const gridEl = document.getElementById("catalog-mount");
    const filtersEl = document.getElementById("catalog-filters");
    const searchInput = document.getElementById("catalog-search");
    const clearBtn = document.getElementById("catalog-search-clear");
    const statusEl = document.getElementById("catalog-status-text");
    const loadMoreWrap = document.getElementById("catalog-load-more-wrap");
    const loadMoreBtn = document.getElementById("catalog-load-more");

    if (!gridEl || !filtersEl) return;

    const total = list.length;
    const numberedList = list.map(function (ep, idx) {
      return {
        ep: ep,
        epNumber: total - idx,
        themes: EPISODE_THEMES[ep.slug] || []
      };
    });

    const INITIAL_BATCH = 12;
    let activeTheme = "all";
    let query = "";
    let showAll = false;

    function countForTheme(themeId) {
      if (themeId === "all") return numberedList.length;
      return numberedList.filter(function (row) {
        return row.themes.indexOf(themeId) !== -1;
      }).length;
    }

    function renderFilters() {
      filtersEl.innerHTML = THEME_DEFINITIONS.map(function (theme) {
        const count = countForTheme(theme.id);
        const isActive = theme.id === activeTheme;
        return `<button type="button" class="filter-chip${isActive ? " is-active" : ""}" data-theme="${escapeHtml(theme.id)}" aria-pressed="${isActive ? "true" : "false"}">${escapeHtml(theme.label)}（${count}）</button>`;
      }).join("");

      filtersEl.querySelectorAll(".filter-chip").forEach(function (btn) {
        btn.addEventListener("click", function () {
          activeTheme = btn.getAttribute("data-theme") || "all";
          showAll = activeTheme !== "all";
          renderFilters();
          renderGrid();
        });
      });
    }

    function getFilteredRows() {
      const q = query.trim().toLowerCase();
      return numberedList.filter(function (row) {
        const themeMatch = activeTheme === "all" || row.themes.indexOf(activeTheme) !== -1;
        if (!themeMatch) return false;
        if (!q) return true;
        const haystack = [row.ep.title, row.ep.summary, row.ep.slug, row.ep.date]
          .join(" ")
          .toLowerCase();
        return haystack.indexOf(q) !== -1;
      });
    }

    function renderGrid() {
      const matched = getFilteredRows();
      const isFiltered = activeTheme !== "all" || query.trim().length > 0;
      const visible = showAll || isFiltered ? matched : matched.slice(0, INITIAL_BATCH);

      if (clearBtn) {
        clearBtn.hidden = query.trim().length === 0;
      }

      if (matched.length === 0) {
        gridEl.innerHTML = `
          <div class="empty-state" style="grid-column: 1 / -1;">
            <p>找不到符合「${escapeHtml(query.trim())}」的訪談單集。</p>
            <button type="button" class="btn btn-sketch" id="reset-catalog-btn">清除篩選，查看全部 ${total} 集 →</button>
          </div>
        `;
        const resetBtn = document.getElementById("reset-catalog-btn");
        if (resetBtn) {
          resetBtn.addEventListener("click", function () {
            activeTheme = "all";
            query = "";
            showAll = false;
            if (searchInput) searchInput.value = "";
            renderFilters();
            renderGrid();
          });
        }
        if (statusEl) statusEl.textContent = "找到 0 集";
        if (loadMoreWrap) loadMoreWrap.hidden = true;
        return;
      }

      gridEl.innerHTML = visible
        .map(function (row) {
          return renderEpisodeCard(row.ep, { epNumber: row.epNumber });
        })
        .join("");
      attachImageFallbacks(gridEl);

      if (statusEl) {
        if (isFiltered) {
          statusEl.textContent = `符合條件共 ${matched.length} 集（共 ${total} 集）`;
        } else if (visible.length < matched.length) {
          statusEl.textContent = `目前顯示最新 ${visible.length} 集，共 ${matched.length} 集`;
        } else {
          statusEl.textContent = `已顯示全部 ${matched.length} 集`;
        }
      }

      if (loadMoreWrap && loadMoreBtn) {
        const hasMore = !isFiltered && visible.length < matched.length;
        loadMoreWrap.hidden = !hasMore;
        if (hasMore) {
          const remaining = matched.length - visible.length;
          loadMoreBtn.textContent = `展開其餘 ${remaining} 集（共 ${matched.length} 集）→`;
        }
      }
    }

    if (searchInput) {
      searchInput.addEventListener("input", function () {
        query = searchInput.value;
        renderGrid();
      });
    }

    if (clearBtn && searchInput) {
      clearBtn.addEventListener("click", function () {
        query = "";
        searchInput.value = "";
        searchInput.focus();
        renderGrid();
      });
    }

    if (loadMoreBtn) {
      loadMoreBtn.addEventListener("click", function () {
        showAll = true;
        renderGrid();
      });
    }

    renderFilters();
    renderGrid();
  }

  function initPortraitFallbacks() {
    var fallbackSvg =
      "data:image/svg+xml," +
      encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240">' +
          '<rect width="240" height="240" fill="#F0E3CC"/>' +
          '<circle cx="120" cy="92" r="40" fill="#FAF7F0" stroke="#593A37" stroke-width="5"/>' +
          '<path d="M52 212c8-40 34-62 68-62s60 22 68 62" fill="#FAF7F0" stroke="#593A37" stroke-width="5" stroke-linecap="round"/>' +
          '<circle cx="106" cy="88" r="4" fill="#593A37"/>' +
          '<circle cx="134" cy="88" r="4" fill="#593A37"/>' +
          '<path d="M107 104c7 8 19 8 26 0" fill="none" stroke="#80602B" stroke-width="4" stroke-linecap="round"/>' +
        '</svg>'
      );

    document.querySelectorAll("img[data-portrait-fallback]").forEach(function (img) {
      function applyFallback() {
        if (!img.dataset.portraitFallbackUsed) {
          img.dataset.portraitFallbackUsed = "1";
          img.src = fallbackSvg;
        }
      }
      img.addEventListener("error", applyFallback);
      if (img.complete && img.naturalWidth === 0) {
        applyFallback();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initMobileMenu();
    initPortraitFallbacks();
    const list = typeof episodes !== "undefined" && Array.isArray(episodes) ? episodes : [];
    initSharedEpisodeMounts(list);
    initCatalog(list);
  });
})();
