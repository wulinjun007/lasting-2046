/* ============================================================
   留得住 · 2046 — interaction layer
   No dependencies. Motion degrades gracefully under
   prefers-reduced-motion. All controls are native & keyboardable.
   ============================================================ */

(() => {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  /* ------------------------------------------------------------
     Scroll progress + header state + active chapter
     ------------------------------------------------------------ */

  const header = $("#siteHeader");
  const progressBar = $("#scrollProgress");
  const progressLabel = $("#progressLabel");
  const navLinks = $$("[data-nav-link]");
  const navSections = navLinks
    .map((link) => {
      const id = link.getAttribute("href").slice(1);
      return { link, section: document.getElementById(id) };
    })
    .filter((item) => item.section);

  function updateScrollUI() {
    const root = document.documentElement;
    const maxScroll = Math.max(1, root.scrollHeight - window.innerHeight);
    const current = clamp(window.scrollY / maxScroll, 0, 1);
    const percent = Math.round(current * 100);

    if (progressBar) progressBar.style.width = `${current * 100}%`;
    if (progressLabel) progressLabel.textContent = `${String(percent).padStart(2, "0")}%`;
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 24);

    let activeId = "";
    const marker = window.scrollY + window.innerHeight * 0.38;
    navSections.forEach(({ section }) => {
      if (section.offsetTop <= marker) activeId = section.id;
    });

    navLinks.forEach((link) => {
      if (link.getAttribute("href") === `#${activeId}`) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  window.addEventListener("resize", updateScrollUI);
  updateScrollUI();

  /* ------------------------------------------------------------
     Reveal on scroll
     ------------------------------------------------------------ */

  const revealItems = $$(".reveal");

  revealItems.forEach((item) => {
    const siblings = Array.from(item.parentElement?.children || []).filter((el) =>
      el.classList.contains("reveal")
    );
    const index = Math.max(0, siblings.indexOf(item));
    item.style.setProperty("--d", String(Math.min(index, 5)));
  });

  if (reduceMotion.matches || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  } else {
    document.documentElement.classList.add("reveal-ready");

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -7% 0px", threshold: 0.06 }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  }

  /* ------------------------------------------------------------
     Chapter menu (native <dialog>)
     ------------------------------------------------------------ */

  const menu = $("#chapterMenu");
  const menuOpen = $("#menuOpen");
  const menuClose = $("#menuClose");

  if (menu && menuOpen) {
    let menuIsOpen = false;

    const handleMenuClosed = (restoreFocus = true) => {
      if (!menuIsOpen) return;
      menuIsOpen = false;
      menuOpen.setAttribute("aria-expanded", "false");
      document.body.classList.remove("menu-open");
      if (restoreFocus) menuOpen.focus({ preventScroll: true });
    };

    const openMenu = () => {
      if (typeof menu.showModal === "function") {
        menu.showModal();
      } else {
        menu.setAttribute("open", "");
      }
      menuIsOpen = true;
      menuOpen.setAttribute("aria-expanded", "true");
      document.body.classList.add("menu-open");
      menuClose?.focus();
    };

    const closeMenu = (restoreFocus = true) => {
      if (typeof menu.close === "function" && menu.open) {
        menu.close();
      } else {
        menu.removeAttribute("open");
      }
      handleMenuClosed(restoreFocus);
    };

    menuOpen.addEventListener("click", openMenu);
    menuClose?.addEventListener("click", () => closeMenu(true));

    menu.addEventListener("click", (event) => {
      if (event.target === menu) closeMenu(true);
    });

    menu.addEventListener("close", () => handleMenuClosed(true));

    $$("[data-menu-link]", menu).forEach((link) => {
      link.addEventListener("click", () => closeMenu(false));
    });
  }

  /* ------------------------------------------------------------
     Asset filters
     ------------------------------------------------------------ */

  const assetButtons = $$("[data-asset-filter]");
  const assetCards = $$("[data-category]", $("#assetGrid") || document);
  const assetCount = $("#assetCount");

  if (assetButtons.length && assetCards.length) {
    assetButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const filter = button.dataset.assetFilter;
        assetButtons.forEach((btn) => {
          const active = btn === button;
          btn.classList.toggle("is-active", active);
          btn.setAttribute("aria-pressed", String(active));
        });

        let visible = 0;
        assetCards.forEach((card) => {
          const show = filter === "all" || card.dataset.category === filter;
          card.classList.toggle("is-hidden", !show);
          if (show) {
            visible += 1;
            // Make sure filtered-in cards are not stuck in a pending reveal state.
            if (!reduceMotion.matches) card.classList.add("is-visible");
          }
        });

        if (assetCount) assetCount.textContent = String(visible);
      });
    });
  }

  /* ------------------------------------------------------------
     Industry filters
     ------------------------------------------------------------ */

  const industryButtons = $$("[data-industry-filter]");
  const industryCards = $$("[data-match]", $("#industryGrid") || document);
  const industryCount = $("#industryCount");

  if (industryButtons.length && industryCards.length) {
    industryButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const filter = button.dataset.industryFilter;
        industryButtons.forEach((btn) => {
          const active = btn === button;
          btn.classList.toggle("is-active", active);
          btn.setAttribute("aria-pressed", String(active));
        });

        let visible = 0;
        industryCards.forEach((card) => {
          const show = filter === "all" || card.dataset.match === filter;
          card.classList.toggle("is-hidden", !show);
          if (show) {
            visible += 1;
            if (!reduceMotion.matches) card.classList.add("is-visible");
          }
        });

        if (industryCount) industryCount.textContent = String(visible);
      });
    });
  }

  /* ------------------------------------------------------------
     Asset score table sorting
     ------------------------------------------------------------ */

  const scoreTable = $("#assetScoreTable");
  const sortButtons = $$("[data-sort]");

  if (scoreTable && scoreTable.tBodies.length) {
    const tbody = scoreTable.tBodies[0];
    const originalRows = Array.from(tbody.rows).map((row, index) => ({
      row,
      index,
    }));

    const sortRows = (key) => {
      $$("[data-sort-col]", scoreTable).forEach((th) => {
        if (th.dataset.sortCol === key) {
          th.setAttribute("aria-sort", "descending");
        } else {
          th.removeAttribute("aria-sort");
        }
      });

      const sorted = originalRows.slice().sort((a, b) => {
        const diff = Number(b.row.dataset[key] || 0) - Number(a.row.dataset[key] || 0);
        return diff !== 0 ? diff : a.index - b.index;
      });

      const fragment = document.createDocumentFragment();
      sorted.forEach(({ row }, position) => {
        const rank = row.querySelector(".row-rank");
        if (rank) rank.textContent = String(position + 1).padStart(2, "0");
        fragment.appendChild(row);
      });
      tbody.appendChild(fragment);
    };

    sortButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const key = button.dataset.sort;
        if (!key) return;
        sortButtons.forEach((btn) => {
          const active = btn === button;
          btn.classList.toggle("is-active", active);
          btn.setAttribute("aria-pressed", String(active));
        });
        sortRows(key);
      });
    });
  }

  /* ------------------------------------------------------------
     Long-term asset screener
     ------------------------------------------------------------ */

  const screener = $("#screener");

  if (screener) {
    const inputs = $$("[data-criterion]", screener);
    const scoreEl = $("#screenScore");
    const verdictEl = $("#screenVerdict");
    const hintEl = $("#screenHint");
    const ringEl = $("#scoreRing");
    const vetoEl = $("#vetoToggle");
    const loadSampleBtn = $("#loadSample");
    const resetBtn = $("#resetScreen");
    const RADIUS = 92;
    const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
    const sampleScores = [7, 8, 8, 7, 8, 7, 8, 8];

    let sampleActive = false;

    function updateScreener(forceSampleHint = false) {
      let sum = 0;
      inputs.forEach((input) => {
        const value = clamp(Number(input.value) || 0, 0, 10);
        sum += value;
        input.style.setProperty("--val", String(value * 10));
        const output = input.parentElement?.querySelector("output");
        if (output) output.textContent = String(value);
      });

      const score = Math.round((sum / (inputs.length * 10)) * 100);
      const vetoed = Boolean(vetoEl?.checked);

      if (scoreEl) scoreEl.textContent = String(score);
      if (ringEl) {
        ringEl.style.strokeDashoffset = String(CIRCUMFERENCE * (1 - score / 100));
        ringEl.style.stroke = vetoed ? "#ff7a61" : "";
        ringEl.style.opacity = score === 0 && !vetoed ? "0" : "1";
      }

      if (verdictEl) {
        verdictEl.classList.remove("is-low", "is-mid", "is-high", "is-veto");
      }

      let verdict = "暂不投入";
      let tone = "low";
      let hint = "拖动右侧 8 项指标，看看它是否值得长期投入。";

      if (vetoed) {
        verdict = "直接排除";
        tone = "veto";
        hint = "存在违法、无授权或不可接受风险，不受总分影响。";
      } else if (score === 0) {
        verdict = "暂不投入";
        tone = "low";
        hint = "拖动右侧 8 项指标，看看它是否值得长期投入。";
      } else if (score < 50) {
        verdict = "暂不投入";
        tone = "low";
        hint = "先别急着建设。回到真实需求、独立证据或净收益，找出最短的那块板。";
      } else if (score < 70) {
        verdict = "先补短板";
        tone = "mid";
        hint = "有一些基础，但还不够稳。优先补证据、净收益或可迁移性。";
      } else if (score < 85) {
        verdict = "小步验证";
        tone = "high";
        hint = "值得先用一个真实任务验证，而不是立刻投入十年。";
      } else {
        verdict = "优先投入";
        tone = "high";
        hint = "多项条件已经对齐。仍然要用真实项目和外部反馈持续校准。";
      }

      if (forceSampleHint && sampleActive && !vetoed) {
        hint = "示例评分：复杂交互异常案例库。值得先用一个真实任务验证。";
      }

      if (verdictEl) {
        verdictEl.textContent = verdict;
        verdictEl.classList.add(`is-${tone}`);
      }
      if (hintEl) hintEl.textContent = hint;
    }

    inputs.forEach((input) => {
      input.addEventListener("input", () => {
        sampleActive = false;
        updateScreener();
      });
    });

    vetoEl?.addEventListener("change", () => updateScreener());

    loadSampleBtn?.addEventListener("click", () => {
      sampleActive = true;
      inputs.forEach((input, index) => {
        input.value = String(sampleScores[index] ?? 0);
      });
      if (vetoEl) vetoEl.checked = false;
      updateScreener(true);
    });

    resetBtn?.addEventListener("click", () => {
      sampleActive = false;
      inputs.forEach((input) => {
        input.value = "0";
      });
      if (vetoEl) vetoEl.checked = false;
      updateScreener();
    });

    updateScreener();
  }

  /* ------------------------------------------------------------
     Daily growth-time allocator
     ------------------------------------------------------------ */

  const timeRange = $("#timeRange");

  if (timeRange) {
    const timeValue = $("#timeValue");
    const allocBar = $("#allocBar");
    const allocSpans = $$("[data-alloc]");
    const min = Number(timeRange.min) || 30;
    const max = Number(timeRange.max) || 180;

    function formatMinutes(value) {
      const rounded = Math.round(value * 10) / 10;
      return `${Number.isInteger(rounded) ? rounded : rounded.toFixed(1)} 分钟`;
    }

    function updateTimeAllocator() {
      const minutes = Number(timeRange.value) || 90;
      const pct = ((minutes - min) / (max - min)) * 100;
      timeRange.style.setProperty("--pct", String(pct));
      if (timeValue) timeValue.textContent = String(minutes);

      const parts = [];
      allocSpans.forEach((span) => {
        const share = Number(span.dataset.alloc) || 0;
        const value = (minutes * share) / 100;
        span.textContent = formatMinutes(value);
        parts.push(`${share}% ${formatMinutes(value)}`);
      });

      if (allocBar) {
        allocBar.setAttribute(
          "aria-label",
          `${minutes} 分钟成长时间分配：${parts.join("，")}`
        );
      }
    }

    timeRange.addEventListener("input", updateTimeAllocator);
    updateTimeAllocator();
  }

  /* ------------------------------------------------------------
     Reduce-motion change fallback
     ------------------------------------------------------------ */

  const onMotionPreferenceChange = (event) => {
    if (event.matches) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
    }
  };

  if (typeof reduceMotion.addEventListener === "function") {
    reduceMotion.addEventListener("change", onMotionPreferenceChange);
  } else if (typeof reduceMotion.addListener === "function") {
    reduceMotion.addListener(onMotionPreferenceChange);
  }
})();
