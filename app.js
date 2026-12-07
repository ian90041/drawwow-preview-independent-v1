/* ==========================================================================
   畫畫可以當飯吃 — Interactive Binder Tabs, Catalog Filter & Renderer
   Reads global `episodes` array from ./episodes.js
   ========================================================================== */

(function () {
  "use strict";

  const FEATURED_SPEC = [
    { num: "01", question: "沒美術背景也能靠畫畫開課嗎", slug: "zendala-snow" },
    { num: "02", question: "插畫怎麼做成產品與一人公司", slug: "tsaotsao" },
    { num: "03", question: "會畫畫卻賺不到錢差在哪", slug: "cm-interview" }
  ];

  const THEME_DEFINITIONS = [
    { id: "all", label: "全部" },
    { id: "freelance", label: "接案報價" },
    { id: "transition", label: "斜槓轉職" },
    { id: "products", label: "產品IP" },
    { id: "teaching", label: "開課出書" },
    { id: "business", label: "品牌心法" }
  ];

  const EPISODE_THEMES = {
    umae: ["products"],
    wispofblue: ["freelance"],
    yodaart: ["transition"],
    hsiehao: ["freelance"],
    daphne: ["freelance"],
    getao: ["transition", "business"],
    "zendala-snow": ["teaching"],
    kai: ["teaching", "products"],
    joanne: ["transition"],
    "cm-interview": ["business"],
    roy: ["teaching"],
    tsaotsao: ["products", "business"],
    xinxiongceng: ["freelance"],
    waki: ["business", "transition"],
    peppy: ["freelance", "teaching"],
    ariya: ["business"],
    "ian-jacky": ["transition"],
    bananalin: ["products", "business"],
    clapdesign: ["freelance"],
    mvp: ["products", "business"],
    bomoo: ["transition", "products"],
    mindslow: ["business"],
    livwan: ["teaching", "business"],
    lofy: ["transition"],
    bearpudding: ["freelance"],
    snowflake: ["transition", "freelance"],
    koi: ["transition"],
    shan: ["freelance"],
    cindy_draw_life: ["teaching", "transition"],
    "just-ask": ["freelance"],
    mingzhi: ["business"],
    jimmy: ["freelance"],
    baimao: ["freelance"],
    mika: ["products"],
    "xian-xian": ["freelance"],
    one_effort_a_day: ["teaching", "transition"]
  };

  /* 5-Category Starter Binder inside Home Hero (3 curated picks per category) */
  const BINDER_CATEGORIES = [
    {
      id: "freelance",
      tabLabel: "接案報價",
      fullLabel: "接案與報價",
      picks: [
        {
          slug: "hsiehao",
          shortName: "謝浩",
          guest: "謝浩 · 設計師",
          headline: "從英文系到萬波設計師：靠人脈打開接案、從估時薪學會報價",
          takeaway: "謝浩從攝影助理與小案子起步，離職開工作室後把生活分享和作品集分開，並從估時薪、算工時開始建立自己的設計報價方式。"
        },
        {
          slug: "baimao",
          shortName: "白髦",
          guest: "白髦 · 30 年資深設計師",
          headline: "接案報價總是怕被坑？先學會定義作品的商業價值",
          takeaway: "累積 30 年設計實戰的資深前輩，誠實拆解新手報價常見盲點，陪你看懂案主真正在意的是什麼，不再只能低價搶案。"
        },
        {
          slug: "wispofblue",
          shortName: "一縷藍",
          guest: "一縷藍裏室設計",
          headline: "會畫圖之後必補的接案功課：先談預算、設定提案範圍",
          takeaway: "從手繪插畫跨入室內設計創業，分享怎麼把空間想像畫成真實提案，以及從碰壁經驗裡學會的預算溝通與界線。"
        }
      ]
    },
    {
      id: "transition",
      tabLabel: "斜槓轉職",
      fullLabel: "斜槓與轉職",
      picks: [
        {
          slug: "yodaart",
          shortName: "魷大",
          guest: "魷大 · 插畫家",
          headline: "一週只上班 3 天就能靠畫畫維生：3 種插畫收入來源怎麼配",
          takeaway: "不急著一次裸辭，而是把時間清楚切給公司設計工作、商業接案與原創作品，慢慢把插畫累積成能支撐生活的收入結構。"
        },
        {
          slug: "joanne",
          shortName: "Joanne",
          guest: "Joanne · 《斜槓先修班》",
          headline: "想靠畫畫賺錢要先離職嗎？不如讓正職先投資你的副業",
          takeaway: "與其還沒驗證市場就裸辭拼一波，不如先用正職薪水當後盾，在下班時間穩紮穩打測試變現模式，降低轉職焦慮。"
        },
        {
          slug: "koi",
          shortName: "扣乙 Koi",
          guest: "扣乙 Koi · 插畫家",
          headline: "從上班族轉型自由接案：辭職不焦慮的過渡準備",
          takeaway: "回顧從穩定上班族走到自由插畫家的真實心路歷程，聊辭職前該準備哪些作品、存款與心態，讓轉型更踏實。"
        }
      ]
    },
    {
      id: "products",
      tabLabel: "產品IP",
      fullLabel: "產品與 IP",
      picks: [
        {
          slug: "umae",
          shortName: "奧馬水彩",
          guest: "奧馬水彩 · 台灣在地顏料品牌",
          headline: "用花蓮石材廢料調色，一場盲測讓台灣水彩走進畫家手上",
          takeaway: "從拿掉品牌標籤的水彩盲測開始，聊一個在地顏料品牌怎麼克服陌生市場、反覆測試色料，做出讓專業畫家驚豔的產品。"
        },
        {
          slug: "tsaotsao",
          shortName: "曹曹",
          guest: "曹曹 · 插畫創業者",
          headline: "從實習生到公司老闆：產品化募資與一人公司的商業思維",
          takeaway: "分享如何跳脫純接案的時間上限，透過產品化募資、善用青創資源與經營一人公司，把插畫做成能放大規模的事業。"
        },
        {
          slug: "mika",
          shortName: "Mika",
          guest: "Mika · 插畫家",
          headline: "從幫朋友畫喜帖，一步步長出自己的原創 IP 變現之路",
          takeaway: "原本只是幫身邊朋友設計喜帖，如何在客製接案與原創創作之間找到定位，逐步建立辨識度高的個人 IP 與商品線。"
        }
      ]
    },
    {
      id: "teaching",
      tabLabel: "開課出書",
      fullLabel: "開課與出書",
      picks: [
        {
          slug: "roy",
          shortName: "Roy",
          guest: "Roy · 油性粉彩插畫老師",
          headline: "一盒油性粉彩也能開出爆款插畫課，做成一門長久生意",
          takeaway: "不用複雜昂貴媒材，從一盒親民的油性粉彩切入教學，拆解怎麼設計初學者畫得出成就感的課程，一路開班授課養活自己。"
        },
        {
          slug: "zendala-snow",
          shortName: "白雪老師",
          guest: "白雪老師 · 禪繞畫認證教師",
          headline: "沒美術背景也能開課：30 年國文老師退休後的畫畫第二人生",
          takeaway: "打破「一定要科班或很年輕才行」的迷思，分享退休後如何靠禪繞畫找回平靜，並一步步走上分享與教學的舞台。"
        },
        {
          slug: "livwan",
          shortName: "Liv",
          guest: "Liv · 繪本插畫家",
          headline: "從爆肝餐飲業到出版 70 本書：用生意頭腦經營插畫品牌",
          takeaway: "靠畫畫養活全家的真實經驗——不把創作當純興趣，而是結合國際出版市場需求與穩定產出，累積出 70 本作品。"
        }
      ]
    },
    {
      id: "business",
      tabLabel: "品牌心法",
      fullLabel: "品牌與商業思維",
      picks: [
        {
          slug: "ariya",
          shortName: "Ariya",
          guest: "插畫歐妮 Ariya",
          headline: "不用大爆紅也可以！小創作者靠插畫創業成功的關鍵",
          takeaway: "破除「要先破十萬粉才能賺錢」的迷思，拆解小創作者如何鎖定精準受眾、看懂商業模式，讓作品真正替自己帶來收入。"
        },
        {
          slug: "mindslow",
          shortName: "慢熟工作室",
          guest: "慢熟工作室",
          headline: "只會畫畫賺不到錢？用「插畫＋商業策略」主動行銷自己",
          takeaway: "把邏輯、策略與行銷放進設計整合力裡，讓自己不再只是被動等案子，而是能幫客戶解決商業問題的合作夥伴。"
        },
        {
          slug: "waki",
          shortName: "瓦基",
          guest: "瓦基 · 閱讀前哨站",
          headline: "讀美術班被說會餓死？想靠畫畫吃飯，反而更需要善用 AI",
          takeaway: "從曾經唸美術班的視角聊創作者在 AI 時代的優勢，分享如何用 AI 幫自己處理行政雜事，把寶貴心力留給真正的核心創作。"
        }
      ]
    }
  ];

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

  const PREVIEW_ARTICLE_ROUTES = {
    "zendala-snow": "./episode.html"
  };

  function getArticleHref(ep) {
    if (ep && ep.slug && PREVIEW_ARTICLE_ROUTES[ep.slug]) {
      return PREVIEW_ARTICLE_ROUTES[ep.slug];
    }
    return (ep && ep.article) || "";
  }

  function externalAttrs(url) {
    return /^https?:\/\//i.test(String(url || "")) ? ' target="_blank" rel="noopener noreferrer"' : "";
  }

  function buildActionLink(url, label, iconSvg, episodeTitle) {
    if (!url) {
      return `<span class="ep-action is-missing" aria-disabled="true" title="${escapeHtml(label)}待補">${iconSvg}<span>${escapeHtml(label)}待補</span></span>`;
    }
    return `<a class="ep-action" href="${escapeHtml(url)}"${externalAttrs(url)} aria-label="${escapeHtml(label)}：${escapeHtml(episodeTitle)}">${iconSvg}<span>${escapeHtml(label)}</span></a>`;
  }

  function renderActionBar(ep) {
    const articleUrl = getArticleHref(ep);
    return `
      <div class="ep-actions">
        ${buildActionLink(ep.video, "看影片", ICONS.video, ep.title)}
        ${buildActionLink(ep.audio, "Podcast", ICONS.audio, ep.title)}
        ${buildActionLink(articleUrl, "讀文章", ICONS.article, ep.title)}
      </div>
    `;
  }

  function renderSpotlight(ep, epNumber) {
    const coverHref = getArticleHref(ep) || ep.video || "#";
    return `
      <article class="spotlight-card">
        <a class="spotlight-media" href="${escapeHtml(coverHref)}"${externalAttrs(coverHref)} aria-label="前往單集文章：${escapeHtml(ep.title)}">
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
            <a href="${escapeHtml(coverHref)}"${externalAttrs(coverHref)}>${escapeHtml(ep.title)}</a>
          </h3>
          <p class="ep-summary">${escapeHtml(ep.summary)}</p>
          ${renderActionBar(ep)}
        </div>
      </article>
    `;
  }

  function renderEpisodeCard(ep, options) {
    const opts = options || {};
    const coverHref = getArticleHref(ep) || ep.video || "#";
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
        <a class="ep-card-media" href="${escapeHtml(coverHref)}"${externalAttrs(coverHref)} aria-label="前往單集文章：${escapeHtml(ep.title)}">
          ${buildThumbTag(ep, Boolean(opts.eager))}
        </a>
        <div class="ep-card-body">
          <div class="ep-meta">
            ${epTag}
            <time datetime="${escapeHtml(ep.date)}">${escapeHtml(formatDate(ep.date))}</time>
          </div>
          <h3 class="ep-card-title">
            <a href="${escapeHtml(coverHref)}"${externalAttrs(coverHref)}>${escapeHtml(ep.title)}</a>
          </h3>
          <p class="ep-card-summary">${escapeHtml(ep.summary)}</p>
          <div class="ep-card-footer">
            ${renderActionBar(ep)}
          </div>
        </div>
      </article>
    `;
  }

  function countEpisodesInTheme(list, themeId) {
    if (themeId === "all") return list.length;
    return list.filter(function (ep) {
      const themes = EPISODE_THEMES[ep.slug] || [];
      return themes.indexOf(themeId) !== -1;
    }).length;
  }

  function initTopicBinder(list) {
    const tabsEl = document.getElementById("binder-tabs");
    const panelEl = document.getElementById("binder-panel");
    const liveStatus = document.getElementById("binder-live-status");
    if (!tabsEl || !panelEl || !list.length) return;

    const total = list.length;
    const bySlug = new Map(
      list.map(function (ep, idx) {
        return [ep.slug, { ep: ep, num: total - idx }];
      })
    );

    let activeCatIndex = 0;
    let activePickIndex = 0;

    function renderTabs() {
      tabsEl.innerHTML = BINDER_CATEGORIES.map(function (cat, idx) {
        const selected = idx === activeCatIndex;
        const count = countEpisodesInTheme(list, cat.id);
        return `
          <button
            type="button"
            class="binder-tab"
            role="tab"
            id="binder-tab-${escapeHtml(cat.id)}"
            aria-selected="${selected ? "true" : "false"}"
            aria-controls="binder-panel"
            tabindex="${selected ? "0" : "-1"}"
            data-cat-idx="${idx}"
          >
            <span>${escapeHtml(cat.tabLabel)}</span>
            <span class="binder-tab-count">${count} 集</span>
          </button>
        `;
      }).join("");
    }

    function renderPanel(announce) {
      const cat = BINDER_CATEGORIES[activeCatIndex];
      const validPicks = cat.picks.filter(function (p) {
        return bySlug.has(p.slug);
      });
      if (!validPicks.length) return;
      if (activePickIndex >= validPicks.length) activePickIndex = 0;

      const pick = validPicks[activePickIndex];
      const hit = bySlug.get(pick.slug);
      const ep = hit.ep;
      const epNumStr = "EP." + String(hit.num).padStart(2, "0");
      const catTotal = countEpisodesInTheme(list, cat.id);
      const coverHref = ep.article || ep.video || "#";

      panelEl.setAttribute("aria-labelledby", "binder-tab-" + cat.id);
      panelEl.innerHTML = `
        <article class="binder-main">
          <div class="binder-copy">
            <div class="binder-eyebrow-row">
              <span class="binder-guest">${escapeHtml(pick.guest)}</span>
              <span class="ep-badge">${escapeHtml(epNumStr)} · ${escapeHtml(formatDate(ep.date))}</span>
            </div>
            <h2 class="binder-title">${escapeHtml(pick.headline)}</h2>
            <p class="binder-takeaway">${escapeHtml(pick.takeaway)}</p>
          </div>
          <a class="binder-cover" href="${escapeHtml(coverHref)}" target="_blank" rel="noopener noreferrer" aria-label="前往單集文章：${escapeHtml(ep.title)}">
            ${buildThumbTag(ep, true)}
          </a>
          <div class="binder-actions">
            ${renderActionBar(ep)}
          </div>
        </article>
        <div class="binder-footer">
          <div class="binder-more-row" role="group" aria-label="切換「${escapeHtml(cat.fullLabel)}」精選單集">
            <span class="binder-more-label">本類精選：</span>
            ${validPicks
              .map(function (p, i) {
                const isAct = i === activePickIndex;
                return `<button type="button" class="binder-pick${isAct ? " is-active" : ""}" data-pick-idx="${i}" aria-pressed="${isAct ? "true" : "false"}">${i + 1}. ${escapeHtml(p.shortName)}</button>`;
              })
              .join("")}
          </div>
          <a class="binder-more-all" href="./interviews.html?theme=${encodeURIComponent(cat.id)}#all-episodes">
            看全部 ${catTotal} 集「${escapeHtml(cat.fullLabel)}」→
          </a>
        </div>
      `;
      attachImageFallbacks(panelEl);

      if (announce && liveStatus) {
        liveStatus.textContent = "已切換到「" + cat.fullLabel + "」：" + pick.guest + "，" + pick.headline;
      }
    }

    tabsEl.addEventListener("click", function (event) {
      const btn = event.target.closest("button[data-cat-idx]");
      if (!btn) return;
      const idx = Number(btn.getAttribute("data-cat-idx"));
      if (Number.isNaN(idx) || idx === activeCatIndex) return;
      activeCatIndex = idx;
      activePickIndex = 0;
      renderTabs();
      renderPanel(true);
    });

    tabsEl.addEventListener("keydown", function (event) {
      const count = BINDER_CATEGORIES.length;
      let next = activeCatIndex;
      if (event.key === "ArrowRight") next = (activeCatIndex + 1) % count;
      else if (event.key === "ArrowLeft") next = (activeCatIndex - 1 + count) % count;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = count - 1;
      else return;

      event.preventDefault();
      activeCatIndex = next;
      activePickIndex = 0;
      renderTabs();
      renderPanel(true);
      const nextBtn = tabsEl.querySelector(`button[data-cat-idx="${next}"]`);
      if (nextBtn) nextBtn.focus();
    });

    panelEl.addEventListener("click", function (event) {
      const btn = event.target.closest("button[data-pick-idx]");
      if (!btn) return;
      const idx = Number(btn.getAttribute("data-pick-idx"));
      if (Number.isNaN(idx) || idx === activePickIndex) return;
      activePickIndex = idx;
      renderPanel(true);
    });

    renderTabs();
    renderPanel(false);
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
      const bySlug = new Map(
        list.map(function (ep, idx) {
          return [ep.slug, { ep: ep, num: total - idx }];
        })
      );

      const cardsHtml = FEATURED_SPEC.map(function (item) {
        const hit = bySlug.get(item.slug);
        if (!hit) return "";
        return renderEpisodeCard(hit.ep, {
          question: item.question,
          qNum: item.num,
          epNumber: hit.num,
          eager: true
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

    const validThemeIds = new Set(THEME_DEFINITIONS.map(function (t) { return t.id; }));
    let initialTheme = "all";
    try {
      const paramTheme = new URLSearchParams(window.location.search).get("theme");
      if (paramTheme && validThemeIds.has(paramTheme)) {
        initialTheme = paramTheme;
      }
    } catch (e) {}

    const INITIAL_BATCH = 12;
    let activeTheme = initialTheme;
    let query = "";
    let showAll = initialTheme !== "all";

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

  function initSwipeCarousels() {
    document.querySelectorAll("[data-swipe-rail]").forEach(function (rail) {
      var id = rail.getAttribute("data-swipe-rail");
      var cards = Array.prototype.slice.call(rail.children);
      var total = cards.length;
      if (!total) return;

      var counter = document.querySelector('[data-swipe-counter="' + id + '"]');
      var prevBtn = document.querySelector('[data-swipe-prev="' + id + '"]');
      var nextBtn = document.querySelector('[data-swipe-next="' + id + '"]');

      function getCurrentIndex() {
        var first = cards[0];
        if (!first) return 0;
        var style = window.getComputedStyle(rail);
        var gap = parseFloat(style.columnGap || style.gap) || 12;
        var step = first.getBoundingClientRect().width + gap;
        if (step <= 0) return 0;
        var idx = Math.round(rail.scrollLeft / step);
        return Math.max(0, Math.min(total - 1, idx));
      }

      function updateCounter() {
        if (counter) {
          counter.textContent = (getCurrentIndex() + 1) + " / " + total;
        }
      }

      function scrollByStep(delta) {
        var nextIdx = Math.max(0, Math.min(total - 1, getCurrentIndex() + delta));
        var target = cards[nextIdx];
        if (target) {
          var style = window.getComputedStyle(rail);
          var padLeft = parseFloat(style.paddingLeft) || 0;
          rail.scrollTo({ left: Math.max(0, target.offsetLeft - padLeft), behavior: "smooth" });
        }
      }

      var rafId = 0;
      rail.addEventListener("scroll", function () {
        if (rafId) return;
        rafId = window.requestAnimationFrame(function () {
          rafId = 0;
          updateCounter();
        });
      }, { passive: true });

      if (prevBtn) {
        prevBtn.addEventListener("click", function () { scrollByStep(-1); });
      }
      if (nextBtn) {
        nextBtn.addEventListener("click", function () { scrollByStep(1); });
      }

      updateCounter();
    });
  }

  function initExpandableLists() {
    document.querySelectorAll("[data-expand-target]").forEach(function (btn) {
      var targetId = btn.getAttribute("data-expand-target");
      var listEl = targetId ? document.getElementById(targetId) : null;
      if (!listEl) return;

      var collapsedText = btn.getAttribute("data-label-collapsed") || "展開全部 ↓";
      var expandedText = btn.getAttribute("data-label-expanded") || "收合 ↑";

      btn.addEventListener("click", function () {
        var expanded = listEl.classList.toggle("is-expanded");
        btn.setAttribute("aria-expanded", expanded ? "true" : "false");
        btn.textContent = expanded ? expandedText : collapsedText;
      });
    });
  }

  function initArticlePage(list) {
    const prose = document.getElementById("article-prose");
    if (!prose) return;

    // 1. Tag first Apple Podcasts iframe & YouTube embed for hero quick-jump buttons
    const podcastFrame = prose.querySelector('iframe[src*="embed.podcasts.apple.com"]');
    if (podcastFrame && !podcastFrame.id) {
      podcastFrame.id = "ep-podcast";
    }
    const ytEmbed = prose.querySelector(".wp-block-embed-youtube");
    if (ytEmbed && !ytEmbed.id) {
      ytEmbed.id = "ep-video";
    }

    // 2. Auto-generate Mobile & Desktop Table of Contents from native WP H2 headings
    const headings = Array.prototype.slice.call(prose.querySelectorAll("h2"));
    const mobileList = document.getElementById("article-toc-mobile-list");
    const desktopList = document.getElementById("article-toc-desktop-list");
    const mobileCount = document.getElementById("article-toc-count");
    const mobileDetails = document.getElementById("article-toc-mobile");

    if (headings.length > 0) {
      if (mobileCount) {
        mobileCount.textContent = "快速跳轉本文段落（" + headings.length + " 段）";
      }
      const tocMarkup = headings
        .map(function (h, idx) {
          const id = h.id || "sec-" + (idx + 1);
          h.id = id;
          const label = h.textContent.trim();
          const num = String(idx + 1).padStart(2, "0");
          return `<a class="toc-link" href="#${escapeHtml(id)}" data-toc-target="${escapeHtml(id)}"><span class="toc-num">${num}</span><span>${escapeHtml(label)}</span></a>`;
        })
        .join("");

      if (mobileList) {
        mobileList.innerHTML = tocMarkup;
        mobileList.querySelectorAll("a").forEach(function (a) {
          a.addEventListener("click", function () {
            if (mobileDetails) mobileDetails.open = false;
          });
        });
      }
      if (desktopList) {
        desktopList.innerHTML = tocMarkup;
      }

      // Active heading highlight on scroll
      if (desktopList && "IntersectionObserver" in window) {
        const tocLinks = Array.prototype.slice.call(desktopList.querySelectorAll(".toc-link"));
        const setActive = function (id) {
          tocLinks.forEach(function (link) {
            link.classList.toggle("is-active", link.getAttribute("data-toc-target") === id);
          });
        };
        const observer = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                setActive(entry.target.id);
              }
            });
          },
          { rootMargin: "-90px 0px -65% 0px", threshold: 0 }
        );
        headings.forEach(function (h) {
          observer.observe(h);
        });
      }
    }

    // 3. Reading progress bar
    const progressBar = document.getElementById("read-progress-bar");
    if (progressBar) {
      let ticking = false;
      const updateProgress = function () {
        ticking = false;
        const rect = prose.getBoundingClientRect();
        const totalDist = Math.max(1, prose.offsetHeight - window.innerHeight * 0.55);
        const passed = Math.max(0, -rect.top + 120);
        const pct = Math.max(0, Math.min(100, (passed / totalDist) * 100));
        progressBar.style.width = pct.toFixed(1) + "%";
      };
      window.addEventListener(
        "scroll",
        function () {
          if (!ticking) {
            ticking = true;
            window.requestAnimationFrame(updateProgress);
          }
        },
        { passive: true }
      );
      updateProgress();
    }

    // 4. Make native Kadence Accordion FAQ panes interactive in static preview
    prose.querySelectorAll(".wp-block-kadence-pane").forEach(function (pane) {
      const btn = pane.querySelector(".kt-blocks-accordion-header");
      if (!btn) return;
      btn.setAttribute("aria-expanded", "false");
      btn.addEventListener("click", function () {
        const isOpen = pane.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });
    });

    // 5. Render Related Interviews (auto-pulled from episodes.js)
    const relatedMount = document.getElementById("related-episodes-mount");
    if (relatedMount && list.length > 0) {
      const rawSlugs = (relatedMount.getAttribute("data-related-slugs") || "tsaotsao,cm-interview,roy")
        .split(",")
        .map(function (s) {
          return s.trim();
        })
        .filter(Boolean);
      const total = list.length;
      const bySlug = new Map(
        list.map(function (ep, idx) {
          return [ep.slug, { ep: ep, num: total - idx }];
        })
      );
      relatedMount.innerHTML = rawSlugs
        .map(function (slug) {
          const hit = bySlug.get(slug);
          if (!hit) return "";
          return renderEpisodeCard(hit.ep, { epNumber: hit.num, eager: true });
        })
        .join("");
      attachImageFallbacks(relatedMount);
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initMobileMenu();
    initPortraitFallbacks();
    initExpandableLists();
    const list = typeof episodes !== "undefined" && Array.isArray(episodes) ? episodes : [];
    initTopicBinder(list);
    initSharedEpisodeMounts(list);
    initArticlePage(list);
    initSwipeCarousels();
    initCatalog(list);
  });
})();
