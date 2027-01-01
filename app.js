/* ==========================================================================
   Lahore.pk — Secure, Interactive City Portal Engine
   Zero unsafe innerHTML with user data | Full i18n (UR/EN/PA) | Dark Mode
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE = {
    lang: "lahore_pk_lang",
    theme: "lahore_pk_theme",
    saved: "lahore_pk_saved",
    customBiz: "lahore_pk_custom_biz",
    customCls: "lahore_pk_custom_cls"
  };

  let state = {
    lang: loadJSON(STORAGE.lang, "ur"),
    theme: loadJSON(STORAGE.theme, "light"),
    bizCategory: "all",
    bizQuery: "",
    savedIds: new Set(loadJSON(STORAGE.saved, [])),
    deferredPrompt: null,
    heroPaused: false
  };

  const I18N = () => window.LAHORE_I18N[state.lang] || window.LAHORE_I18N.ur;
  const DATA = window.LAHORE_DATA;

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      /* ignore quota errors */
    }
  }

  function getLocalized(obj) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    return obj[state.lang] || obj.ur || obj.en || "";
  }

  // Safe DOM element builder (XSS-proof — uses textContent for all dynamic strings)
  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => {
      if (k === "class") node.className = v;
      else if (k === "text") node.textContent = v;
      else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2), v);
      else if (v !== null && v !== undefined) node.setAttribute(k, String(v));
    });
    children.forEach((child) => {
      if (!child) return;
      node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
    });
    return node;
  }

  function createSvg(pathData, attrs = {}) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", attrs.viewBox || "0 0 24 24");
    svg.setAttribute("fill", attrs.fill || "none");
    svg.setAttribute("stroke", attrs.stroke || "currentColor");
    svg.setAttribute("stroke-width", attrs.strokeWidth || "2");
    if (attrs.class) svg.setAttribute("class", attrs.class);
    const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
    p.setAttribute("d", pathData);
    svg.appendChild(p);
    return svg;
  }

  function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("is-show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toast.classList.remove("is-show"), 3200);
  }

  function applyTheme(theme) {
    state.theme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", state.theme);
    const sun = document.getElementById("themeIconSun");
    const moon = document.getElementById("themeIconMoon");
    if (sun && moon) {
      sun.style.display = state.theme === "dark" ? "none" : "block";
      moon.style.display = state.theme === "dark" ? "block" : "none";
    }
    saveJSON(STORAGE.theme, state.theme);
  }

  function applyLanguage(lang) {
    if (!window.LAHORE_I18N[lang]) lang = "ur";
    state.lang = lang;
    const dict = I18N();
    document.documentElement.lang = lang;
    document.documentElement.dir = dict.dir;
    document.title = dict.siteTitle;

    const langSelect = document.getElementById("langSelect");
    if (langSelect) langSelect.value = lang;

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (dict[key]) node.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
      const key = node.getAttribute("data-i18n-placeholder");
      if (dict[key]) node.setAttribute("placeholder", dict[key]);
    });

    updateVideoToggleLabel();
    saveJSON(STORAGE.lang, lang);
    renderAll();
  }

  function updateVideoToggleLabel() {
    const text = document.getElementById("videoToggleText");
    if (!text) return;
    text.textContent = state.heroPaused ? I18N().videoPlay : I18N().videoPause;
  }

  function getAllBusinesses() {
    const custom = loadJSON(STORAGE.customBiz, []);
    return [...custom, ...DATA.businesses];
  }

  function getAllClassifieds() {
    const custom = loadJSON(STORAGE.customCls, []);
    return [...custom, ...DATA.classifieds];
  }

  function toggleBookmark(id) {
    if (state.savedIds.has(id)) {
      state.savedIds.delete(id);
      showToast(I18N().toastRemoved);
    } else {
      state.savedIds.add(id);
      showToast(I18N().toastSaved);
    }
    saveJSON(STORAGE.saved, Array.from(state.savedIds));
    updateSavedBadge();
    renderBusinesses();
    renderHeritage();
  }

  function updateSavedBadge() {
    const badge = document.getElementById("savedCount");
    if (badge) badge.textContent = String(state.savedIds.size);
  }

  // Render Helpers
  function renderSimpleList(containerId, items, labelKey, valueKey) {
    const host = document.getElementById(containerId);
    if (!host) return;
    host.replaceChildren();
    items.forEach((item) => {
      host.appendChild(
        el("div", { class: "data-row" }, [
          el("strong", { text: getLocalized(item[labelKey]) }),
          el("span", { class: "accent-val", text: item[valueKey] })
        ])
      );
    });
  }

  function renderGates() {
    const host = document.getElementById("gatesGrid");
    if (!host) return;
    host.replaceChildren();
    DATA.gates.forEach((gate) => {
      host.appendChild(
        el("div", { class: "gate-pill" }, [
          el("span", { class: "gate-num", text: String(gate.num) }),
          el("span", { class: "gate-name", text: getLocalized(gate) })
        ])
      );
    });
  }

  function renderBizFilters() {
    const host = document.getElementById("bizFilterPills");
    if (!host) return;
    host.replaceChildren();
    DATA.businessCategories.forEach((cat) => {
      const btn = el("button", {
        type: "button",
        class: `filter-pill${state.bizCategory === cat.id ? " active" : ""}`,
        text: getLocalized(cat),
        onclick: () => {
          state.bizCategory = cat.id;
          renderBizFilters();
          renderBusinesses();
        }
      });
      host.appendChild(btn);
    });
  }

  function renderBusinesses() {
    const host = document.getElementById("businessGrid");
    if (!host) return;
    host.replaceChildren();

    const q = state.bizQuery.trim().toLowerCase();
    const filtered = getAllBusinesses().filter((b) => {
      const catOk = state.bizCategory === "all" || b.category === state.bizCategory;
      if (!catOk) return false;
      if (!q) return true;
      const hay = `${getLocalized(b.name)} ${getLocalized(b.area)} ${getLocalized(b.desc)} ${b.category}`.toLowerCase();
      return hay.includes(q);
    });

    if (!filtered.length) {
      host.appendChild(el("div", { class: "empty-state", text: I18N().noResults }));
      return;
    }

    filtered.forEach((b) => {
      const saved = state.savedIds.has(b.id);
      const catObj = DATA.businessCategories.find((c) => c.id === b.category);
      const card = el("article", { class: "card" }, [
        el("div", { class: "card-media" }, [
          el("img", { src: b.image || "assets/images/hero-lahore.jpg", alt: getLocalized(b.name), loading: "lazy" }),
          el("span", { class: "card-badge", text: catObj ? getLocalized(catObj) : b.category }),
          el("button", {
            type: "button",
            class: `card-save-btn${saved ? " is-saved" : ""}`,
            "aria-label": "Bookmark",
            onclick: () => toggleBookmark(b.id)
          }, [createSvg("M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z", { fill: saved ? "currentColor" : "none" })])
        ]),
        el("div", { class: "card-body" }, [
          el("div", { class: "card-meta-row" }, [
            el("span", { class: "card-category", text: getLocalized(b.area) }),
            el("span", { class: "card-rating", text: `★ ${b.rating || "4.7"}` })
          ]),
          el("h3", { class: "card-title", text: getLocalized(b.name) }),
          el("p", { class: "card-text", text: getLocalized(b.desc) })
        ]),
        el("div", { class: "card-footer" }, [
          el("a", {
            class: "btn btn-primary btn-sm",
            href: `tel:${b.phone.replace(/[^\d+]/g, "")}`,
            text: I18N().callNow
          }),
          el("button", {
            type: "button",
            class: "btn btn-outline btn-sm",
            text: I18N().viewDetails,
            onclick: () => openDetailModal(getLocalized(b.name), getLocalized(b.desc), getLocalized(b.area), b.phone)
          })
        ])
      ]);
      host.appendChild(card);
    });
  }

  function renderHeritage() {
    const host = document.getElementById("heritageGrid");
    if (!host) return;
    host.replaceChildren();
    DATA.heritagePlaces.forEach((h) => {
      const saved = state.savedIds.has(h.id);
      host.appendChild(
        el("article", { class: "card" }, [
          el("div", { class: "card-media" }, [
            el("img", { src: h.image, alt: getLocalized(h.name), loading: "lazy" }),
            el("span", { class: "card-badge", text: getLocalized(h.tag) }),
            el("button", {
              type: "button",
              class: `card-save-btn${saved ? " is-saved" : ""}`,
              "aria-label": "Bookmark",
              onclick: () => toggleBookmark(h.id)
            }, [createSvg("M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z", { fill: saved ? "currentColor" : "none" })])
          ]),
          el("div", { class: "card-body" }, [
            el("div", { class: "card-info-line" }, [
              createSvg("M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"),
              el("span", { text: getLocalized(h.area) })
            ]),
            el("h3", { class: "card-title", text: getLocalized(h.name) }),
            el("p", { class: "card-text", text: getLocalized(h.desc) })
          ])
        ])
      );
    });
  }

  function renderDirectoryCards(hostId, items) {
    const host = document.getElementById(hostId);
    if (!host) return;
    host.replaceChildren();
    items.forEach((item) => {
      host.appendChild(
        el("article", { class: "card" }, [
          el("div", { class: "card-body" }, [
            el("div", { class: "card-meta-row" }, [
              el("span", { class: "card-category", text: getLocalized(item.type) })
            ]),
            el("h3", { class: "card-title", text: getLocalized(item.name) }),
            el("p", { class: "card-text", text: getLocalized(item.desc) }),
            el("div", { class: "card-info-line" }, [
              createSvg("M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"),
              el("span", { text: getLocalized(item.area) })
            ])
          ]),
          el("div", { class: "card-footer" }, [
            el("a", { class: "btn btn-primary btn-sm", href: `tel:${item.phone.replace(/[^\d+]/g, "")}`, text: I18N().callNow }),
            el("span", { dir: "ltr", style: "font-size:0.84rem;color:var(--color-muted);", text: item.phone })
          ])
        ])
      );
    });
  }

  function renderServices() {
    const host = document.getElementById("servicesGrid");
    if (!host) return;
    host.replaceChildren();
    DATA.govtServices.forEach((srv) => {
      host.appendChild(
        el("article", { class: "card" }, [
          el("div", { class: "card-body" }, [
            el("h3", { class: "card-title", text: getLocalized(srv.name) }),
            el("p", { class: "card-text", text: getLocalized(srv.desc) })
          ]),
          el("div", { class: "card-footer" }, [
            el("a", {
              class: "btn btn-primary btn-sm",
              href: srv.url,
              target: "_blank",
              rel: "noopener noreferrer",
              text: I18N().viewDetails
            })
          ])
        ])
      );
    });
  }

  function renderNews() {
    const host = document.getElementById("newsGrid");
    if (!host) return;
    host.replaceChildren();
    DATA.news.forEach((n) => {
      host.appendChild(
        el("article", { class: "card" }, [
          el("div", { class: "card-media" }, [
            el("img", { src: n.image, alt: getLocalized(n.title), loading: "lazy" }),
            el("span", { class: "card-badge", text: getLocalized(n.tag) })
          ]),
          el("div", { class: "card-body" }, [
            el("div", { class: "card-meta-row" }, [
              el("span", { text: n.date, dir: "ltr" })
            ]),
            el("h3", { class: "card-title", text: getLocalized(n.title) }),
            el("p", { class: "card-text", text: getLocalized(n.summary) })
          ])
        ])
      );
    });
  }

  function renderClassifieds() {
    const host = document.getElementById("classifiedsGrid");
    if (!host) return;
    host.replaceChildren();
    getAllClassifieds().forEach((c) => {
      host.appendChild(
        el("article", { class: "card" }, [
          el("div", { class: "card-body" }, [
            el("div", { class: "card-meta-row" }, [
              el("span", { class: "card-category", text: getLocalized(c.type) }),
              el("strong", { dir: "ltr", style: "color:var(--color-gold);", text: c.price })
            ]),
            el("h3", { class: "card-title", text: getLocalized(c.title) }),
            el("div", { class: "card-info-line" }, [
              createSvg("M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"),
              el("span", { text: getLocalized(c.area) })
            ])
          ]),
          el("div", { class: "card-footer" }, [
            el("a", { class: "btn btn-primary btn-sm", href: `tel:${c.phone.replace(/[^\d+]/g, "")}`, text: I18N().callNow }),
            el("span", { dir: "ltr", style: "font-size:0.84rem;color:var(--color-muted);", text: c.phone })
          ])
        ])
      );
    });
  }

  function renderEmergency() {
    const host = document.getElementById("emergencyGrid");
    if (!host) return;
    host.replaceChildren();
    DATA.emergency.forEach((em) => {
      host.appendChild(
        el("a", { class: "emergency-card", href: `tel:${em.num}` }, [
          el("div", {}, [
            el("div", { class: "emergency-name", text: getLocalized(em.name) }),
            el("div", { class: "emergency-desc", text: getLocalized(em.desc) })
          ]),
          el("span", { class: "emergency-num", text: em.num })
        ])
      );
    });
  }

  // Modal Engine
  function openModal(title, bodyNode) {
    const backdrop = document.getElementById("modalBackdrop");
    const content = document.getElementById("modalContent");
    if (!backdrop || !content) return;
    content.replaceChildren(
      el("div", { class: "modal-head" }, [
        el("h3", { class: "modal-title", text: title }),
        el("button", { type: "button", class: "modal-close", "aria-label": "Close", text: "×", onclick: closeModal })
      ]),
      bodyNode
    );
    backdrop.classList.add("is-open");
    backdrop.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    const backdrop = document.getElementById("modalBackdrop");
    if (!backdrop) return;
    backdrop.classList.remove("is-open");
    backdrop.setAttribute("aria-hidden", "true");
  }

  function openDetailModal(title, desc, area, phone) {
    openModal(
      title,
      el("div", { style: "display:flex;flex-direction:column;gap:12px;" }, [
        el("p", { text: desc }),
        el("p", { style: "color:var(--color-muted);", text: `📍 ${area}` }),
        el("a", { class: "btn btn-primary", href: `tel:${phone.replace(/[^\d+]/g, "")}`, text: `${I18N().callNow}: ${phone}` })
      ])
    );
  }

  function openSavedModal() {
    const allItems = [...getAllBusinesses(), ...DATA.heritagePlaces];
    const saved = allItems.filter((item) => state.savedIds.has(item.id));
    const list = el("div", { class: "data-list" });
    if (!saved.length) {
      list.appendChild(el("p", { style: "color:var(--color-muted);padding:12px 0;", text: I18N().savedEmpty }));
    } else {
      saved.forEach((item) => {
        list.appendChild(
          el("div", { class: "data-row" }, [
            el("strong", { text: getLocalized(item.name) }),
            el("button", {
              type: "button",
              class: "btn btn-outline btn-sm",
              text: "×",
              onclick: () => { toggleBookmark(item.id); openSavedModal(); }
            })
          ])
        );
      });
    }
    openModal(I18N().savedTitle, list);
  }

  function openAddBusinessModal() {
    const nameInput = el("input", { class: "form-control", required: true, maxlength: 80 });
    const catSelect = el("select", { class: "form-control" });
    DATA.businessCategories.filter((c) => c.id !== "all").forEach((c) => {
      catSelect.appendChild(el("option", { value: c.id, text: getLocalized(c) }));
    });
    const areaInput = el("input", { class: "form-control", required: true, maxlength: 80 });
    const phoneInput = el("input", { class: "form-control", type: "tel", required: true, maxlength: 25 });
    const descInput = el("textarea", { class: "form-control", rows: 3, required: true, maxlength: 300 });

    const form = el("form", {
      onsubmit: (e) => {
        e.preventDefault();
        const custom = loadJSON(STORAGE.customBiz, []);
        custom.unshift({
          id: `biz-custom-${Date.now()}`,
          category: catSelect.value,
          rating: "5.0",
          phone: phoneInput.value.trim(),
          image: "assets/images/food-street.jpg",
          name: { ur: nameInput.value.trim(), en: nameInput.value.trim(), pa: nameInput.value.trim() },
          area: { ur: areaInput.value.trim(), en: areaInput.value.trim(), pa: areaInput.value.trim() },
          desc: { ur: descInput.value.trim(), en: descInput.value.trim(), pa: descInput.value.trim() }
        });
        saveJSON(STORAGE.customBiz, custom);
        renderBusinesses();
        closeModal();
        showToast(I18N().toastBizAdded);
      }
    }, [
      el("div", { class: "form-group" }, [el("label", { text: I18N().lblName }), nameInput]),
      el("div", { class: "form-group" }, [el("label", { text: I18N().modalCat }), catSelect]),
      el("div", { class: "form-group" }, [el("label", { text: I18N().modalArea }), areaInput]),
      el("div", { class: "form-group" }, [el("label", { text: I18N().lblPhone }), phoneInput]),
      el("div", { class: "form-group" }, [el("label", { text: I18N().lblMsg }), descInput]),
      el("button", { type: "submit", class: "btn btn-primary", style: "width:100%", text: I18N().modalSubmit })
    ]);
    openModal(I18N().modalAddBizTitle, form);
  }

  function openAddClassifiedModal() {
    const titleInput = el("input", { class: "form-control", required: true, maxlength: 90 });
    const priceInput = el("input", { class: "form-control", required: true, maxlength: 40 });
    const areaInput = el("input", { class: "form-control", required: true, maxlength: 80 });
    const phoneInput = el("input", { class: "form-control", type: "tel", required: true, maxlength: 25 });

    const form = el("form", {
      onsubmit: (e) => {
        e.preventDefault();
        const custom = loadJSON(STORAGE.customCls, []);
        custom.unshift({
          id: `cls-custom-${Date.now()}`,
          type: { ur: "نیا اشتہار", en: "New Listing", pa: "نواں اشتہار" },
          price: priceInput.value.trim(),
          area: { ur: areaInput.value.trim(), en: areaInput.value.trim(), pa: areaInput.value.trim() },
          title: { ur: titleInput.value.trim(), en: titleInput.value.trim(), pa: titleInput.value.trim() },
          phone: phoneInput.value.trim()
        });
        saveJSON(STORAGE.customCls, custom);
        renderClassifieds();
        closeModal();
        showToast(I18N().toastClsAdded);
      }
    }, [
      el("div", { class: "form-group" }, [el("label", { text: I18N().lblTopic }), titleInput]),
      el("div", { class: "form-group" }, [el("label", { text: "Price / Salary" }), priceInput]),
      el("div", { class: "form-group" }, [el("label", { text: I18N().modalArea }), areaInput]),
      el("div", { class: "form-group" }, [el("label", { text: I18N().lblPhone }), phoneInput]),
      el("button", { type: "submit", class: "btn btn-primary", style: "width:100%", text: I18N().modalSubmit })
    ]);
    openModal(I18N().modalAddClsTitle, form);
  }

  function renderAll() {
    renderSimpleList("prayerList", DATA.prayerTimes, "label", "time");
    renderSimpleList("goldList", DATA.goldRates, "label", "value");
    renderSimpleList("fxList", DATA.currencyRates, "label", "value");
    renderGates();
    renderBizFilters();
    renderBusinesses();
    renderHeritage();
    renderDirectoryCards("educationGrid", DATA.education);
    renderDirectoryCards("healthGrid", DATA.hospitals);
    renderServices();
    renderNews();
    renderClassifieds();
    renderEmergency();
    updateSavedBadge();
  }

  function initClock() {
    const clock = document.getElementById("liveClock");
    if (!clock) return;
    const tick = () => {
      clock.textContent = new Date().toLocaleTimeString("en-PK", {
        timeZone: "Asia/Karachi",
        hour: "2-digit",
        minute: "2-digit"
      });
    };
    tick();
    setInterval(tick, 30000);
  }

  function bindEvents() {
    document.getElementById("langSelect")?.addEventListener("change", (e) => applyLanguage(e.target.value));
    document.getElementById("themeToggle")?.addEventListener("click", () => applyTheme(state.theme === "dark" ? "light" : "dark"));
    document.getElementById("savedBtn")?.addEventListener("click", openSavedModal);
    document.getElementById("openAddBizBtn")?.addEventListener("click", openAddBusinessModal);
    document.getElementById("openAddBizHero")?.addEventListener("click", openAddBusinessModal);
    document.getElementById("openAddBizCta")?.addEventListener("click", openAddBusinessModal);
    document.getElementById("openAddClsBtn")?.addEventListener("click", openAddClassifiedModal);

    // Mobile Menu
    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");
    menuToggle?.addEventListener("click", () => {
      const open = mainNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });
    mainNav?.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        mainNav.classList.remove("is-open");
        menuToggle?.setAttribute("aria-expanded", "false");
      });
    });

    // Global Search
    document.getElementById("heroSearchForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = document.getElementById("heroSearchInput").value;
      state.bizQuery = val;
      const inline = document.getElementById("bizSearchInput");
      if (inline) inline.value = val;
      state.bizCategory = "all";
      renderBizFilters();
      renderBusinesses();
      document.getElementById("directory")?.scrollIntoView({ behavior: "smooth" });
      showToast(I18N().toastSearchJump);
    });

    document.getElementById("bizSearchInput")?.addEventListener("input", (e) => {
      state.bizQuery = e.target.value;
      renderBusinesses();
    });

    // Contact Form
    document.getElementById("contactForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      e.target.reset();
      showToast(I18N().toastContact);
    });

    // Hero Video Support & Pause/Play Control
    const heroVideo = document.getElementById("heroVideo");
    const heroSection = document.getElementById("home");
    heroVideo?.addEventListener("canplay", () => heroVideo.classList.add("is-ready"));
    document.getElementById("videoToggleBtn")?.addEventListener("click", () => {
      state.heroPaused = !state.heroPaused;
      heroSection?.classList.toggle("is-paused", state.heroPaused);
      if (heroVideo && heroVideo.classList.contains("is-ready")) {
        if (state.heroPaused) heroVideo.pause();
        else heroVideo.play().catch(() => {});
      }
      updateVideoToggleLabel();
    });

    // Modal Backdrop Close
    document.getElementById("modalBackdrop")?.addEventListener("click", (e) => {
      if (e.target.id === "modalBackdrop") closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });

    // Scroll to Top
    const scrollBtn = document.getElementById("scrollTopBtn");
    window.addEventListener("scroll", () => {
      scrollBtn?.classList.toggle("is-visible", window.scrollY > 420);
    }, { passive: true });
    scrollBtn?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

    // PWA Install Prompt
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      state.deferredPrompt = e;
    });
    document.getElementById("installAppBtn")?.addEventListener("click", async () => {
      if (state.deferredPrompt) {
        state.deferredPrompt.prompt();
        await state.deferredPrompt.userChoice;
        state.deferredPrompt = null;
      } else {
        showToast(I18N().toastInstallReady);
      }
    });

    // Service Worker Registration
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyTheme(state.theme);
    applyLanguage(state.lang);
    initClock();
    bindEvents();
  });
})();
