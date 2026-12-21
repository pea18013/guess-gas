(function () {
  "use strict";

  const GASES = GAS_LIBRARY;
  const STAGE_ORDER = { junior: 0, senior: 1, university: 2 };
  const TESTS = TEST_DEFS.slice().sort((a, b) => {
    if (a.group !== b.group) return a.group === "chemical" ? -1 : 1;
    if (a.group === "instrument") return 0;
    return (STAGE_ORDER[a.stage] ?? 99) - (STAGE_ORDER[b.stage] ?? 99);
  });
  const gasById = new Map(GASES.map((gas) => [gas.id, gas]));
  const testById = new Map(TESTS.map((test) => [test.id, test]));
  const STORAGE_KEYS = {
    progress: "guessgas_v1_progress",
    active: "guessgas_v1_active",
    theme: "guessgas_v1_theme",
    lang: "guessgas_v1_lang",
    mode: "guessgas_v1_mode"
  };
  const VALID_STATUSES = new Set(["active", "solved", "failed", "gaveup"]);
  const KIND_ORDER = ["元素氣體", "無機氣體", "有機氣體"];
  const MODE_LEVELS = {
    easy: ["core"],
    normal: ["core", "senior"],
    challenge: ["core", "senior", "extension"]
  };
  const MODE_NAMES = {
    easy: "modeEasy",
    normal: "modeNormal",
    challenge: "modeChallenge"
  };
  const MODE_HINTS = {
    easy: "modeHintEasy",
    normal: "modeHintNormal",
    challenge: "modeHintChallenge"
  };
  const CJK_RE = /[\u3400-\u9fff]/;
  const SUBSCRIPT_DIGITS = { "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉" };
  const SUBSCRIPT_TO_DIGIT = { "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4", "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9" };

  const state = {
    progress: { solved: [] },
    active: null,
    theme: "dark",
    lang: "zh",
    mode: "normal"
  };

  const modal = {
    mode: null,
    group: null,
    max: 0,
    selected: new Set(),
    query: "",
    lastFocus: null,
    galleryFilter: "attempted",
    galleryQuery: "",
    galleryReturn: null,
    practiceGasId: null,
    practiceResults: new Map(),
    practiceQuery: "",
    practiceOrigin: "gallery"
  };

  let toastTimer = 0;
  const dom = {};

  const $ = (id) => document.getElementById(id);

  function t(key, vars) {
    const lang = state.lang === "en" ? "en" : "zh";
    let text = UI[lang] && Object.prototype.hasOwnProperty.call(UI[lang], key)
      ? UI[lang][key]
      : (UI.zh && Object.prototype.hasOwnProperty.call(UI.zh, key) ? UI.zh[key] : key);
    if (vars) {
      for (const [name, value] of Object.entries(vars)) {
        text = text.split(`{${name}}`).join(String(value));
      }
    }
    return text;
  }

  function gasName(gas) {
    if (!gas) return "";
    return state.lang === "en" && GAS_EN[gas.id] ? GAS_EN[gas.id].name : gas.name;
  }

  function gasInfo(gas) {
    if (!gas) return "";
    return state.lang === "en" && GAS_EN[gas.id] ? GAS_EN[gas.id].info : gas.info;
  }

  function kindLabel(kind, plural = false) {
    if (state.lang !== "en") return kind;
    return (plural ? KIND_EN_PLURAL[kind] : KIND_EN[kind]) || kind;
  }

  function testName(test) {
    if (!test) return "";
    return state.lang === "en" && TEST_EN[test.id] && TEST_EN[test.id].name ? TEST_EN[test.id].name : test.name;
  }

  function testDesc(test) {
    if (!test) return "";
    return state.lang === "en" && TEST_EN[test.id] && TEST_EN[test.id].desc ? TEST_EN[test.id].desc : test.desc;
  }

  function testMatchesQuery(test, query) {
    if (!query) return true;
    const q = String(query).toLowerCase().trim();
    if (!q) return true;
    const names = [test.name, TEST_EN[test.id] && TEST_EN[test.id].name].filter(Boolean);
    const asciiQuery = /^[\x20-\x7E]+$/.test(q);
    const pattern = asciiQuery
      ? new RegExp(`(^|[^a-z0-9])${q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`, "i")
      : null;
    return names.some((name) => {
      const value = String(name).toLowerCase();
      return pattern ? pattern.test(value) : value.includes(q);
    });
  }

  function testDefaultResult(test) {
    if (!test) return "";
    return state.lang === "en" && TEST_EN[test.id] && TEST_EN[test.id].defaultResult !== undefined
      ? TEST_EN[test.id].defaultResult
      : test.defaultResult;
  }

  function pointsText(points) {
    return state.lang === "en" ? `${points} ${points === 1 ? "pt" : "pts"}` : `${points} 點`;
  }

  function englishNeutral(value) {
    return String(value)
      .replace(/、/g, ", ")
      .replace(/（/g, " (")
      .replace(/）/g, ")")
      .replace(/；/g, "; ")
      .replace(/：/g, ": ")
      .replace(/，/g, ", ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function translateMSResult(value) {
    const out = String(value)
      .replace(/（([^）]*) 同位素；([^）]*) 為主）/g, "($1 isotopes; $2 major)")
      .replace(/（([^）]*) 同位素）/g, "($1 isotopes)")
      .replace(/；同位素高峰 /g, "; isotope peaks ")
      .replace(/；同位素 /g, "; isotopes ");
    return englishNeutral(out.replace(/\(/g, " ("));
  }

  function testCost(test) {
    const cost = Number(test && test.cost);
    return Number.isFinite(cost) && cost > 0 ? cost : 1;
  }

  function usedTestPoints() {
    if (!state.active) return 0;
    return state.active.testIds.reduce((total, id) => {
      const test = testById.get(id);
      return total + (test ? testCost(test) : 1);
    }, 0);
  }

  function testPointsLeft() {
    return Math.max(0, TEST_LIMIT - usedTestPoints());
  }

  function selectedTestPoints() {
    let total = 0;
    for (const id of modal.selected) {
      const test = testById.get(id);
      if (test) total += testCost(test);
    }
    return total;
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[ch]);
  }

  function formatFormula(formula) {
    return String(formula).replace(/[0-9]/g, (digit) => SUBSCRIPT_DIGITS[digit] || digit);
  }

  function normalizeFormula(value) {
    let out = String(value)
      .normalize("NFKC")
      .replace(/[₀-₉]/g, (ch) => SUBSCRIPT_TO_DIGIT[ch] || ch)
      .replace(/\s+/g, "")
      .toLowerCase();
    out = out.replace(/\((?:g|gas)\)$/, "");
    return out;
  }

  function isFormulaLike(normalized) {
    return /^[a-z0-9()]+$/.test(normalized) && /[a-z]/.test(normalized);
  }

  function getTestResult(gas, test) {
    if (!gas || !test) return "—";
    if (test.id === "density") {
      const value = (gas.mw / 28.97).toFixed(1);
      return state.lang === "en"
        ? `approx. ${value} (air = 1.00)`
        : `約 ${value}（空氣 = 1.00）`;
    }
    const hasCustom = Object.prototype.hasOwnProperty.call(gas.tests, test.id);
    if (state.lang !== "en") {
      if (hasCustom) return gas.tests[test.id];
      return test.defaultResult !== null && test.defaultResult !== undefined ? test.defaultResult : "—";
    }
    if (!hasCustom) {
      const fallback = testDefaultResult(test);
      return fallback !== null && fallback !== undefined ? fallback : "—";
    }
    const value = gas.tests[test.id];
    if (!CJK_RE.test(value)) return englishNeutral(value);
    if (Object.prototype.hasOwnProperty.call(RESULT_EN, value)) return RESULT_EN[value];
    if (/^碎片\s/.test(value)) return "fragments " + englishNeutral(value.replace(/^碎片\s*/, ""));
    if (/^約 [\d.]+ D$/.test(value)) return value.replace(/^約 /, "approx. ");
    if (/^M⁺ m\/z /.test(value)) return translateMSResult(value);
    return value;
  }

  function spectrumPeaks(test, result) {
    if (!test || !result) return [];
    const text = String(result);
    let raw = null;
    if (test.id === "ir" || test.id === "irFingerprint") {
      if (!text.includes("cm⁻¹")) return [];
      raw = text;
    } else if (test.id === "ms" || test.id === "msFragments") {
      raw = test.id === "ms" ? text.replace(/（[^）]*）|\([^)]*\)/g, " ") : text;
    } else {
      return [];
    }
    const peaks = (raw.match(/\d+(?:\.\d+)?/g) || [])
      .map(Number)
      .filter(Number.isFinite);
    return [...new Set(peaks)];
  }

  function buildSpectrumChartHtml(test, result) {
    const peaks = spectrumPeaks(test, result);
    if (peaks.length === 0) return "";
    const isIR = test.id === "ir" || test.id === "irFingerprint";
    const caption = t(isIR ? "spectrumCaptionIR" : "spectrumCaptionMS");
    const W = 320;
    const H = 86;
    const top = 10;
    const bottom = 60;
    const left = 16;
    const right = 10;
    let lo;
    let hi;
    let ticks;
    if (test.id === "ir") {
      lo = 4000;
      hi = 1500;
      ticks = [4000, 3000, 2000, 1500];
    } else if (test.id === "irFingerprint") {
      lo = 1500;
      hi = 200;
      ticks = [1500, 1000, 500, 200];
    } else {
      lo = 0;
      hi = Math.max(10, Math.ceil((Math.max(...peaks) * 1.1) / 10) * 10);
      ticks = [0, hi / 2, hi];
    }
    const xFor = (value) => {
      const x = left + ((value - lo) / (hi - lo)) * (W - left - right);
      return Math.max(left, Math.min(W - right, x));
    };
    const tickHtml = ticks.map((tick) => {
      const x = xFor(tick);
      const label = Number.isInteger(tick) ? String(tick) : tick.toFixed(1);
      return `<line x1="${x.toFixed(1)}" y1="${bottom}" x2="${x.toFixed(1)}" y2="${bottom + 3}" class="spectrum-tick"/><text x="${x.toFixed(1)}" y="${bottom + 14}" text-anchor="middle" class="spectrum-label">${label}</text>`;
    }).join("");
    const bars = peaks.map((peak) => {
      const x = xFor(peak);
      return `<rect x="${(x - 2).toFixed(1)}" y="${top}" width="4" height="${bottom - top}" rx="1" class="spectrum-bar"/>`;
    }).join("");
    return `
      <figure class="spectrum-chart ${isIR ? "ir" : "ms"}">
        <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeHtml(caption)}">
          <line x1="${left}" y1="${bottom}" x2="${W - right}" y2="${bottom}" class="spectrum-axis"/>
          ${tickHtml}
          ${bars}
        </svg>
        <figcaption>${escapeHtml(caption)}</figcaption>
      </figure>
    `;
  }

  function testLabel(group) {
    return group === "chemical" ? t("testGroupChemicalTitle") : t("testGroupInstrumentTitle");
  }

  function acceptedVariants(gas) {
    return Array.from(
      new Set(
        gas.accept
          .map((formula) => formatFormula(formula))
          .filter((formula) => normalizeFormula(formula) !== normalizeFormula(gas.formula))
      )
    );
  }

  function readStorage(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      // The game still works without persistence.
    }
  }

  function cacheDom() {
    dom.progressChip = $("progressChip");
    dom.samplePanel = document.querySelector(".sample-panel");
    dom.sampleTitle = $("sampleTitle");
    dom.testCount = $("testCount");
    dom.guessCount = $("guessCount");
    dom.starCount = $("starCount");
    dom.sampleLinks = $("sampleLinks");
    dom.modeButtons = Array.from(document.querySelectorAll("[data-mode]"));
    dom.modeSwitch = document.querySelector(".mode-switch");
    dom.modeIndicator = document.querySelector(".mode-indicator");
    dom.modeHint = $("modeHint");
    dom.runBestBadge = $("runBestBadge");
    dom.runBestStars = $("runBestStars");
    dom.btnNewSample = $("btnNewSample");
    dom.btnGiveUp = $("btnGiveUp");
    dom.log = $("log");
    dom.composer = $("composer");
    dom.btnChemical = $("btnChemical");
    dom.btnInstrument = $("btnInstrument");
    dom.guessForm = $("guessForm");
    dom.formulaInput = $("formulaInput");
    dom.formulaHelper = $("formulaHelper");
    dom.nextBar = $("nextBar");
    dom.btnNext = $("btnNext");
    dom.btnGallery = $("btnGallery");
    dom.btnHelp = $("btnHelp");
    dom.btnTheme = $("btnTheme");
    dom.btnLang = $("btnLang");
    dom.modalBackdrop = $("modalBackdrop");
    dom.modal = dom.modalBackdrop.querySelector(".modal");
    dom.modalEyebrow = $("modalEyebrow");
    dom.modalTitle = $("modalTitle");
    dom.modalClose = $("modalClose");
    dom.modalBody = $("modalBody");
    dom.modalFoot = $("modalFoot");
    dom.toast = $("toast");
  }

  function applyTheme() {
    document.documentElement.dataset.theme = state.theme;
    if (dom.btnTheme) {
      dom.btnTheme.textContent = state.theme === "light" ? "☾" : "☀";
      dom.btnTheme.setAttribute(
        "aria-label",
        t(state.theme === "light" ? "themeToDarkAria" : "themeToLightAria")
      );
      dom.btnTheme.title = dom.btnTheme.getAttribute("aria-label");
    }
  }

  function loadTheme() {
    let saved = null;
    try {
      saved = window.localStorage.getItem(STORAGE_KEYS.theme);
    } catch (error) {
      saved = null;
    }
    state.theme = saved === "light" ? "light" : "dark";
    applyTheme();
  }

  function toggleTheme() {
    state.theme = state.theme === "light" ? "dark" : "light";
    try {
      window.localStorage.setItem(STORAGE_KEYS.theme, state.theme);
    } catch (error) {
      // Ignore unavailable storage.
    }
    applyTheme();
  }

  function loadLanguage() {
    let saved = null;
    try {
      saved = window.localStorage.getItem(STORAGE_KEYS.lang);
    } catch (error) {
      saved = null;
    }
    state.lang = saved === "en" ? "en" : "zh";
  }

  function saveLanguage() {
    try {
      window.localStorage.setItem(STORAGE_KEYS.lang, state.lang);
    } catch (error) {
      // Language selection still works without persistence.
    }
  }

  function loadMode() {
    let saved = null;
    try {
      saved = window.localStorage.getItem(STORAGE_KEYS.mode);
    } catch (error) {
      saved = null;
    }
    if (saved && MODE_LEVELS[saved]) {
      state.mode = saved;
      return;
    }
    let fallback = "normal";
    const active = readStorage(STORAGE_KEYS.active, null);
    if (active && gasById.has(active.gasId) && GAS_LEVELS[active.gasId] === "extension") {
      fallback = "challenge";
    }
    state.mode = fallback;
    saveMode();
  }

  function saveMode() {
    try {
      window.localStorage.setItem(STORAGE_KEYS.mode, state.mode);
    } catch (error) {
      // Mode selection still works without persistence.
    }
  }

  function modeGases(mode = state.mode) {
    const levels = MODE_LEVELS[mode] || MODE_LEVELS.normal;
    return GASES.filter((gas) => levels.includes(GAS_LEVELS[gas.id]));
  }

  function modeTotal(mode = state.mode) {
    return modeGases(mode).length;
  }

  function modeName(mode = state.mode) {
    return t(MODE_NAMES[mode] || MODE_NAMES.normal);
  }

  function isModeMastered(mode = state.mode) {
    return modeGases(mode).every((gas) => getBestStars(gas.id) === 3);
  }

  function renderModeUi() {
    if (dom.modeButtons) {
      for (const button of dom.modeButtons) {
        const active = button.getAttribute("data-mode") === state.mode;
        button.setAttribute("aria-pressed", active ? "true" : "false");
      }
    }
    if (dom.modeHint) {
      dom.modeHint.textContent = t(MODE_HINTS[state.mode] || MODE_HINTS.normal, {
        count: modeTotal()
      });
    }
    updateModeIndicator();
  }

  function updateModeIndicator() {
    if (!dom.modeSwitch || !dom.modeIndicator) return;
    const active = dom.modeButtons
      ? dom.modeButtons.find((button) => button.getAttribute("data-mode") === state.mode)
      : null;
    if (!active) {
      dom.modeIndicator.style.width = "0px";
      return;
    }
    dom.modeIndicator.style.width = `${active.offsetWidth}px`;
    dom.modeIndicator.style.transform = `translateX(${active.offsetLeft}px)`;
  }

  function updateIndicators() {
    updateModeIndicator();
    updateGalleryFilterIndicator();
  }

  function switchMode(nextMode) {
    if (!MODE_LEVELS[nextMode] || nextMode === state.mode) return;
    if (state.active && state.active.status === "active" && state.active.events.length > 0) {
      if (!window.confirm(t("confirmModeSwitch"))) return;
    }
    state.mode = nextMode;
    saveMode();
    if (state.active) {
      const oldGasId = state.active.gasId;
      state.active = null;
      createSample(oldGasId);
    } else {
      createSample(null);
    }
    if (dom.formulaInput) dom.formulaInput.value = "";
    renderAll();
    toast(t("toastModeSwitched", { mode: modeName() }));
  }

  function applyStaticLanguage() {
    document.documentElement.lang = state.lang === "en" ? "en" : "zh-Hant";
    document.title = t("metaTitle");
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", t("metaDescription"));
    for (const el of document.querySelectorAll("[data-i18n]")) {
      el.textContent = t(el.getAttribute("data-i18n"));
    }
    for (const el of document.querySelectorAll("[data-i18n-aria]")) {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    }
    for (const el of document.querySelectorAll("[data-i18n-placeholder]")) {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    }
    if (dom.btnLang) {
      const targetLabel = state.lang === "en" ? "中文" : "EN";
      const ariaKey = state.lang === "en" ? "languageToZhAria" : "languageToEnAria";
      dom.btnLang.textContent = targetLabel;
      dom.btnLang.setAttribute("aria-label", t(ariaKey));
      dom.btnLang.title = t(ariaKey);
    }
    applyTheme();
  }

  function toggleLanguage() {
    state.lang = state.lang === "en" ? "zh" : "en";
    saveLanguage();
    applyStaticLanguage();
    if (modal.mode) closeModal();
    renderAll();
  }

  function loadProgress() {
    const raw = readStorage(STORAGE_KEYS.progress, null);
    const solved = [];
    const tried = [];
    if (raw && Array.isArray(raw.solved)) {
      for (const gasId of raw.solved) {
        if (gasById.has(gasId) && !solved.includes(gasId)) solved.push(gasId);
      }
    }
    if (raw && Array.isArray(raw.tried)) {
      for (const gasId of raw.tried) {
        if (gasById.has(gasId) && !tried.includes(gasId)) tried.push(gasId);
      }
    }
    for (const gasId of solved) {
      if (!tried.includes(gasId)) tried.push(gasId);
    }
    const rawStars = raw && raw.stars && typeof raw.stars === "object" ? raw.stars : {};
    const stars = {};
    for (const gasId of solved) {
      const value = rawStars[gasId];
      stars[gasId] = Number.isInteger(value) && value >= 1 && value <= 3 ? value : 1;
    }
    state.progress = { solved, tried, stars };
    writeStorage(STORAGE_KEYS.progress, state.progress);
  }

  function saveProgress() {
    writeStorage(STORAGE_KEYS.progress, {
      solved: state.progress.solved,
      tried: state.progress.tried,
      stars: state.progress.stars
    });
  }

  function saveActive() {
    if (state.active) writeStorage(STORAGE_KEYS.active, state.active);
  }

  function getActiveGas() {
    return state.active ? gasById.get(state.active.gasId) : null;
  }

  function countGuesses() {
    if (!state.active) return 0;
    return state.active.events.filter((event) => event.type === "guess").length;
  }

  function getBestStars(gasId) {
    const value = state.progress.stars ? state.progress.stars[gasId] : 0;
    return Number.isInteger(value) ? value : 0;
  }

  function masteredCount() {
    return GASES.filter((gas) => getBestStars(gas.id) === 3).length;
  }

  function isAllMastered() {
    return masteredCount() === GASES.length;
  }

  function starString(count) {
    const stars = Math.max(0, Math.min(3, Number(count) || 0));
    return "★".repeat(stars) + "☆".repeat(3 - stars);
  }

  function currentRunStars() {
    if (!state.active || state.active.status !== "solved") return 0;
    return starsForTotal(usedTestPoints() + countGuesses());
  }

  function starsForTotal(total) {
    if (total <= THREE_STAR_LIMIT) return 3;
    if (total <= TWO_STAR_LIMIT) return 2;
    return 1;
  }

  function maxStarsThisRun() {
    if (!state.active) return 0;
    if (state.active.status === "solved") return currentRunStars();
    if (state.active.status !== "active") return 0;
    return starsForTotal(usedTestPoints() + countGuesses() + 1);
  }

  function recordAttempt(gasId) {
    if (!gasById.has(gasId)) return;
    if (!state.progress.tried.includes(gasId)) {
      state.progress.tried.push(gasId);
      saveProgress();
    }
  }

  function recordSolved(gas, earnedStars) {
    if (!state.progress.tried.includes(gas.id)) state.progress.tried.push(gas.id);
    if (!state.progress.solved.includes(gas.id)) state.progress.solved.push(gas.id);
    if (earnedStars > getBestStars(gas.id)) {
      state.progress.stars[gas.id] = earnedStars;
    }
    saveProgress();
  }

  function loadActive() {
    const raw = readStorage(STORAGE_KEYS.active, null);
    if (!raw || !gasById.has(raw.gasId) || !VALID_STATUSES.has(raw.status)) return false;

    const events = [];
    const seenTests = new Set();
    const rawEvents = Array.isArray(raw.events) ? raw.events : [];
    let testPoints = 0;
    let guessCount = 0;

    for (const event of rawEvents) {
      if (!event || typeof event !== "object") continue;
      if (event.type === "test" && testById.has(event.id) && !seenTests.has(event.id)) {
        const cost = testCost(testById.get(event.id));
        if (testPoints + cost <= TEST_LIMIT) {
          events.push({ type: "test", id: event.id });
          seenTests.add(event.id);
          testPoints += cost;
        }
      } else if (event.type === "guess" && typeof event.text === "string" && guessCount < GUESS_LIMIT) {
        guessCount += 1;
        const entry = {
          type: "guess",
          text: event.text,
          correct: Boolean(event.correct)
        };
        if (typeof event.left === "number" && Number.isFinite(event.left)) {
          entry.left = event.left;
        } else if (!entry.correct) {
          entry.left = GUESS_LIMIT - guessCount;
        }
        events.push(entry);
      }
    }

    let status = raw.status;
    if (status === "active" && guessCount >= GUESS_LIMIT) status = "failed";

    state.active = {
      gasId: raw.gasId,
      testIds: events.filter((event) => event.type === "test").map((event) => event.id),
      events,
      status
    };

    if (status === "solved") {
      recordSolved(gasById.get(raw.gasId), currentRunStars());
    } else if (status === "failed" || status === "gaveup") {
      recordAttempt(raw.gasId);
    }
    saveActive();
    return true;
  }

  function chooseNewGas(excludeId) {
    const available = modeGases();
    let pool = available.filter((gas) => getBestStars(gas.id) < 3);
    if (pool.length === 0) pool = available.slice();
    if (pool.length > 1 && excludeId) {
      const withoutCurrent = pool.filter((gas) => gas.id !== excludeId);
      if (withoutCurrent.length > 0) pool = withoutCurrent;
    }
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function createSample(excludeId) {
    const gas = chooseNewGas(excludeId);
    state.active = {
      gasId: gas.id,
      testIds: [],
      events: [],
      status: "active"
    };
    saveActive();
    if (dom.formulaInput) dom.formulaInput.value = "";
  }

  function scrollLogToBottom() {
    if (!dom.log) return;
    dom.log.scrollTop = dom.log.scrollHeight;
  }

  function buildIntroHtml() {
    if (!state.active || state.active.status !== "active") return "";
    const allMasteredNote = isModeMastered()
      ? `<p>${t("introAllMastered", { total: modeTotal(), mode: modeName() })}</p>`
      : "";
    return `
      <section class="intro-card">
        <span class="intro-tag">${t("introBrief")}</span>
        <p>${t("introLead")}</p>
        <p>${t("introLimits", { testLimit: TEST_LIMIT, guessLimit: GUESS_LIMIT, batch: MAX_TESTS_PER_BATCH })}</p>
        <p>${t("introStars", { threeStar: THREE_STAR_LIMIT, twoStar: TWO_STAR_LIMIT })}</p>
        ${allMasteredNote}
      </section>
    `;
  }

  function buildTestCardHtml(test, gas) {
    const groupLabel = t(test.group === "chemical" ? "testGroupChemical" : "testGroupInstrument");
    const groupClass = test.group === "chemical" ? "" : " instrument";
    const cardClass = test.group === "instrument" ? " instrument-card" : "";
    const result = getTestResult(gas, test);
    return `
      <article class="card test-card${cardClass}">
        <div class="card-head">
          <span class="chip${groupClass}">${t("testChip", { group: groupLabel, points: pointsText(testCost(test)) })}</span>
          <span class="card-title">${testName(test)}</span>
        </div>
        <p class="card-desc">${testDesc(test)}</p>
        <p class="test-result">${result}</p>
        ${buildSpectrumChartHtml(test, result)}
      </article>
    `;
  }

  function buildGuessCardHtml(event) {
    const text = escapeHtml(event.text);
    if (event.correct) {
      return `
        <div class="guess-card correct">
          <span class="guess-mark" aria-hidden="true">✓</span>
          <p class="guess-text">${t("guessCorrect", { formula: text })}</p>
        </div>
      `;
    }
    const ending = event.left > 0
      ? t("guessRemaining", { left: event.left })
      : t("guessFinal");
    return `
      <div class="guess-card wrong">
        <span class="guess-mark" aria-hidden="true">✕</span>
        <p class="guess-text">${t("guessWrong", { formula: text, ending })}</p>
      </div>
    `;
  }

  function buildResultCardHtml(gas) {
    const status = state.active.status;
    const solved = status === "solved";
    const statusClass = solved ? "" : " " + status;
    const kicker = solved
      ? t("resultSolved")
      : status === "failed"
        ? t("resultFailed")
        : t("resultGaveUp");
    const variants = acceptedVariants(gas);
    const variantTag = variants.length
      ? `<span class="result-tag">${t("resultVariants", { variants: variants.join(state.lang === "en" ? ", " : "、") })}</span>`
      : "";
    const earnedStars = currentRunStars();
    const best = getBestStars(gas.id);
    const meta = [
      t("resultMetaUsed", { used: usedTestPoints(), limit: TEST_LIMIT }),
      t("resultMetaGuesses", { count: countGuesses(), limit: GUESS_LIMIT }),
      t("resultMetaSolved", { solved: state.progress.solved.length, total: GASES.length })
    ];
    if (!solved) meta.push(t("resultMetaFailed"));
    if (solved) meta.push(t("resultMetaCollected"));
    return `
      <article class="result-card${statusClass}">
        <div class="result-kicker">${kicker}</div>
        <div class="result-main">
          <span class="result-formula">${formatFormula(gas.formula)}</span>
          <h3 class="result-name">${gasName(gas)}</h3>
        </div>
        <div class="result-stars" aria-label="${t("resultStarsAria", { earned: earnedStars, best })}">
          <span class="result-stars-glyphs" aria-hidden="true">${starString(earnedStars)}</span>
          <span class="result-stars-copy">${t("resultStarsCopy", { earned: earnedStars, best })}</span>
        </div>
        <div class="result-tags">
          <span class="result-tag">${kindLabel(gas.kind)}</span>
          <span class="result-tag">${t("resultMolarMass", { mw: gas.mw.toFixed(2) })}</span>
          ${variantTag}
        </div>
        <p class="result-info">${gasInfo(gas)}</p>
        <div class="result-meta">${meta.join(" · ")}</div>
        <button type="button" class="ghost-btn result-practice-btn" data-result-practice="${gas.id}" aria-label="${t("galleryPracticeAria", { formula: formatFormula(gas.formula), name: gasName(gas) })}">${t("resultPracticeButton")}</button>
      </article>
    `;
  }

  function renderLog() {
    const gas = getActiveGas();
    let html = buildIntroHtml();
    for (const event of state.active.events) {
      if (event.type === "test") {
        const test = testById.get(event.id);
        if (test) html += buildTestCardHtml(test, gas);
      } else if (event.type === "guess") {
        html += buildGuessCardHtml(event);
      }
    }
    if (state.active.status !== "active") {
      html += buildResultCardHtml(gas);
    }
    dom.log.innerHTML = html;
  }

  function renderSamplePanel() {
    const gas = getActiveGas();
    const status = state.active.status;
    const isActive = status === "active";
    dom.samplePanel.classList.toggle("ended", !isActive);
    dom.sampleTitle.textContent = isActive
      ? t("sampleUnknown")
      : `${formatFormula(gas.formula)} · ${gasName(gas)}`;
    dom.progressChip.textContent = t("sample.progress", { solved: state.progress.solved.length, total: GASES.length });
    dom.progressChip.setAttribute(
      "aria-label",
      t("progressAria", { solved: state.progress.solved.length, total: GASES.length })
    );
    dom.testCount.textContent = `${usedTestPoints()}/${TEST_LIMIT}`;
    dom.guessCount.textContent = `${countGuesses()}/${GUESS_LIMIT}`;
    const runBest = maxStarsThisRun();
    dom.runBestStars.textContent = starString(runBest);
    dom.runBestStars.setAttribute("aria-label", t("runBestAria", { stars: runBest }));
    if (dom.runBestBadge) dom.runBestBadge.dataset.stars = String(runBest);
    dom.starCount.textContent = `${masteredCount()}/${GASES.length}`;
    dom.sampleLinks.hidden = !isActive;
  }

  function renderControls() {
    const status = state.active.status;
    const isActive = status === "active";
    const pointsLeft = testPointsLeft();

    dom.composer.hidden = !isActive;
    dom.nextBar.hidden = isActive;
    dom.btnChemical.disabled = !isActive || pointsLeft <= 0;
    dom.btnInstrument.disabled = !isActive || pointsLeft <= 0;
    dom.btnChemical.title = pointsLeft <= 0 ? t("noTestPointsTitle") : "";
    dom.btnInstrument.title = pointsLeft <= 0 ? t("noTestPointsTitle") : "";
    dom.formulaHelper.textContent = pointsLeft > 0
      ? t("formulaHelper")
      : t("formulaHelperEmpty");
    if (isActive && dom.formulaInput === document.activeElement) {
      dom.formulaInput.focus();
    }
  }

  function renderAll() {
    const gas = getActiveGas();
    if (!gas) return;
    renderModeUi();
    renderSamplePanel();
    renderLog();
    renderControls();
    scrollLogToBottom();
  }

  function toast(message, duration = 2200) {
    if (!dom.toast) return;
    window.clearTimeout(toastTimer);
    dom.toast.textContent = message;
    dom.toast.hidden = false;
    dom.toast.classList.remove("show");
    void dom.toast.offsetWidth;
    dom.toast.classList.add("show");
    toastTimer = window.setTimeout(() => {
      dom.toast.classList.remove("show");
      dom.toast.hidden = true;
    }, duration);
  }

  function openModal(mode) {
    modal.mode = mode;
    modal.lastFocus = document.activeElement;
    dom.modalBackdrop.hidden = false;
    dom.modalBody.scrollTop = 0;
    document.body.classList.add("modal-open");
    const target = dom.modalClose;
    if (target) window.setTimeout(() => target.focus(), 0);
  }

  function closeModal() {
    if (!modal.mode) return;
    dom.modalBackdrop.hidden = true;
    document.body.classList.remove("modal-open");
    modal.mode = null;
    modal.group = null;
    modal.max = 0;
    modal.selected.clear();
    modal.query = "";
    modal.galleryFilter = "attempted";
    modal.galleryQuery = "";
    modal.galleryReturn = null;
    modal.practiceGasId = null;
    modal.practiceResults = new Map();
    modal.practiceQuery = "";
    modal.practiceOrigin = "gallery";
    dom.modalBody.innerHTML = "";
    dom.modalFoot.innerHTML = "";
    const previous = modal.lastFocus;
    modal.lastFocus = null;
    if (previous && typeof previous.focus === "function" && previous.isConnected) {
      window.setTimeout(() => previous.focus(), 0);
    }
  }

  function currentTestGroup() {
    return TESTS.filter((test) => test.group === modal.group);
  }

  function filteredTestGroup() {
    const query = modal.query;
    return currentTestGroup().filter((test) => testMatchesQuery(test, query));
  }

  function renderTestList() {
    if (modal.mode !== "tests") return;
    const list = document.getElementById("testList");
    if (!list) return;
    const tests = filteredTestGroup();
    if (tests.length === 0) {
      list.innerHTML = `<p class="empty-tests">${t("testsEmpty")}</p>`;
      return;
    }
    list.innerHTML = tests.map((test) => {
      const used = state.active.testIds.includes(test.id);
      const selected = modal.selected.has(test.id);
      const badge = used
        ? `<span class="used-badge">${t("testUsedBadge")}</span>`
        : `<span class="cost-badge">${pointsText(testCost(test))}</span>`;
      const pressed = selected ? "true" : "false";
      return `
        <button type="button" class="test-option" data-test-id="${test.id}" aria-pressed="${pressed}" ${used ? "disabled" : ""}>
          <span class="test-tick" aria-hidden="true">${selected ? "✓" : ""}</span>
          <span class="test-option-copy">
            <span class="test-option-name">${testName(test)}</span>
            <span class="test-option-desc">${testDesc(test)}</span>
          </span>
          ${badge}
        </button>
      `;
    }).join("");
  }

  function updateTestFoot() {
    const info = document.getElementById("selectionInfo");
    const runButton = document.querySelector("[data-action='run-tests']");
    if (info) {
      info.textContent = t("selectionInfo", {
        selected: modal.selected.size,
        max: modal.max,
        points: pointsText(selectedTestPoints())
      });
    }
    if (runButton) runButton.disabled = modal.selected.size === 0 || selectedTestPoints() > testPointsLeft();
  }

  function openTestModal(group) {
    if (!state.active || state.active.status !== "active") return;
    const pointsLeft = testPointsLeft();
    if (pointsLeft <= 0) {
      toast(t("toastNoPoints"));
      return;
    }
    modal.group = group;
    modal.max = Math.min(MAX_TESTS_PER_BATCH, pointsLeft);
    modal.selected = new Set();
    modal.query = "";
    dom.modalEyebrow.textContent = "TESTS";
    dom.modalTitle.textContent = testLabel(group);
    dom.modalBody.innerHTML = `
      <p class="card-desc">${t("testsDesc", { max: modal.max, left: pointsLeft })}</p>
      <div class="search-wrap">
        <label class="sr-only" for="testSearch">${t("testSearchLabel")}</label>
        <input id="testSearch" class="search-input" type="search" placeholder="${t("testSearchPlaceholder")}" autocomplete="off" spellcheck="false">
      </div>
      <div class="test-list" id="testList"></div>
    `;
    dom.modalFoot.innerHTML = `
      <span class="modal-foot-info" id="selectionInfo">${t("selectionInfo", { selected: 0, max: modal.max, points: pointsText(0) })}</span>
      <button type="button" class="primary-btn" data-action="run-tests" disabled>${t("runTests")}</button>
    `;
    modal.mode = "tests";
    renderTestList();
    updateTestFoot();
    openModal("tests");
  }

  function openHelpModal() {
    dom.modalEyebrow.textContent = t("helpEyebrow");
    dom.modalTitle.textContent = t("helpTitle");
    dom.modalBody.innerHTML = t("helpHtml", {
      testLimit: TEST_LIMIT,
      guessLimit: GUESS_LIMIT,
      batch: MAX_TESTS_PER_BATCH,
      threeStar: THREE_STAR_LIMIT,
      twoStar: TWO_STAR_LIMIT,
      total: GASES.length,
      coreCount: modeTotal("easy"),
      normalCount: modeTotal("normal"),
      challengeCount: modeTotal("challenge")
    });
    dom.modalFoot.innerHTML = `
      <button type="button" class="ghost-btn" data-action="reset-progress">${t("helpReset")}</button>
      <button type="button" class="primary-btn" data-action="close">${t("helpClose")}</button>
    `;
    openModal("help");
  }

  function galleryGroupKinds() {
    return KIND_ORDER.filter((kind) => GASES.some((gas) => gas.kind === kind));
  }

  function gasMatchesQuery(gas, query) {
    if (!query) return true;
    const q = String(query).toLowerCase();
    const fields = [
      gas.formula,
      formatFormula(gas.formula),
      gas.name,
      gasName(gas),
      kindLabel(gas.kind),
      kindLabel(gas.kind, true),
      ...acceptedVariants(gas)
    ];
    return fields.some((value) => String(value).toLowerCase().includes(q));
  }

  function galleryMatchesFilter(gas, solvedSet, triedSet) {
    if (modal.galleryFilter === "solved") return solvedSet.has(gas.id);
    if (modal.galleryFilter === "all") return true;
    return triedSet.has(gas.id);
  }

  function galleryGroupData() {
    const solvedSet = new Set(state.progress.solved);
    const triedSet = new Set(state.progress.tried);
    const query = modal.galleryQuery;
    const groups = [];
    for (const kind of galleryGroupKinds()) {
      const all = GASES.filter((gas) => gas.kind === kind);
      const gases = all
        .filter((gas) => galleryMatchesFilter(gas, solvedSet, triedSet) && gasMatchesQuery(gas, query))
        .sort((a, b) => {
          const rank = (gas) => solvedSet.has(gas.id) ? 2 : triedSet.has(gas.id) ? 1 : 0;
          const rankDiff = rank(b) - rank(a);
          if (rankDiff !== 0) return rankDiff;
          if (rank(a) === 2) return getBestStars(b.id) - getBestStars(a.id);
          return 0;
        });
      if (gases.length === 0) continue;
      groups.push({
        kind,
        gases,
        definedCount: all.length,
        solvedCount: all.filter((gas) => solvedSet.has(gas.id)).length
      });
    }
    return groups;
  }

  function buildGalleryHeaderHtml() {
    const solvedSet = new Set(state.progress.solved);
    const triedSet = new Set(state.progress.tried);
    const total = GASES.length;
    const mastered = masteredCount();
    const allMastered = mastered === total;
    const summary = t("gallerySummary", {
      tried: triedSet.size,
      solved: solvedSet.size,
      mastered,
      total,
      suffix: allMastered ? t("galleryAllMasteredSuffix") : ""
    });
    return `<p class="gallery-summary">${summary}</p>
      <p class="gallery-note">${t("galleryNote")}</p>`;
  }

  function buildGalleryFiltersHtml() {
    const filters = [
      ["solved", "galleryFilterSolved"],
      ["attempted", "galleryFilterAttempted"],
      ["all", "galleryFilterAll"]
    ];
    return `<span class="gallery-filter-indicator" aria-hidden="true"></span>${filters.map(([value, key]) => `<button type="button" class="gallery-filter-btn" data-gallery-filter="${value}" aria-pressed="${modal.galleryFilter === value ? "true" : "false"}">${t(key)}</button>`).join("")}`;
  }

  function buildGalleryJumpHtml(groups) {
    return groups.map((group) => {
      const label = kindLabel(group.kind, true);
      return `<button type="button" class="gallery-jump-btn" data-gallery-jump="${group.kind}" aria-label="${escapeHtml(t("galleryJumpTo", { group: label }))}">${escapeHtml(label)}</button>`;
    }).join("");
  }

  function buildGalleryToolbarHtml(groups) {
    return `
      <div class="gallery-toolbar">
        <div class="search-wrap">
          <label class="sr-only" for="gallerySearch">${t("gallerySearchLabel")}</label>
          <input id="gallerySearch" class="search-input" type="search" placeholder="${t("gallerySearchPlaceholder")}" value="${escapeHtml(modal.galleryQuery)}" autocomplete="off" spellcheck="false">
        </div>
        <div class="gallery-controls">
          <div class="gallery-filters" role="group" aria-label="${t("galleryFilterAria")}">
            ${buildGalleryFiltersHtml()}
          </div>
          <nav class="gallery-jumps" id="galleryJumps" aria-label="${t("galleryJumpAria")}">
            ${buildGalleryJumpHtml(groups)}
          </nav>
        </div>
      </div>
    `;
  }

  function buildGalleryEntryHtml(gas, solvedSet, triedSet) {
    const variants = acceptedVariants(gas);
    const variantText = variants.length
      ? t("galleryVariants", { variants: variants.join(state.lang === "en" ? ", " : "、") })
      : "";
    const meta = t("galleryMeta", {
      kind: kindLabel(gas.kind),
      mw: gas.mw.toFixed(2),
      variants: variantText
    });
    if (solvedSet.has(gas.id)) {
      const stars = getBestStars(gas.id);
      const masteredClass = stars === 3 ? " mastered" : "";
      return `
        <div class="gallery-entry">
          <button type="button" class="gallery-card solved${masteredClass}" data-gallery-id="${gas.id}" aria-expanded="false" aria-controls="gallery-detail-${gas.id}" aria-label="${t("gallerySolvedAria", { formula: formatFormula(gas.formula), name: gasName(gas), stars })}">
            <span class="gallery-formula">${formatFormula(gas.formula)}</span>
            <span class="gallery-name">${gasName(gas)}</span>
            <span class="gallery-stars" aria-hidden="true">${starString(stars)}</span>
          </button>
          <div class="gallery-detail" id="gallery-detail-${gas.id}" hidden>
            <p class="gallery-info">${gasInfo(gas)}</p>
            <p class="gallery-meta">${meta}</p>
            <button type="button" class="ghost-btn gallery-practice-btn" data-practice-gas="${gas.id}" aria-label="${t("galleryPracticeAria", { formula: formatFormula(gas.formula), name: gasName(gas) })}">${t("galleryPracticeButton")}</button>
          </div>
        </div>
      `;
    }
    if (triedSet.has(gas.id)) {
      return `
        <div class="gallery-entry">
          <button type="button" class="gallery-card attempted" data-gallery-id="${gas.id}" aria-expanded="false" aria-controls="gallery-detail-${gas.id}" aria-label="${t("galleryAttemptedAria", { formula: formatFormula(gas.formula), name: gasName(gas) })}">
            <span class="gallery-formula">${formatFormula(gas.formula)}</span>
            <span class="gallery-name">${gasName(gas)}</span>
            <span class="gallery-status">${t("galleryAttemptedStatus")}</span>
            <span class="gallery-stars" aria-hidden="true">${starString(0)}</span>
          </button>
          <div class="gallery-detail" id="gallery-detail-${gas.id}" hidden>
            <p class="gallery-info">${gasInfo(gas)}</p>
            <p class="gallery-meta">${meta}</p>
            <button type="button" class="ghost-btn gallery-practice-btn" data-practice-gas="${gas.id}" aria-label="${t("galleryPracticeAria", { formula: formatFormula(gas.formula), name: gasName(gas) })}">${t("galleryPracticeButton")}</button>
          </div>
        </div>
      `;
    }
    return `
      <div class="gallery-entry">
        <div class="gallery-card locked" aria-label="${t("galleryLockedAria")}">
          <span class="gallery-lock" aria-hidden="true">?</span>
          <span class="gallery-name">${t("galleryLockedName")}</span>
        </div>
      </div>
    `;
  }

  function buildGalleryResultsHtml(groups) {
    if (groups.length === 0) {
      const emptyKey = !modal.galleryQuery && modal.galleryFilter === "attempted" && state.progress.tried.length === 0
        ? "galleryEmpty"
        : "galleryNoMatch";
      return `<p class="gallery-empty">${t(emptyKey)}</p>`;
    }
    const solvedSet = new Set(state.progress.solved);
    const triedSet = new Set(state.progress.tried);
    return groups.map((group) => `
      <section class="gallery-section" data-gallery-group="${group.kind}">
        <h3 class="gallery-heading">${kindLabel(group.kind, true)}<span>${group.solvedCount}／${group.definedCount}</span></h3>
        <div class="gallery-grid">
          ${group.gases.map((gas) => buildGalleryEntryHtml(gas, solvedSet, triedSet)).join("")}
        </div>
      </section>
    `).join("");
  }

  function buildGalleryHtml() {
    const groups = galleryGroupData();
    return `${buildGalleryHeaderHtml()}
      ${buildGalleryToolbarHtml(groups)}
      <div id="galleryResults">${buildGalleryResultsHtml(groups)}</div>`;
  }

  function refreshGallery() {
    const groups = galleryGroupData();
    const results = document.getElementById("galleryResults");
    if (results) results.innerHTML = buildGalleryResultsHtml(groups);
    const jumps = document.getElementById("galleryJumps");
    if (jumps) jumps.innerHTML = buildGalleryJumpHtml(groups);
    for (const button of dom.modalBody.querySelectorAll("[data-gallery-filter]")) {
      button.setAttribute("aria-pressed", button.getAttribute("data-gallery-filter") === modal.galleryFilter ? "true" : "false");
    }
    updateGalleryFilterIndicator();
  }

  function updateGalleryFilterIndicator() {
    if (!dom.modalBody) return;
    const container = dom.modalBody.querySelector(".gallery-filters");
    const indicator = container ? container.querySelector(".gallery-filter-indicator") : null;
    if (!container || !indicator) return;
    const active = container.querySelector('[data-gallery-filter][aria-pressed="true"]');
    if (!active) {
      indicator.style.width = "0px";
      return;
    }
    indicator.style.width = `${active.offsetWidth}px`;
    indicator.style.transform = `translateX(${active.offsetLeft}px)`;
  }

  function jumpToGalleryGroup(kind) {
    const target = Array.from(dom.modalBody.querySelectorAll("[data-gallery-group]"))
      .find((section) => section.getAttribute("data-gallery-group") === kind);
    if (target && typeof target.scrollIntoView === "function") {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function openGallery() {
    if (!state.active) return;
    const restore = modal.galleryReturn;
    modal.galleryReturn = null;
    modal.group = null;
    modal.max = 0;
    modal.selected = new Set();
    modal.query = "";
    modal.galleryFilter = restore && ["solved", "attempted", "all"].includes(restore.filter)
      ? restore.filter
      : "attempted";
    modal.galleryQuery = restore && typeof restore.query === "string" ? restore.query : "";
    modal.practiceGasId = null;
    modal.practiceResults = new Map();
    modal.practiceQuery = "";
    modal.practiceOrigin = "gallery";
    dom.modalEyebrow.textContent = t("galleryEyebrow");
    dom.modalTitle.textContent = t("galleryTitle");
    dom.modalBody.innerHTML = buildGalleryHtml();
    dom.modalFoot.innerHTML = `
      <span class="modal-foot-info">${t("galleryFootStars", { mastered: masteredCount(), total: GASES.length })}</span>
      <button type="button" class="primary-btn" data-action="close">${t("closeButton")}</button>
    `;
    modal.mode = "gallery";
    openModal("gallery");
    if (typeof window.requestAnimationFrame === "function") {
      window.requestAnimationFrame(updateGalleryFilterIndicator);
    }
  }

  function toggleGalleryEntry(card) {
    const entry = card.closest ? card.closest(".gallery-entry") : null;
    if (!entry) return;
    const detail = entry.querySelector(".gallery-detail");
    if (!detail) return;
    const wasOpen = card.getAttribute("aria-expanded") === "true";
    card.setAttribute("aria-expanded", wasOpen ? "false" : "true");
    detail.hidden = wasOpen;
    entry.classList.toggle("expanded", !wasOpen);
  }

  function buildPracticeGroupsHtml() {
    const sections = [
      { group: "chemical", label: t("practiceSectionChemical") },
      { group: "instrument", label: t("practiceSectionInstrument") }
    ];
    const html = sections.map((section) => {
      const tests = TESTS.filter((test) => test.group === section.group && testMatchesQuery(test, modal.practiceQuery));
      if (tests.length === 0) return "";
      const rows = tests.map((test) => {
        const result = modal.practiceResults.get(test.id);
        const tested = typeof result === "string";
        return `
          <div class="practice-test">
            <div class="practice-test-head">
              <div class="practice-test-copy">
                <span class="test-option-name">${testName(test)}</span>
                <span class="test-option-desc">${testDesc(test)}</span>
              </div>
              <button type="button" class="ghost-btn practice-run-btn" data-practice-test="${test.id}" aria-label="${tested ? t("practiceTestedAria", { name: testName(test) }) : t("practiceRunAria", { name: testName(test) })}" ${tested ? "disabled" : ""}>${tested ? t("practiceTested") : t("practiceRun")}</button>
            </div>
            <p class="practice-result${tested ? "" : " pending"}" data-practice-result="${test.id}">${tested ? escapeHtml(result) : t("practicePending")}</p>
            <div class="practice-chart-slot" data-practice-chart="${test.id}">${tested ? buildSpectrumChartHtml(test, result) : ""}</div>
          </div>
        `;
      }).join("");
      return `
        <section class="practice-section">
          <h3 class="practice-heading">${section.label}<span>${t("practiceSectionCount", { count: tests.length })}</span></h3>
          ${rows}
        </section>
      `;
    }).join("");
    return html || `<p class="empty-tests">${t("testsEmpty")}</p>`;
  }

  function renderPracticeResults() {
    const container = document.getElementById("practiceResults");
    if (!container) return;
    container.innerHTML = buildPracticeGroupsHtml();
  }

  function openPractice(gasId, origin = "gallery") {
    const gas = gasById.get(gasId);
    if (!gas) return;
    modal.galleryReturn = origin === "gallery"
      ? { filter: modal.galleryFilter, query: modal.galleryQuery }
      : null;
    modal.group = null;
    modal.max = 0;
    modal.selected = new Set();
    modal.query = "";
    modal.galleryFilter = "attempted";
    modal.galleryQuery = "";
    modal.practiceGasId = gas.id;
    modal.practiceResults = new Map();
    modal.practiceQuery = "";
    modal.practiceOrigin = origin === "result" ? "result" : "gallery";
    dom.modalEyebrow.textContent = t("practiceEyebrow");
    dom.modalTitle.textContent = t("practiceTitle");
    dom.modalBody.innerHTML = `
      <p class="practice-intro">${t("practiceIntro", { formula: formatFormula(gas.formula), name: gasName(gas) })}</p>
      <div class="search-wrap">
        <label class="sr-only" for="practiceSearch">${t("testSearchLabel")}</label>
        <input id="practiceSearch" class="search-input" type="search" placeholder="${t("testSearchPlaceholder")}" autocomplete="off" spellcheck="false">
      </div>
      <div id="practiceResults">${buildPracticeGroupsHtml()}</div>
    `;
    const backAction = modal.practiceOrigin === "gallery" ? "open-gallery" : "close";
    const backLabel = modal.practiceOrigin === "gallery" ? t("practiceBack") : t("practiceBackResult");
    dom.modalFoot.innerHTML = `
      <span class="modal-foot-info">${t("practiceFoot")}</span>
      <button type="button" class="ghost-btn" data-action="${backAction}">${backLabel}</button>
    `;
    modal.mode = "practice";
    openModal("practice");
  }

  function runPracticeTest(testId) {
    if (modal.mode !== "practice" || !testById.has(testId)) return;
    const gas = gasById.get(modal.practiceGasId);
    if (!gas) return;
    const test = testById.get(testId);
    const resultText = getTestResult(gas, test);
    modal.practiceResults.set(testId, resultText);
    const button = dom.modalBody.querySelector(`[data-practice-test="${testId}"]`);
    if (!button) return;
    const row = button.closest(".practice-test");
    const result = row ? row.querySelector(".practice-result") : null;
    if (result) {
      result.textContent = resultText;
      result.classList.remove("pending");
    }
    const chart = row ? row.querySelector("[data-practice-chart]") : null;
    if (chart) chart.innerHTML = buildSpectrumChartHtml(test, resultText);
    button.textContent = t("practiceTested");
    button.disabled = true;
    button.setAttribute("aria-label", t("practiceTestedAria", { name: testName(test) }));
  }

  function toggleTestSelection(testId) {
    if (modal.mode !== "tests" || !testById.has(testId)) return;
    if (state.active.testIds.includes(testId)) return;
    const option = dom.modalBody.querySelector(`[data-test-id="${testId}"]`);
    if (!option || option.disabled) return;

    if (modal.selected.has(testId)) {
      modal.selected.delete(testId);
    } else {
      if (modal.selected.size >= modal.max) {
        toast(t("toastMaxSelection", { max: modal.max }));
        return;
      }
      const cost = testCost(testById.get(testId));
      if (selectedTestPoints() + cost > testPointsLeft()) {
        toast(t("toastNotEnoughPoints", { left: testPointsLeft() }));
        return;
      }
      modal.selected.add(testId);
    }

    const pressed = modal.selected.has(testId);
    option.setAttribute("aria-pressed", pressed ? "true" : "false");
    const tick = option.querySelector(".test-tick");
    if (tick) tick.textContent = pressed ? "✓" : "";
    updateTestFoot();
  }

  function runTests(ids) {
    if (!state.active || state.active.status !== "active") return;
    const pointsLeft = testPointsLeft();
    const unique = [];
    for (const id of ids) {
      if (unique.includes(id) || state.active.testIds.includes(id) || !testById.has(id)) continue;
      unique.push(id);
    }
    const chosen = [];
    let points = 0;
    for (const id of unique) {
      if (chosen.length >= MAX_TESTS_PER_BATCH) break;
      const cost = testCost(testById.get(id));
      if (points + cost > pointsLeft) continue;
      chosen.push(id);
      points += cost;
    }
    if (chosen.length === 0) {
      toast(t("toastNoTests"));
      return;
    }

    for (const id of chosen) {
      state.active.testIds.push(id);
      state.active.events.push({ type: "test", id });
    }
    saveActive();
    renderAll();
    const remaining = testPointsLeft();
    toast(remaining > 0
      ? t("toastTestsDone", { count: chosen.length, points: pointsText(points) })
      : t("toastTestsDoneEmpty"));
  }

  function startSelectedTests() {
    if (modal.mode !== "tests") return;
    const ids = Array.from(modal.selected);
    if (ids.length === 0) return;
    if (selectedTestPoints() > testPointsLeft()) {
      toast(t("toastNotEnoughPoints", { left: testPointsLeft() }));
      return;
    }
    closeModal();
    runTests(ids);
  }

  function handleGuessSubmit(event) {
    event.preventDefault();
    if (!state.active || state.active.status !== "active") return;
    const raw = dom.formulaInput.value.trim();
    if (!raw) {
      toast(t("toastEmptyFormula"));
      dom.formulaInput.focus();
      return;
    }
    const normalized = normalizeFormula(raw);
    if (!normalized || !isFormulaLike(normalized)) {
      toast(t("toastInvalidFormula"), 2600);
      dom.formulaInput.focus();
      return;
    }

    const gas = getActiveGas();
    const correct = normalizeFormula(gas.formula) === normalized ||
      gas.accept.some((formula) => normalizeFormula(formula) === normalized);
    dom.formulaInput.value = "";

    if (correct) {
      state.active.events.push({ type: "guess", text: raw, correct: true });
      state.active.status = "solved";
      const earnedStars = currentRunStars();
      recordSolved(gas, earnedStars);
      saveActive();
      dom.formulaInput.blur();
      renderAll();
      if (isAllMastered()) {
        toast(t("toastAllMastered", { total: GASES.length }));
      } else if (isModeMastered()) {
        toast(t("toastModeMastered", { total: modeTotal(), mode: modeName() }));
      } else {
        toast(t("toastCorrect", { stars: earnedStars }));
      }
      return;
    }

    const guessesSoFar = countGuesses();
    const left = GUESS_LIMIT - (guessesSoFar + 1);
    state.active.events.push({
      type: "guess",
      text: raw,
      correct: false,
      left
    });
    if (left <= 0) {
      state.active.status = "failed";
      recordAttempt(state.active.gasId);
    }
    saveActive();
    renderAll();
    if (left <= 0) {
      dom.formulaInput.blur();
      toast(t("toastFailed"));
    } else {
      toast(t("toastWrong", { left }));
      window.setTimeout(() => dom.formulaInput.focus(), 0);
    }
  }

  function handleGiveUp() {
    if (!state.active || state.active.status !== "active") return;
    if (!window.confirm(t("confirmGiveUp"))) return;
    state.active.status = "gaveup";
    recordAttempt(state.active.gasId);
    saveActive();
    dom.formulaInput.blur();
    renderAll();
    toast(t("toastGaveUp"));
  }

  function startNewSample(confirmIfUsed) {
    if (!state.active) {
      createSample(null);
      renderAll();
      return;
    }
    const inProgress = state.active.status === "active" && state.active.events.length > 0;
    if (confirmIfUsed && inProgress) {
      if (!window.confirm(t("confirmNewSample"))) return;
    }
    const oldGasId = state.active.gasId;
    state.active = null;
    createSample(oldGasId);
    dom.formulaInput.value = "";
    renderAll();
    if (isModeMastered()) {
      toast(t("toastReviewMode", { total: modeTotal(), mode: modeName() }));
    }
  }

  function handleNext() {
    startNewSample(false);
  }

  function handleResetProgress() {
    if (!window.confirm(t("confirmReset"))) return;
    state.progress = { solved: [], tried: [], stars: {} };
    saveProgress();
    const oldGasId = state.active ? state.active.gasId : null;
    state.active = null;
    closeModal();
    createSample(oldGasId);
    dom.formulaInput.value = "";
    renderAll();
    toast(t("toastReset"));
  }

  function handleLogClick(event) {
    const button = event.target.closest ? event.target.closest("[data-result-practice]") : null;
    if (!button) return;
    openPractice(button.getAttribute("data-result-practice"), "result");
  }

  function handleModalBodyClick(event) {
    if (modal.mode === "tests") {
      const option = event.target.closest ? event.target.closest(".test-option") : null;
      if (!option) return;
      const testId = option.getAttribute("data-test-id");
      if (testId) toggleTestSelection(testId);
      return;
    }
    if (modal.mode === "practice") {
      const button = event.target.closest ? event.target.closest("[data-practice-test]") : null;
      if (!button) return;
      const testId = button.getAttribute("data-practice-test");
      if (testId) runPracticeTest(testId);
      return;
    }
    if (modal.mode === "gallery") {
      const filterButton = event.target.closest ? event.target.closest("[data-gallery-filter]") : null;
      if (filterButton) {
        modal.galleryFilter = filterButton.getAttribute("data-gallery-filter");
        refreshGallery();
        return;
      }
      const jumpButton = event.target.closest ? event.target.closest("[data-gallery-jump]") : null;
      if (jumpButton) {
        jumpToGalleryGroup(jumpButton.getAttribute("data-gallery-jump"));
        return;
      }
      const practiceButton = event.target.closest ? event.target.closest("[data-practice-gas]") : null;
      if (practiceButton) {
        openPractice(practiceButton.getAttribute("data-practice-gas"));
        return;
      }
      const card = event.target.closest ? event.target.closest(".gallery-card[data-gallery-id]") : null;
      if (card) toggleGalleryEntry(card);
    }
  }

  function handleModalBodyInput(event) {
    if (!event.target) return;
    if (modal.mode === "tests" && event.target.id === "testSearch") {
      modal.query = event.target.value.trim().toLowerCase();
      renderTestList();
    } else if (modal.mode === "gallery" && event.target.id === "gallerySearch") {
      modal.galleryQuery = event.target.value.trim();
      refreshGallery();
    } else if (modal.mode === "practice" && event.target.id === "practiceSearch") {
      modal.practiceQuery = event.target.value.trim().toLowerCase();
      renderPracticeResults();
    }
  }

  function handleModalFootClick(event) {
    const button = event.target.closest ? event.target.closest("[data-action]") : null;
    if (!button) return;
    const action = button.getAttribute("data-action");
    if (action === "run-tests") startSelectedTests();
    else if (action === "close") closeModal();
    else if (action === "open-gallery") openGallery();
    else if (action === "reset-progress") handleResetProgress();
  }

  function handleGlobalKeydown(event) {
    if (!modal.mode) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeModal();
      return;
    }
    if (event.key !== "Tab") return;
    const focusable = Array.from(dom.modal.querySelectorAll("button, input, a[href]"))
      .filter((el) => !el.disabled && el.tabIndex !== -1);
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function bindEvents() {
    dom.btnGallery.addEventListener("click", openGallery);
    dom.btnHelp.addEventListener("click", openHelpModal);
    dom.btnTheme.addEventListener("click", toggleTheme);
    if (dom.btnLang) dom.btnLang.addEventListener("click", toggleLanguage);
    if (dom.modeButtons) {
      for (const button of dom.modeButtons) {
        button.addEventListener("click", () => switchMode(button.getAttribute("data-mode")));
      }
    }
    dom.btnNewSample.addEventListener("click", () => startNewSample(true));
    dom.btnGiveUp.addEventListener("click", handleGiveUp);
    dom.btnChemical.addEventListener("click", () => openTestModal("chemical"));
    dom.btnInstrument.addEventListener("click", () => openTestModal("instrument"));
    dom.progressChip.addEventListener("click", openGallery);
    dom.guessForm.addEventListener("submit", handleGuessSubmit);
    dom.btnNext.addEventListener("click", handleNext);
    dom.modalClose.addEventListener("click", closeModal);
    dom.modalBackdrop.addEventListener("click", (event) => {
      if (event.target === dom.modalBackdrop) closeModal();
    });
    dom.modalBody.addEventListener("click", handleModalBodyClick);
    dom.modalBody.addEventListener("input", handleModalBodyInput);
    dom.modalFoot.addEventListener("click", handleModalFootClick);
    dom.log.addEventListener("click", handleLogClick);
    document.addEventListener("keydown", handleGlobalKeydown);
    window.addEventListener("resize", updateIndicators);
    window.addEventListener("load", updateIndicators);
  }

  function init() {
    cacheDom();
    loadLanguage();
    loadTheme();
    loadMode();
    applyStaticLanguage();
    loadProgress();
    if (!loadActive()) {
      state.active = null;
      createSample(null);
    }
    if (dom.formulaInput) dom.formulaInput.value = "";
    bindEvents();
    renderAll();
    if (typeof window.requestAnimationFrame === "function") {
      window.requestAnimationFrame(updateIndicators);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
