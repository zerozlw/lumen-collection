/* =====================================================================
   zooollery — app core: state, router, gallery corridor, lightbox
   Classic script (no modules) so the site also works from file://
   ===================================================================== */

const state = {
  lang: "zh",
  view: "corridor", // corridor | artist | favorites
  artistIdx: 0,
  artistId: null,
  lb: null, // { artistIdx, workIdx } when the lightbox is open
  account: null, // { email, name, joinedAt, lastLoginAt, logins } — local device account
  favs: [] // work ids, persisted in localStorage (scoped to the signed-in email)
};

const LS_LANG = "lumen-lang";
const LS_FAVS = "zooollery-favs"; // legacy anonymous favourites (migrated on first sign-in)
const LS_FAV_PREFIX = "zooollery-favs:";
const LS_ACCOUNT = "zooollery-account";
const LS_ACCOUNTS = "zooollery-accounts";
const LS_LAST_EMAIL = "zooollery-last-email";

/* Artists are kept in chronological order; chapter numbers are derived so
   adding a new artist only means adding one object to ARTISTS in data.js. */
ARTISTS.sort((a, b) => a.birthYear - b.birthYear);
ARTISTS.forEach((a, i) => { a.no = pad2(i + 1); });

/* The timeline span grows or shrinks with the artists' birth years. */
const TIMELINE = (() => {
  const yrs = ARTISTS.map((a) => a.birthYear);
  const min = Math.min.apply(null, yrs);
  const max = Math.max.apply(null, yrs);
  let from = Math.floor((min - 5) / 10) * 10;
  let to = Math.ceil((max + 5) / 10) * 10;
  if (to - from < 100) to = from + 100;
  return { from, to };
})();

/* Optional short labels for the timeline; falls back to the artist's name. */
const SHORT_NAMES = {
  michelangelo: { zh: "米开朗琪罗", en: "Michelangelo" },
  bernini: { zh: "贝尼尼", en: "Bernini" },
  turner: { zh: "透纳", en: "Turner" },
  monet: { zh: "莫奈", en: "Monet" },
  gagnon: { zh: "加尼翁", en: "Gagnon" },
  hockney: { zh: "霍克尼", en: "Hockney" },
  kaufmann: { zh: "考夫曼", en: "Kaufmann" }
};

const ARTIST_INDEX = {};
const WORK_INDEX = {};
ARTISTS.forEach((a, i) => {
  ARTIST_INDEX[a.id] = i;
  a.works.forEach((w) => {
    WORK_INDEX[w.id] = { artistIdx: i, artist: a, work: w };
  });
});

/* ---------------------------------------------------------------------
   Small helpers
   --------------------------------------------------------------------- */
function loc(v) {
  if (v == null) return "";
  if (typeof v === "string") return v;
  return v[state.lang] != null ? v[state.lang] : v.zh || v.en || "";
}
function other(v) {
  if (!v || typeof v === "string") return "";
  return state.lang === "zh" ? v.en || "" : v.zh || "";
}
function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
function t(key) {
  return loc(UI[key]);
}
function tf(key, vals) {
  return String(t(key)).replace(/\{(\w+)\}/g, (m, k) =>
    vals && vals[k] != null ? String(vals[k]) : m
  );
}
function pad2(n) {
  return n < 10 ? "0" + n : "" + n;
}
function hexToRgba(hex, a) {
  const h = String(hex || "#96603a").replace("#", "");
  const n = parseInt(h.length === 3 ? h.replace(/(.)/g, "$1$1") : h, 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return "rgba(" + r + "," + g + "," + b + "," + a + ")";
}
function tlPct(year) {
  return ((year - TIMELINE.from) / (TIMELINE.to - TIMELINE.from)) * 100;
}
function dashYears(s) {
  return String(s || "").replace(/\s*—\s*/g, "–");
}
function shortNameOf(a) {
  return SHORT_NAMES[a.id] ? loc(SHORT_NAMES[a.id]) : loc(a.name);
}
function spanYears() {
  const yrs = ARTISTS.map((a) => a.birthYear);
  return Math.max.apply(null, yrs) - Math.min.apply(null, yrs);
}
function prefersReduced() {
  return typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/* ---------------------------------------------------------------------
   Tiny shared UI fragments
   --------------------------------------------------------------------- */
function langBtn() {
  return (
    '<button class="lang-btn" data-lang-toggle aria-label="Language / 语言">' +
    '<span class="' + (state.lang === "zh" ? "on" : "") + '">中</span><i>/</i>' +
    '<span class="' + (state.lang === "en" ? "on" : "") + '">EN</span></button>'
  );
}
function brandBtn() {
  return (
    '<button class="brand" data-go="#/" aria-label="zooollery">' +
    '<span class="brand-en">zooollery</span></button>'
  );
}
function booksNavBtn(cls) {
  return '<button class="' + (cls || "link-btn") + '" data-go="#/books">' + esc(t("booksIndex")) + "</button>";
}
function heartSVG(cls) {
  return (
    '<svg class="fav-ico' + (cls ? " " + cls : "") + '" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false">' +
    '<path d="M12 20.4 4.8 13.4a4.9 4.9 0 0 1 0-7 5 5 0 0 1 7 0l.2.2.2-.2a5 5 0 0 1 7 0 4.9 4.9 0 0 1 0 7Z"/>' +
    "</svg>"
  );
}
function favNavBtn() {
  const n = state.favs.length;
  return (
    '<button class="fav-nav" data-go="#/favorites" aria-label="' + esc(tf("favNavAria", { n: n })) + '">' +
    heartSVG("fav-nav-ico") +
    '<span class="fav-nav-txt">' + esc(t("favNav")) + "</span>" +
    '<span class="fav-nav-count" data-fav-count>' + (n ? n : "") + "</span></button>"
  );
}
function userSVG(cls) {
  return (
    '<svg class="auth-btn-ico' + (cls ? " " + cls : "") + '" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false">' +
    '<circle cx="12" cy="8.2" r="3.5"/><path d="M5 20c.8-3.4 3.5-5.3 7-5.3s6.2 1.9 7 5.3"/></svg>'
  );
}
function accountBtn() {
  const a = state.account;
  if (!a) {
    return (
      '<button class="auth-btn" data-auth-open aria-label="' + esc(t("authLoginAria")) + '" title="' + esc(t("authLogin")) + '">' +
      userSVG() + '<span class="auth-btn-txt">' + esc(t("authLogin")) + "</span></button>"
    );
  }
  const nm = displayNameOf(a);
  return (
    '<button class="auth-btn on" data-account-open aria-label="' + esc(tf("authAccountAria", { email: a.email })) + '" title="' + esc(nm + " · " + a.email) + '">' +
    '<span class="auth-avatar">' + esc(initialsOf(nm)) + "</span>" +
    '<span class="auth-btn-txt">' + esc(nm) + "</span></button>"
  );
}

/* ---------------------------------------------------------------------
   Email sign-in — local-device profile; favourites are scoped per email.
   On a static site there is no server-side verification: the email and
   profile are kept in this browser only, never uploaded.
   --------------------------------------------------------------------- */
let pendingFavId = null;
let authMode = "login";
let authReturnFocus = null;

function normalizeEmail(v) {
  return String(v == null ? "" : v).trim().toLowerCase();
}
function isEmail(v) {
  const s = normalizeEmail(v);
  if (!s || s.length > 254) return false;
  if (/[\s\u0000-\u001f]/.test(s)) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s);
}
function cleanProfile(p) {
  if (!p || typeof p !== "object") return null;
  const email = normalizeEmail(p.email);
  if (!isEmail(email)) return null;
  return {
    email: email,
    name: typeof p.name === "string" ? p.name.trim().slice(0, 40) : "",
    joinedAt: typeof p.joinedAt === "string" ? p.joinedAt : "",
    lastLoginAt: typeof p.lastLoginAt === "string" ? p.lastLoginAt : "",
    logins: typeof p.logins === "number" && isFinite(p.logins) && p.logins > 0 ? Math.floor(p.logins) : 1
  };
}
function displayNameOf(profile) {
  if (!profile) return "";
  if (profile.name) return profile.name;
  const local = normalizeEmail(profile.email).split("@")[0] || "";
  const words = local.split(/[._-]+/).filter(Boolean).map(function (w) {
    return w.charAt(0).toUpperCase() + w.slice(1);
  });
  return words.join(" ") || local || profile.email || "";
}
function randomNameOf() {
  const zh = [
    ["清晨", "午后", "黄昏", "夜半", "远山", "晴窗", "海边", "旧城"],
    ["看画人", "收藏家", "漫游者", "旅人", "观画者"]
  ];
  const en = [
    ["Quiet", "Curious", "Wandering", "Afternoon", "Window-lit", "Coastal", "Old-town"],
    ["Collector", "Traveller", "Viewer", "Wanderer", "Visitor"]
  ];
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  if (state.lang === "en") return pick(en[0]) + " " + pick(en[1]);
  return pick(zh[0]) + pick(zh[1]);
}
function initialsOf(name) {
  const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "·";
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}
function accountFavKey(email) {
  return LS_FAV_PREFIX + normalizeEmail(email);
}
function fmtDate(iso) {
  const d = iso ? new Date(iso) : null;
  if (!d || isNaN(d.getTime())) return "—";
  return d.getFullYear() + "." + pad2(d.getMonth() + 1) + "." + pad2(d.getDate());
}
function loadAccount() {
  try {
    if (typeof localStorage === "undefined") return null;
    const raw = localStorage.getItem(LS_ACCOUNT);
    return raw ? cleanProfile(JSON.parse(raw)) : null;
  } catch (e) {
    return null;
  }
}
function loadAccounts() {
  try {
    if (typeof localStorage === "undefined") return {};
    const raw = localStorage.getItem(LS_ACCOUNTS);
    const obj = raw ? JSON.parse(raw) : {};
    const out = {};
    if (obj && typeof obj === "object" && !Array.isArray(obj)) {
      Object.keys(obj).forEach(function (k) {
        const p = cleanProfile(obj[k]);
        if (p) out[p.email] = p;
      });
    }
    return out;
  } catch (e) {
    return {};
  }
}
function storageReady() {
  try {
    if (typeof localStorage === "undefined") return false;
    const k = "__zooollery_try__";
    localStorage.setItem(k, "1");
    localStorage.removeItem(k);
    return true;
  } catch (e) {
    return false;
  }
}
function loginAccount(emailRaw, nameRaw) {
  const email = normalizeEmail(emailRaw);
  if (!isEmail(email)) return { ok: false, error: "email" };
  if (!storageReady()) return { ok: false, error: "storage" };
  const accounts = loadAccounts();
  const prev = accounts[email] || null;
  const now = new Date().toISOString();
  const typedName = typeof nameRaw === "string" ? nameRaw.trim().slice(0, 40) : "";
  const profile = {
    email: email,
    name: (prev && prev.name) || typedName || randomNameOf(),
    joinedAt: (prev && prev.joinedAt) || now,
    lastLoginAt: now,
    logins: ((prev && prev.logins) || 0) + 1
  };
  try {
    accounts[email] = profile;
    localStorage.setItem(LS_ACCOUNTS, JSON.stringify(accounts));
    localStorage.setItem(LS_ACCOUNT, JSON.stringify(profile));
    localStorage.setItem(LS_LAST_EMAIL, email);
  } catch (e) {
    return { ok: false, error: "storage" };
  }
  state.account = profile;
  const key = accountFavKey(email);
  let hasFavKey = false;
  try { hasFavKey = localStorage.getItem(key) !== null; } catch (e) {}
  if (!hasFavKey) {
    /* Claim pre-login (legacy anonymous) favourites for the first account. */
    const legacy = readFavsKey(LS_FAVS);
    if (legacy.length) {
      try {
        localStorage.setItem(key, JSON.stringify(legacy));
        localStorage.removeItem(LS_FAVS);
      } catch (e) {}
    }
  }
  state.favs = readFavsKey(key);
  return { ok: true, profile: profile };
}
function logoutAccount() {
  state.account = null;
  state.favs = [];
  try {
    if (typeof localStorage !== "undefined") localStorage.removeItem(LS_ACCOUNT);
  } catch (e) {}
}

function authModalHTML(mode) {
  const acct = state.account;
  if (mode === "account" && acct) {
    const fd = favoritesData();
    const statsLine = tf("travelStats", { n: fd.entries.length, c: fd.cities.length, p: fd.placeList.length });
    return (
      '<div class="auth-backdrop" data-auth-backdrop></div>' +
      '<div class="auth-modal auth-account" role="dialog" aria-modal="true" aria-labelledby="auth-modal-title">' +
      '<button class="auth-close" data-auth-close aria-label="' + esc(t("close")) + '">×</button>' +
      '<div class="auth-eyebrow">' + esc(t("authEyebrow")) + "</div>" +
      '<div class="auth-account-head">' +
      '<span class="auth-avatar auth-avatar-lg">' + esc(initialsOf(displayNameOf(acct))) + "</span>" +
      '<div class="auth-account-id"><h2 class="auth-account-name" id="auth-modal-title">' + esc(displayNameOf(acct)) + "</h2>" +
      '<p class="auth-account-email">' + esc(acct.email) + "</p></div></div>" +
      '<dl class="auth-info">' +
      "<dt>" + esc(t("authInfoCollected")) + "</dt><dd>" + esc(statsLine) + "</dd>" +
      "<dt>" + esc(t("authInfoSince")) + "</dt><dd>" + esc(fmtDate(acct.joinedAt)) + "</dd>" +
      "<dt>" + esc(t("authInfoLast")) + "</dt><dd>" + esc(fmtDate(acct.lastLoginAt)) + "</dd>" +
      "<dt>" + esc(t("authInfoStore")) + "</dt><dd>" + esc(t("authInfoStoreVal")) + "</dd>" +
      "</dl>" +
      '<div class="auth-actions">' +
      '<button class="btn-primary auth-map-btn" data-auth-map>' + esc(t("authOpenMap")) + ' <span class="arr">→</span></button>' +
      '<button class="auth-logout" data-auth-logout>' + esc(t("authLogout")) + "</button>" +
      "</div>" +
      '<p class="auth-note">' + esc(t("authLogoutNote")) + "</p>" +
      "</div>"
    );
  }
  const pendingRef = pendingFavId && WORK_INDEX[pendingFavId];
  let emailVal = "";
  try {
    if (typeof localStorage !== "undefined") {
      const last = localStorage.getItem(LS_LAST_EMAIL);
      if (isEmail(last)) emailVal = normalizeEmail(last);
    }
  } catch (e) {}
  const known = emailVal && Object.prototype.hasOwnProperty.call(loadAccounts(), emailVal);
  return (
    '<div class="auth-backdrop" data-auth-backdrop></div>' +
    '<div class="auth-modal auth-login" role="dialog" aria-modal="true" aria-labelledby="auth-modal-title">' +
    '<button class="auth-close" data-auth-close aria-label="' + esc(t("close")) + '">×</button>' +
    '<div class="auth-eyebrow">' + esc(t("authEyebrow")) + "</div>" +
    '<h2 class="auth-title" id="auth-modal-title">' + esc(t("authTitle")) + "</h2>" +
    '<p class="auth-sub">' + esc(t("authSub")) + "</p>" +
    (pendingRef
      ? '<div class="auth-pending">' + heartSVG() + "<span>" + esc(tf("authPending", { t: loc(pendingRef.work.title) })) + "</span></div>"
      : "") +
    '<form class="auth-form" data-auth-form novalidate>' +
    '<label class="auth-label" for="auth-email">' + esc(t("authEmailLabel")) + "</label>" +
    '<input class="auth-input" id="auth-email" data-auth-email data-auth-field="email" name="email" type="email" autocomplete="email" maxlength="254" required placeholder="' + esc(t("authEmailPh")) + '" value="' + esc(emailVal) + '">' +
    '<p class="auth-err" data-auth-err="email" role="alert"></p>' +
    '<p class="auth-known" data-auth-known' + (known ? "" : " hidden") + "></p>" +
    '<div class="auth-name-field"' + (known ? " hidden" : "") + ">" +
    '<label class="auth-label" for="auth-name">' + esc(t("authNameLabel")) + '<span class="auth-opt">' + esc(t("authNameNew")) + "</span></label>" +
    '<input class="auth-input" id="auth-name" data-auth-name data-auth-field="name" name="name" type="text" autocomplete="nickname" maxlength="40" placeholder="' + esc(t("authNamePh")) + '">' +
    '<p class="auth-err" data-auth-err="name" role="alert"></p>' +
    "</div>" +
    '<p class="auth-err" data-auth-err="general" role="alert"></p>' +
    '<button class="btn-primary auth-submit" type="submit"><span>' + esc(t("authSubmit")) + '</span><span class="arr">→</span></button>' +
    "</form>" +
    '<p class="auth-note">' + esc(t("authNote")) + "</p>" +
    "</div>"
  );
}

function renderAuthModal() {
  const old = document.getElementById("auth-root");
  if (old) old.remove();
  const holder = document.createElement("div");
  holder.id = "auth-root";
  holder.className = "auth-root";
  holder.innerHTML = authModalHTML(authMode);
  document.body.appendChild(holder);
  Array.prototype.forEach.call(holder.querySelectorAll(".auth-input"), function (input) {
    input.addEventListener("input", function () {
      input.classList.remove("bad");
      const field = input.getAttribute("data-auth-field");
      const err = holder.querySelector('[data-auth-err="' + field + '"]');
      if (err) err.textContent = "";
      const gen = holder.querySelector('[data-auth-err="general"]');
      if (gen) gen.textContent = "";
      if (field === "email") syncAuthNameField(holder);
    });
  });
  syncAuthNameField(holder);
  const first = holder.querySelector(authMode === "login" ? "[data-auth-email]" : "[data-auth-close]");
  if (first) first.focus({ preventScroll: true });
}
function syncAuthNameField(holder) {
  if (!holder) return;
  const emailEl = holder.querySelector("[data-auth-email]");
  const wrap = holder.querySelector(".auth-name-field");
  const knownEl = holder.querySelector("[data-auth-known]");
  if (!emailEl || !wrap) return;
  const email = normalizeEmail(emailEl.value);
  const accounts = isEmail(email) ? loadAccounts() : {};
  const profile = Object.prototype.hasOwnProperty.call(accounts, email) ? accounts[email] : null;
  wrap.hidden = !!profile;
  if (knownEl) {
    knownEl.hidden = !profile;
    knownEl.textContent = profile ? tf("authWelcomeBack", { name: displayNameOf(profile) }) : "";
  }
  if (profile) {
    const nameEl = holder.querySelector("[data-auth-name]");
    const err = holder.querySelector('[data-auth-err="name"]');
    if (nameEl) { nameEl.classList.remove("bad"); }
    if (err) err.textContent = "";
  }
}
function setAuthBackgroundInert(on) {
  const app = document.getElementById("app");
  const lbRoot = document.getElementById("lb-root");
  if (app) app.inert = on ? true : !!state.lb;
  if (lbRoot) lbRoot.inert = !!on;
}
function openAuthModal(opts) {
  pendingFavId = opts && opts.pendingFavId ? opts.pendingFavId : null;
  authMode = "login";
  authReturnFocus = document.activeElement;
  renderAuthModal();
  document.body.classList.add("auth-open");
  setAuthBackgroundInert(true);
  const input = document.querySelector("[data-auth-email]");
  if (input) input.focus({ preventScroll: true });
}
function openAccountModal() {
  if (!state.account) {
    openAuthModal();
    return;
  }
  pendingFavId = null;
  authMode = "account";
  authReturnFocus = document.activeElement;
  renderAuthModal();
  document.body.classList.add("auth-open");
  setAuthBackgroundInert(true);
}
function closeAuthModal(restoreFocus) {
  const old = document.getElementById("auth-root");
  if (old) old.remove();
  authMode = "login";
  document.body.classList.remove("auth-open");
  setAuthBackgroundInert(false);
  pendingFavId = null;
  if (restoreFocus !== false && authReturnFocus && authReturnFocus.focus && document.contains(authReturnFocus)) {
    try { authReturnFocus.focus({ preventScroll: true }); } catch (e) {}
  }
  authReturnFocus = null;
}
function refreshAccountUI() {
  const y = typeof window !== "undefined" ? window.scrollY || 0 : 0;
  if (state.view === "favorites") {
    renderFavoritesInto({ keepScroll: y > 0 });
  } else if (state.view === "artist") {
    renderArtistInto();
    window.scrollTo({ top: y, behavior: "instant" });
  } else {
    renderCorridorInto();
    window.scrollTo({ top: y, behavior: "instant" });
    syncCorridorFromScroll();
  }
  syncFavButtons();
}
function submitAuthForm(form) {
  const emailEl = form.querySelector("[data-auth-email]");
  const nameEl = form.querySelector("[data-auth-name]");
  const errEmail = form.querySelector('[data-auth-err="email"]');
  const errName = form.querySelector('[data-auth-err="name"]');
  const errGen = form.querySelector('[data-auth-err="general"]');
  if (errEmail) errEmail.textContent = "";
  if (errName) errName.textContent = "";
  if (errGen) errGen.textContent = "";
  const norm = normalizeEmail(emailEl ? emailEl.value : "");
  if (!norm) {
    if (errEmail) errEmail.textContent = t("authErrEmailRequired");
    if (emailEl) { emailEl.classList.add("bad"); emailEl.focus(); }
    return;
  }
  if (!isEmail(norm)) {
    if (errEmail) errEmail.textContent = t("authErrEmailInvalid");
    if (emailEl) { emailEl.classList.add("bad"); emailEl.focus(); }
    return;
  }
  const known = Object.prototype.hasOwnProperty.call(loadAccounts(), norm);
  const typedName = nameEl ? nameEl.value.trim() : "";
  if (!known && !typedName) {
    if (errName) errName.textContent = t("authErrNameRequired");
    if (nameEl) { nameEl.classList.add("bad"); nameEl.focus(); }
    return;
  }
  const res = loginAccount(norm, typedName);
  if (!res.ok) {
    if (errGen) errGen.textContent = t(res.error === "storage" ? "authErrStorage" : "authErrEmailInvalid");
    return;
  }
  const addId = pendingFavId;
  pendingFavId = null;
  closeAuthModal(false);
  if (addId && WORK_INDEX[addId] && state.favs.indexOf(addId) === -1) {
    state.favs.push(addId);
    saveFavs();
  }
  refreshAccountUI();
}
function handleAccountLogout() {
  logoutAccount();
  pendingFavId = null;
  closeAuthModal(false);
  refreshAccountUI();
}
function goFavoritesFromAccount() {
  closeAuthModal(false);
  if (state.view !== "favorites") go("#/favorites");
}
function trapAuthFocus(e, root) {
  const nodes = Array.prototype.slice.call(
    root.querySelectorAll('button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])')
  ).filter(function (el) { return !el.disabled; });
  if (!nodes.length) return;
  const first = nodes[0];
  const last = nodes[nodes.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}

/* ---------------------------------------------------------------------
   Favourites (localStorage) — collected works & their places
   --------------------------------------------------------------------- */
const PLACE_INDEX = {};
PLACES.forEach((p) => { PLACE_INDEX[p.id] = p; });

function readFavsKey(key) {
  try {
    if (typeof localStorage === "undefined") return [];
    const raw = localStorage.getItem(key);
    const arr = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(arr)) return [];
    const clean = [];
    arr.forEach((id) => {
      if (typeof id === "string" && WORK_INDEX[id] && clean.indexOf(id) === -1) clean.push(id);
    });
    return clean;
  } catch (e) {
    return [];
  }
}
function loadFavs() {
  return readFavsKey(state.account ? accountFavKey(state.account.email) : LS_FAVS);
}
function saveFavs() {
  if (!state.account) return;
  try {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(accountFavKey(state.account.email), JSON.stringify(state.favs));
    }
  } catch (e) {}
}
function isFav(id) {
  return state.favs.indexOf(id) !== -1;
}

function favBtnHTML(w) {
  const on = isFav(w.id);
  const label = on ? tf("favSavedAria", { t: loc(w.title) }) : tf("favAddAria", { t: loc(w.title) });
  return (
    '<button class="fav-btn' + (on ? " on" : "") + '" data-fav="' + esc(w.id) + '"' +
    ' aria-pressed="' + (on ? "true" : "false") + '" aria-label="' + esc(label) + '" title="' + esc(label) + '">' +
    heartSVG() + "</button>"
  );
}
function workCardHTML(w, i) {
  const media = w.plate
    ? plateSVG(w.plate, loc(w.title))
    : '<img src="' + esc(w.img) + '" alt="' + esc(loc(w.title)) + '" loading="lazy" decoding="async">';
  const line = w.year + (w.museum ? " · " + loc(w.museum) : "");
  return (
    '<div class="work-card">' +
    '<button class="work-tile" data-work="' + w.id + '" aria-label="' + esc(loc(w.title) + " — " + t("lookCloser")) + '">' +
    '<span class="wt-media">' + media + "</span>" +
    '<span class="wt-meta"><span class="wt-no">' + pad2(i + 1) + "</span>" +
    '<span class="wt-title">' + esc(loc(w.title)) + "</span>" +
    '<span class="wt-year">' + esc(line) + "</span></span></button>" +
    favBtnHTML(w) +
    "</div>"
  );
}
function syncFavButtons() {
  const n = state.favs.length;
  Array.prototype.forEach.call(document.querySelectorAll("[data-fav]"), (btn) => {
    const id = btn.getAttribute("data-fav");
    const ref = WORK_INDEX[id];
    if (!ref) return;
    if (btn.hasAttribute("data-fav-remove")) {
      btn.setAttribute("aria-label", tf("favRemoveAria", { t: loc(ref.work.title) }));
      return;
    }
    const on = isFav(id);
    const label = on ? tf("favSavedAria", { t: loc(ref.work.title) }) : tf("favAddAria", { t: loc(ref.work.title) });
    btn.classList.toggle("on", on);
    btn.setAttribute("aria-pressed", on ? "true" : "false");
    btn.setAttribute("aria-label", label);
    btn.setAttribute("title", label);
    const txt = btn.querySelector("[data-fav-label]");
    if (txt) txt.textContent = on ? t("favSaved") : t("favAdd");
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-fav-count]"), (el) => {
    el.textContent = n ? String(n) : "";
  });
  Array.prototype.forEach.call(document.querySelectorAll(".fav-nav"), (el) => {
    el.setAttribute("aria-label", tf("favNavAria", { n: n }));
  });
}
function toggleFav(id) {
  if (!WORK_INDEX[id]) return false;
  if (!state.account) {
    openAuthModal({ pendingFavId: id });
    return null;
  }
  const i = state.favs.indexOf(id);
  const added = i === -1;
  if (added) state.favs.push(id);
  else state.favs.splice(i, 1);
  saveFavs();
  if (state.view === "favorites" && document.getElementById("app")) {
    renderFavoritesInto({ keepView: true, keepScroll: true });
  }
  syncFavButtons();
  return added;
}

/* ---------------------------------------------------------------------
   Timeline (shared by the gallery corridor)
   --------------------------------------------------------------------- */
function timelineMarkersHTML() {
  return ARTISTS.map((a, i) => {
    const pct = tlPct(a.birthYear);
    return (
      '<button class="tl-marker" data-tl-idx="' + i + '" style="--p:' + pct.toFixed(2) + '" aria-label="' + esc(loc(a.name) + " · " + dashYears(a.years)) + '">' +
      '<span class="tl-dot"></span><span class="tl-name">' + esc(shortNameOf(a)) + "</span></button>"
    );
  }).join("");
}

function timelineTicksHTML() {
  let out = "";
  const firstDecade = Math.ceil((TIMELINE.from + 1) / 10) * 10;
  for (let y = firstDecade; y <= TIMELINE.to; y += 10) {
    const p = tlPct(y).toFixed(3) + "%";
    const cent = y % 100 === 0;
    out += '<span class="tl-tick' + (cent ? " century" : "") + '" style="left:' + p + '"></span>';
  }
  const firstCentury = Math.ceil(TIMELINE.from / 100) * 100;
  for (let y = firstCentury; y <= TIMELINE.to; y += 100) {
    out += '<span class="tl-tick-year" style="left:' + tlPct(y).toFixed(3) + '%">' + y + "</span>";
  }
  return out;
}

/* ---------------------------------------------------------------------
   Gallery corridor (home)
   --------------------------------------------------------------------- */
function corridorCardHTML(w, i) {
  return workCardHTML(w, i);
}

function featuredWorks(a) {
  const ids = Array.isArray(a.featured) && a.featured.length
    ? a.featured
    : Array.isArray(a.wall) && a.wall.length ? a.wall : [];
  const byId = {};
  a.works.forEach((w) => { byId[w.id] = w; });
  const picked = [];
  ids.forEach((id) => {
    const w = byId[id];
    if (w && picked.indexOf(w) === -1) picked.push(w);
  });
  a.works.forEach((w) => {
    if (picked.length < 3 && picked.indexOf(w) === -1) picked.push(w);
  });
  return picked.slice(0, 3);
}

function corridorSectionHTML(a, idx) {
  const total = ARTISTS.length;
  const feat = featuredWorks(a);
  const cards = feat
    .map((w) => corridorCardHTML(w, a.works.indexOf(w)))
    .join("");
  const viewAll = tf("homeViewAll", { name: loc(a.name), n: a.works.length });
  return (
    '<section class="g-sec" id="g-' + esc(a.id) + '" style="--tint:' + a.color + ";--tint-soft:" + hexToRgba(a.color, 0.13) + '">' +
    '<div class="g-intro">' +
    '<figure class="g-portrait">' +
    '<div class="g-arch"><img src="' + esc(a.portrait) + '" alt="' + esc(loc(a.name) + " — " + t("profile")) + '" loading="lazy" decoding="async"></div>' +
    "<figcaption><b>" + esc(t("profile")) + " · " + esc(loc(a.name)) + "</b>" + esc(loc(a.portraitNote) || "") + "</figcaption>" +
    "</figure>" +
    '<div class="g-intro-text">' +
    '<div class="g-chapter">' + esc(a.no) + " / " + pad2(total) + " · " + esc(loc(a.era)) + "</div>" +
    '<h2 class="g-name"><button class="g-name-btn" data-artist="' + a.id + '">' +
    "<span>" + esc(loc(a.name)) + "</span></button></h2>" +
    '<div class="g-meta"><b>' + esc(dashYears(a.years)) + "</b> · " + esc(loc(a.place)) + "</div>" +
    '<p class="g-epithet">' + esc(loc(a.epithet)) + "</p>" +
    '<p class="g-bio">' + esc(loc(a.intro)) + "</p>" +
    '<div class="g-cta-row">' +
    '<button class="btn-outline" data-artist="' + a.id + '">' + esc(t("enterArtist")) + " <span>→</span></button>" +
    "</div></div></div>" +
    '<div class="g-featured-head">' +
    '<span class="g-featured-label">' + esc(t("featuredWorks")) + "</span>" +
    '<span class="g-featured-sub">' + esc(t("featuredWorksSub")) + "</span>" +
    "</div>" +
    '<div class="g-featured">' + cards + "</div>" +
    '<div class="g-more"><button class="btn-outline" data-artist="' + a.id + '">' + esc(viewAll) + " <span>→</span></button></div>" +
    "</section>"
  );
}

function renderCorridor() {
  const a0 = ARTISTS[0];
  return (
    '<div class="corridor" id="corridor" style="--tint:' + a0.color + ";--tint-soft:" + hexToRgba(a0.color, 0.13) + '">' +
    '<header class="topbar">' + brandBtn() +
    '<div class="topbar-right">' + booksNavBtn() + favNavBtn() + accountBtn() + langBtn() + "</div></header>" +
    '<main class="corridor-main">' +
    ARTISTS.map((a, i) => corridorSectionHTML(a, i)).join("") +
    "</main>" +
    '<footer class="g-foot">' + esc(t("credits")) + "</footer>" +
    '<div id="timeline"><div class="tl-track" id="tl-track" role="slider" aria-label="' + esc(t("timelineTitle")) + '" aria-valuemin="' + TIMELINE.from + '" aria-valuemax="' + TIMELINE.to + '" aria-valuenow="' + a0.birthYear + '" tabindex="0">' +
    '<div class="tl-pill" id="tl-pill"></div>' +
    '<div class="tl-line"></div>' +
    timelineTicksHTML() +
    timelineMarkersHTML() +
    "</div></div>" +
    "</div>"
  );
}

function syncTimeline() {
  const track = document.getElementById("tl-track");
  if (!track) return;
  const a = ARTISTS[state.artistIdx] || ARTISTS[0];
  const pct = tlPct(a.birthYear);
  Array.prototype.forEach.call(track.querySelectorAll(".tl-marker"), (m) => {
    const on = parseInt(m.getAttribute("data-tl-idx"), 10) === state.artistIdx;
    m.classList.toggle("on", on);
    if (on) m.setAttribute("aria-current", "true");
    else m.removeAttribute("aria-current");
  });
  const pill = document.getElementById("tl-pill");
  if (pill) {
    pill.style.setProperty("--p", (pct / 100).toFixed(4));
    pill.textContent = String(a.birthYear);
  }
  track.setAttribute("aria-valuenow", String(a.birthYear));
  track.setAttribute("aria-valuetext", loc(a.name) + " · " + dashYears(a.years));
}

function scrollToArtist(id, smooth) {
  const sec = document.getElementById("g-" + id);
  if (!sec) return;
  const y = sec.getBoundingClientRect().top + (window.scrollY || window.pageYOffset || 0) - 56;
  window.scrollTo({ top: Math.max(0, y), behavior: smooth && !prefersReduced() ? "smooth" : "instant" });
}

function corridorSelect(idx, opts) {
  const n = ARTISTS.length;
  idx = ((idx % n) + n) % n;
  state.artistIdx = idx;
  if (state.view !== "corridor") return;
  syncTimeline();
  const hash = "#/?artist=" + ARTISTS[idx].id;
  if (typeof location !== "undefined" && location.hash !== hash) {
    try {
      history.replaceState(null, "", hash);
    } catch (e) {
      /* file:// in some browsers */
    }
  }
  if (!opts || opts.scroll !== false) scrollToArtist(ARTISTS[idx].id, true);
}

function syncCorridorFromScroll() {
  if (state.view !== "corridor" || state.lb) return;
  const secs = document.querySelectorAll(".g-sec");
  if (!secs.length) return;
  const focus = window.innerHeight * 0.34;
  let best = 0;
  for (let i = 0; i < secs.length; i++) {
    if (secs[i].getBoundingClientRect().top <= focus) best = i;
  }
  const doc = document.documentElement;
  if (window.innerHeight + (window.scrollY || 0) >= doc.scrollHeight - 4) best = secs.length - 1;
  if (best !== state.artistIdx) {
    state.artistIdx = best;
    syncTimeline();
  }
}

let suppressIdxClick = false;

function bindCorridorTimeline() {
  const track = document.getElementById("tl-track");
  if (!track) return;
  const stops = ARTISTS.map((a) => tlPct(a.birthYear));
  const fracOf = (e) => {
    const r = track.getBoundingClientRect();
    if (!r.width) return 0;
    return Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
  };
  const nearestIdx = (pctVal) => {
    let best = 0, bd = Infinity;
    stops.forEach((s, i) => {
      const d = Math.abs(s - pctVal);
      if (d < bd) { bd = d; best = i; }
    });
    return best;
  };
  let drag = null;

  const movePill = (frac) => {
    const pill = document.getElementById("tl-pill");
    if (!pill) return;
    pill.style.setProperty("--p", frac.toFixed(4));
    pill.textContent = String(Math.round(TIMELINE.from + frac * (TIMELINE.to - TIMELINE.from)));
  };

  track.addEventListener("pointerdown", (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    drag = { id: e.pointerId, startX: e.clientX, moved: false, downTarget: e.target };
    try { track.setPointerCapture(e.pointerId); } catch (_) {}
    track.classList.add("dragging");
    movePill(fracOf(e));
    e.preventDefault();
  });
  track.addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    if (Math.abs(e.clientX - drag.startX) > 4) drag.moved = true;
    movePill(fracOf(e));
  });
  const finish = (e) => {
    if (!drag || (e && e.pointerId !== drag.id)) return;
    const d = drag;
    drag = null;
    track.classList.remove("dragging");
    try { track.releasePointerCapture(d.id); } catch (_) {}
    if (e) {
      suppressIdxClick = true;
      setTimeout(() => { suppressIdxClick = false; }, 0);
    }
    if (!d.moved && e) {
      const mk = d.downTarget && d.downTarget.closest ? d.downTarget.closest(".tl-marker") : null;
      if (mk) {
        corridorSelect(parseInt(mk.getAttribute("data-tl-idx"), 10));
        return;
      }
    }
    const idx = e && e.clientX !== undefined ? nearestIdx(fracOf(e) * 100) : state.artistIdx;
    corridorSelect(idx);
  };
  track.addEventListener("pointerup", finish);
  track.addEventListener("pointercancel", () => {
    drag = null;
    track.classList.remove("dragging");
    syncTimeline();
  });
  track.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      e.stopPropagation();
      corridorSelect(state.artistIdx + (e.key === "ArrowLeft" ? -1 : 1));
    }
  });
}

/* ---------------------------------------------------------------------
   Lightbox
   --------------------------------------------------------------------- */
let lbReturnFocus = null;

function lightboxHTML() {
  const lb = state.lb;
  const a = ARTISTS[lb.artistIdx];
  const w = a.works[lb.workIdx];
  const total = a.works.length;
  const media = w.plate
    ? plateSVG(w.plate, loc(w.title))
    : '<img src="' + esc(w.img) + '" alt="' + esc(loc(w.title)) + '" draggable="false">';
  const rows =
    "<dt>" + esc(t("year")) + "</dt><dd>" + esc(w.year) + "</dd>" +
    "<dt>" + esc(t("medium")) + "</dt><dd>" + esc(loc(w.medium)) + "</dd>" +
    (w.museum ? "<dt>" + esc(t("collection")) + "</dt><dd>" + esc(loc(w.museum)) + "</dd>" : "");
  let actions = "";
  if (w.link) {
    actions += '<a class="btn-outline" href="' + esc(w.link) + '" target="_blank" rel="noopener">' + esc(t("viewAtMuseum")) + " ↗</a>";
  }
  actions += '<button class="btn-ghost" data-artist="' + a.id + '">' + esc(t("enterArtist")) + " →</button>";
  {
    const on = isFav(w.id);
    const label = on ? tf("favSavedAria", { t: loc(w.title) }) : tf("favAddAria", { t: loc(w.title) });
    actions +=
      '<button class="btn-ghost fav-toggle' + (on ? " on" : "") + '" data-fav="' + esc(w.id) + '"' +
      ' aria-pressed="' + (on ? "true" : "false") + '" aria-label="' + esc(label) + '">' +
      heartSVG() + '<span data-fav-label>' + esc(on ? t("favSaved") : t("favAdd")) + "</span></button>";
  }

  return (
    '<div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="' + esc(loc(w.title)) + '">' +
    '<button class="lb-close" data-lb-close aria-label="' + esc(t("close")) + '">×</button>' +
    '<div class="lb-left">' +
    '<div class="lb-media' + (w.plate ? " plate-holder" : "") + '" data-lb-media>' + media + "</div>" +
    '<div class="lb-zoomhint">' + esc(t("zoomHint")) + "</div>" +
    "</div>" +
    '<div class="lb-right">' +
    '<div class="lb-eyebrow">' + esc(loc(a.name)) + " · " + esc(loc(a.era)) + "</div>" +
    '<h2 class="lb-title">' + esc(loc(w.title)) + "</h2>" +
    '<div class="lb-year">' + esc(w.year) + "</div>" +
    '<dl class="lb-placard">' + rows + "</dl>" +
    (w.note ? '<p class="lb-note">' + esc(loc(w.note)) + "</p>" : "") +
    (w.plate ? '<p class="lb-platenote">' + esc(t("plateNote")) + "</p>" : "") +
    '<div class="lb-actions">' + actions + "</div>" +
    '<div class="lb-nav">' +
    '<button class="lb-arrow" data-lb-prev aria-label="' + esc(t("prevWork")) + '">‹</button>' +
    '<button class="lb-arrow" data-lb-next aria-label="' + esc(t("nextWork")) + '">›</button>' +
    '<span class="lb-count">' + pad2(lb.workIdx + 1) + " / " + pad2(total) + "</span>" +
    "</div></div></div>"
  );
}

function openLightbox(workId) {
  const ref = WORK_INDEX[workId];
  if (!ref) return;
  const widx = ref.artist.works.findIndex((w) => w.id === workId);
  lbReturnFocus = document.activeElement;
  state.lb = { artistIdx: ref.artistIdx, workIdx: Math.max(0, widx) };
  renderLightbox();
  document.body.classList.add("lb-open");
  const app = document.getElementById("app");
  if (app) app.inert = true;
}

function renderLightbox() {
  const old = document.getElementById("lb-root");
  if (old) old.remove();
  const holder = document.createElement("div");
  holder.id = "lb-root";
  holder.innerHTML = lightboxHTML();
  document.body.appendChild(holder);
  bindZoom(holder);
  const closeBtn = holder.querySelector("[data-lb-close]");
  if (closeBtn) closeBtn.focus({ preventScroll: true });
}

function stepLightbox(dir) {
  if (!state.lb) return;
  const a = ARTISTS[state.lb.artistIdx];
  const n = a.works.length;
  state.lb.workIdx = ((state.lb.workIdx + dir) % n + n) % n;
  renderLightbox();
  const btn = document.querySelector(state.lb && dir > 0 ? "[data-lb-next]" : "[data-lb-prev]");
  if (btn) btn.focus({ preventScroll: true });
}

function closeLightbox() {
  const old = document.getElementById("lb-root");
  if (!old && !state.lb) return;
  if (old) old.remove();
  state.lb = null;
  document.body.classList.remove("lb-open");
  const app = document.getElementById("app");
  if (app) app.inert = false;
  if (lbReturnFocus && lbReturnFocus.focus && document.contains(lbReturnFocus)) {
    try { lbReturnFocus.focus({ preventScroll: true }); } catch (_) {}
  }
  lbReturnFocus = null;
}

function bindZoom(holder) {
  const media = holder.querySelector("[data-lb-media]");
  if (!media) return;
  const z = { scale: 1, tx: 0, ty: 0, dragging: false, sx: 0, sy: 0, ox: 0, oy: 0 };
  let dragMoved = false;

  const apply = () => {
    media.style.transform = "translate(" + z.tx.toFixed(1) + "px," + z.ty.toFixed(1) + "px) scale(" + z.scale.toFixed(3) + ")";
    media.classList.toggle("zoomed", z.scale > 1.001);
    media.classList.toggle("dragging", z.dragging);
    media.style.cursor = z.scale > 1.001 ? (z.dragging ? "grabbing" : "grab") : "zoom-in";
  };
  const clampPan = () => {
    if (z.scale <= 1.001) { z.tx = 0; z.ty = 0; return; }
    const r = media.getBoundingClientRect();
    const bw = r.width / z.scale;
    const bh = r.height / z.scale;
    const maxX = Math.max(0, (bw * z.scale - window.innerWidth) / 2);
    const maxY = Math.max(0, (bh * z.scale - window.innerHeight) / 2);
    z.tx = Math.min(maxX, Math.max(-maxX, z.tx));
    z.ty = Math.min(maxY, Math.max(-maxY, z.ty));
  };
  const setZoom = (next) => {
    next = Math.min(4, Math.max(1, next));
    if (next === z.scale) return;
    z.scale = next;
    if (z.scale <= 1.001) { z.tx = 0; z.ty = 0; }
    else clampPan();
    apply();
  };

  media.addEventListener("click", () => {
    if (dragMoved) { dragMoved = false; return; }
    setZoom(z.scale > 1.05 ? 1 : 2.3);
  });
  media.addEventListener("pointerdown", (e) => {
    if (z.scale <= 1.001) return; // plain click will toggle zoom
    if (e.button !== undefined && e.button !== 0) return;
    z.dragging = true;
    z.sx = e.clientX; z.sy = e.clientY;
    z.ox = z.tx; z.oy = z.ty;
    dragMoved = false;
    try { media.setPointerCapture(e.pointerId); } catch (_) {}
    apply();
    e.preventDefault();
  });
  media.addEventListener("pointermove", (e) => {
    if (!z.dragging) return;
    const dx = e.clientX - z.sx, dy = e.clientY - z.sy;
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) dragMoved = true;
    z.tx = z.ox + dx;
    z.ty = z.oy + dy;
    clampPan();
    apply();
  });
  const endDrag = (e) => {
    if (!z.dragging) return;
    z.dragging = false;
    try { media.releasePointerCapture(e.pointerId); } catch (_) {}
    apply();
    if (dragMoved) setTimeout(() => { dragMoved = false; }, 0);
  };
  media.addEventListener("pointerup", endDrag);
  media.addEventListener("pointercancel", endDrag);
  media.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.16 : 1 / 1.16;
      setZoom(z.scale * factor);
    },
    { passive: false }
  );
  media.addEventListener("dragstart", (e) => e.preventDefault());
}

/* ---------------------------------------------------------------------
   «如果我在旅行» — favourites page & watercolour map
   --------------------------------------------------------------------- */
const WATERCOLOR_TILES = "https://cdn.jsdelivr.net/gh/freetiler/watercolor@main/tiles/{z}/{x}/{y}.jpg";
let favMap = null;
let favCluster = null;
let favMarkers = {};
let favDetailPlace = null;
let favDrawerOpen = false;
let favCityInfo = {};
let favCardsTick = null;

function favoritesData() {
  const entries = state.favs.map((id) => WORK_INDEX[id]).filter(Boolean);
  const byPlace = {};
  const unlocated = [];
  const placeOrder = {};
  PLACES.forEach((p, i) => { placeOrder[p.id] = i; });
  entries.forEach((ref) => {
    const pids = (typeof WORK_PLACES !== "undefined" && WORK_PLACES[ref.work.id]) || [];
    if (!pids.length) {
      unlocated.push(ref);
      return;
    }
    pids.forEach((pid) => {
      if (!PLACE_INDEX[pid]) return;
      (byPlace[pid] = byPlace[pid] || []).push(ref);
    });
  });
  const placeList = Object.keys(byPlace).map((pid) => ({ place: PLACE_INDEX[pid], works: byPlace[pid] }));
  placeList.sort((a, b) => placeOrder[a.place.id] - placeOrder[b.place.id]);
  const cityMap = {};
  const cities = [];
  placeList.forEach((it) => {
    const key = it.place.cityKey || it.place.city.en;
    if (!cityMap[key]) {
      cityMap[key] = { key: key, city: it.place.city, places: [] };
      cities.push(cityMap[key]);
    }
    cityMap[key].places.push(it);
  });
  return { entries: entries, byPlace: byPlace, placeList: placeList, cities: cities, unlocated: unlocated };
}

function favCityWorkCount(c) {
  const seen = {};
  let n = 0;
  c.places.forEach((it) => {
    it.works.forEach((ref) => {
      if (!seen[ref.work.id]) {
        seen[ref.work.id] = true;
        n++;
      }
    });
  });
  return n;
}

function favThumbHTML(ref) {
  const w = ref.work;
  const media = w.plate
    ? plateSVG(w.plate, loc(w.title), "fav-thumb-svg")
    : '<img src="' + esc(w.img) + '" alt="" loading="lazy" decoding="async">';
  return '<span class="fav-thumb">' + media + "</span>";
}

function favWorkItemHTML(ref, withRemove) {
  const w = ref.work;
  const meta = loc(ref.artist.name) + " · " + w.year;
  return (
    '<div class="fav-work-item">' +
    '<button class="fav-work-info" data-work="' + esc(w.id) + '" aria-label="' + esc(loc(w.title) + " — " + t("lookCloser")) + '">' +
    favThumbHTML(ref) +
    '<span class="fav-work-text"><span class="fav-work-title">' + esc(loc(w.title)) + "</span>" +
    '<span class="fav-work-meta">' + esc(meta) + "</span></span>" +
    "</button>" +
    (withRemove
      ? '<button class="fav-remove" data-fav="' + esc(w.id) + '" data-fav-remove aria-label="' + esc(tf("favRemoveAria", { t: loc(w.title) })) + '">' + esc(t("favRemove")) + "</button>"
      : "") +
    "</div>"
  );
}

function favVenueHTML(it) {
  const p = it.place;
  return (
    '<article class="fav-venue" data-place-card="' + esc(p.id) + '">' +
    '<div class="fav-venue-head">' +
    '<div class="fav-venue-city">' + esc(loc(p.city)) + "</div>" +
    '<h3 class="fav-venue-name">' + esc(loc(p.name)) + "</h3>" +
    "</div>" +
    '<p class="fav-venue-addr"><span class="fav-addr-k">' + esc(t("travelAddress")) + "</span>" + esc(loc(p.address)) + "</p>" +
    '<div class="fav-venue-actions">' +
    '<button class="fav-map-jump" data-map-place="' + esc(p.id) + '">' + esc(t("travelMapJump")) + " ↗</button>" +
    (p.link
      ? '<a class="fav-venue-link" href="' + esc(p.link) + '" target="_blank" rel="noopener">' + esc(t("museumSite")) + " ↗</a>"
      : "") +
    "</div>" +
    '<div class="fav-works">' + it.works.map((ref) => favWorkItemHTML(ref, true)).join("") + "</div>" +
    "</article>"
  );
}

function favCardThumbHTML(ref) {
  const w = ref.work;
  const media = w.plate
    ? plateSVG(w.plate, loc(w.title), "fav-card-plate")
    : '<img src="' + esc(w.img) + '" alt="" loading="lazy" decoding="async">';
  return '<span class="fav-card-thumb">' + media + "</span>";
}

function favCardHTML(it) {
  const p = it.place;
  const works = it.works;
  const first = works[0].work;
  const thumbs = works.slice(0, 3).map(favCardThumbHTML).join("");
  const caption = works.length > 1
    ? tf("travelCardCaptionN", { t: loc(first.title), n: works.length })
    : tf("travelCardCaption1", { t: loc(first.title) });
  const aria = loc(p.city) + " · " + loc(p.name) + " · " + tf("travelCityWorks", { n: works.length });
  return (
    '<article class="fav-card" data-place-card="' + esc(p.id) + '" data-fav-card="' + esc(p.id) + '">' +
    '<button class="fav-card-open" data-fav-card-open="' + esc(p.id) + '" aria-label="' + esc(aria) + '">' +
    '<span class="fav-card-city">' + esc(loc(p.city)) + "</span>" +
    '<span class="fav-card-name">' + esc(loc(p.name)) + "</span>" +
    '<span class="fav-card-thumbs">' + thumbs + "</span>" +
    '<span class="fav-card-caption">' + esc(caption) + "</span>" +
    "</button>" +
    '<span class="fav-card-foot">' +
    '<span class="fav-card-meta">' + esc(tf("travelCityWorks", { n: works.length })) + " · " + esc(t("travelCardOpen")) + " ↗</span>" +
    '<button class="fav-card-x" data-fav="' + esc(first.id) + '" data-fav-remove>× ' + esc(t("travelRemoveFirst")) + "</button>" +
    "</span></article>"
  );
}

function favCityRowThumbHTML(ref) {
  const w = ref.work;
  const media = w.plate
    ? plateSVG(w.plate, loc(w.title), "fav-card-plate")
    : '<img src="' + esc(w.img) + '" alt="" loading="lazy" decoding="async">';
  return '<span class="fav-city-row-thumb">' + media + "</span>";
}

function favCityCardHTML(c) {
  const n = c.places.length;
  const rows = c.places
    .map((it) => {
      const p = it.place;
      const works = it.works;
      const first = works[0].work;
      const thumbs = works.slice(0, 2).map(favCityRowThumbHTML).join("");
      const caption = works.length > 1
        ? tf("travelCardCaptionN", { t: loc(first.title), n: works.length })
        : tf("travelCardCaption1", { t: loc(first.title) });
      return (
        '<li class="fav-city-row">' +
        '<button class="fav-city-row-open" data-fav-card-open="' + esc(p.id) + '" aria-label="' + esc(loc(p.name) + " · " + tf("travelCityWorks", { n: works.length })) + '">' +
        '<span class="fav-city-row-thumbs">' + thumbs + "</span>" +
        '<span class="fav-city-row-text">' +
        '<span class="fav-city-row-name">' + esc(loc(p.name)) + "</span>" +
        '<span class="fav-city-row-meta">' + esc(caption) + "</span>" +
        "</span>" +
        '<span class="fav-city-row-go" aria-hidden="true">↗</span>' +
        "</button></li>"
      );
    })
    .join("");
  return (
    '<article class="fav-card is-multi" data-fav-city-card="' + esc(c.key) + '">' +
    '<div class="fav-card-multi-head">' +
    '<span class="fav-card-multi-city">' + esc(loc(c.city)) + "</span>" +
    '<span class="fav-card-multi-count">' + esc(tf("travelCityPlaces", { n: n })) + "</span>" +
    "</div>" +
    '<ul class="fav-card-multi-list">' + rows + "</ul>" +
    "</article>"
  );
}

function favDetailHTML(it) {
  const p = it.place;
  const cityKey = p.cityKey || p.city.en;
  const d = favoritesData();
  const city = d.cities.filter((c) => c.key === cityKey)[0];
  const siblings = city ? city.places : [it];
  const tabs = siblings.length > 1
    ? '<div class="fav-detail-tabs" role="tablist" aria-label="' + esc(t("travelSameCityAria")) + '">' +
      siblings
        .map((sib) => {
          const on = sib.place.id === p.id;
          return (
            '<button class="fav-detail-tab' + (on ? " is-on" : "") + '" role="tab" aria-selected="' + (on ? "true" : "false") +
            '" data-fav-detail-switch="' + esc(sib.place.id) + '">' + esc(loc(sib.place.name)) + "</button>"
          );
        })
        .join("") +
      "</div>"
    : "";
  return (
    '<div class="fav-detail-card" data-place-card="' + esc(p.id) + '">' +
    '<span class="fav-sheet-grab" aria-hidden="true"></span>' +
    '<button class="fav-detail-close" data-fav-detail-close aria-label="' + esc(t("close")) + '">×</button>' +
    '<div class="fav-detail-city">' + esc(loc(p.city)) + " · " + esc(tf("travelCityWorks", { n: it.works.length })) + "</div>" +
    '<h2 class="fav-detail-name">' + esc(loc(p.name)) + "</h2>" +
    '<p class="fav-detail-addr">' + esc(loc(p.address)) + "</p>" +
    tabs +
    '<div class="fav-works fav-detail-works">' + it.works.map((ref) => favWorkItemHTML(ref, true)).join("") + "</div>" +
    '<div class="fav-detail-foot">' +
    (p.link ? '<a class="fav-detail-link" href="' + esc(p.link) + '" target="_blank" rel="noopener">' + esc(t("museumSite")) + " ↗</a>" : "<span></span>") +
    '<span class="fav-detail-hint">' + esc(t("travelDetailHint")) + "</span>" +
    "</div></div>"
  );
}

function favCityHTML(c, idx) {
  return (
    '<section class="fav-city" data-city="' + esc(c.key) + '">' +
    '<header class="fav-city-head">' +
    '<span class="fav-city-no">' + pad2(idx + 1) + "</span>" +
    '<h2 class="fav-city-name">' + esc(loc(c.city)) + "</h2>" +
    '<span class="fav-city-meta">' + esc(tf("travelCityWorks", { n: favCityWorkCount(c) })) + "</span>" +
    "</header>" +
    c.places.map((it) => favVenueHTML(it)).join("") +
    "</section>"
  );
}

function pinMiniHTML() {
  return (
    '<svg class="fav-pin-mini" width="18" height="22" viewBox="0 0 42 56" aria-hidden="true" focusable="false">' +
    '<path d="M21 53C16.2 44.6 6 36.2 6 22.4 6 13.7 12.7 7 21 7s15 6.7 15 15.4C36 36.2 25.8 44.6 21 53Z"/>' +
    "</svg>"
  );
}

function favOwnerHTML() {
  const a = state.account;
  if (!a) return "";
  return (
    '<div class="fav-owner">' +
    '<span class="fav-owner-k">' + esc(t("travelOwner")) + "</span>" +
    '<span class="fav-owner-name">' + esc(displayNameOf(a)) + "</span>" +
    '<span class="fav-owner-sep" aria-hidden="true">·</span>' +
    '<span class="fav-owner-mail">' + esc(a.email) + "</span>" +
    "</div>"
  );
}

function favEmptyHTML(statsLine, footHint, eyebrow, owner) {
  if (!state.account) {
    return (
      '<div class="fav-empty fav-gate">' +
      heartSVG("fav-empty-ico") +
      '<h2 class="fav-empty-title">' + esc(t("travelGateTitle")) + "</h2>" +
      '<p class="fav-empty-body">' + esc(t("travelGateBody")) + "</p>" +
      '<div class="fav-empty-stat">' + esc(statsLine) + "</div>" +
      '<button class="btn-outline fav-gate-btn" data-auth-open>' + esc(t("authLoginCta")) + ' <span>→</span></button>' +
      '<button class="fav-gate-browse" data-go="#/">' + esc(t("travelEmptyCta")) + " →</button>" +
      '<div class="fav-empty-hint">' + esc(footHint) + "</div>" +
      "</div>"
    );
  }
  return (
    '<div class="fav-empty">' +
    heartSVG("fav-empty-ico") +
    '<div class="fav-empty-eyebrow">' + esc(eyebrow) + "</div>" +
    '<h2 class="fav-empty-title">' + esc(t("travelEmptyTitle")) + "</h2>" +
    '<p class="fav-empty-body">' + esc(t("travelEmptyBody")) + "</p>" +
    owner +
    '<div class="fav-empty-stat">' + esc(statsLine) + "</div>" +
    '<button class="btn-outline" data-go="#/">' + esc(t("travelEmptyCta")) + " <span>→</span></button>" +
    "</div>"
  );
}

function favPopupHTML(place, works) {
  const list = works
    .map((ref) => {
      const w = ref.work;
      return (
        '<li><button class="fav-pop-work" data-work="' + esc(w.id) + '">' +
        '<span class="fav-pop-wt">' + esc(loc(w.title)) + "</span>" +
        '<span class="fav-pop-wy">' + esc(w.year) + "</span></button></li>"
      );
    })
    .join("");
  return (
    '<div class="fav-pop">' +
    '<div class="fav-pop-city">' + esc(loc(place.city)) + "</div>" +
    '<div class="fav-pop-name">' + esc(loc(place.name)) + "</div>" +
    '<div class="fav-pop-addr">' + esc(loc(place.address)) + "</div>" +
    '<ul class="fav-pop-works">' + list + "</ul>" +
    (place.link
      ? '<a class="fav-pop-link" href="' + esc(place.link) + '" target="_blank" rel="noopener">' + esc(t("museumSite")) + " ↗</a>"
      : "") +
    "</div>"
  );
}

function favPinIcon(Leaf, count) {
  const html =
    '<div class="fav-pin">' +
    '<svg width="42" height="56" viewBox="0 0 42 56" aria-hidden="true" focusable="false">' +
    '<path class="pin-body" d="M21 53C16.2 44.6 6 36.2 6 22.4 6 13.7 12.7 7 21 7s15 6.7 15 15.4C36 36.2 25.8 44.6 21 53Z"/>' +
    '<circle class="pin-hole" cx="21" cy="22.4" r="9.2"/>' +
    '<text class="pin-count" x="21" y="27" text-anchor="middle">' + esc(String(count)) + "</text>" +
    "</svg></div>";
  return Leaf.divIcon({
    className: "fav-pin-wrap",
    html: html,
    iconSize: [42, 56],
    iconAnchor: [21, 54],
    popupAnchor: [0, -48],
    tooltipAnchor: [0, -48]
  });
}

function renderFavoritesPage() {
  const acct = state.account;
  const logged = !!acct;
  const d = favoritesData();
  const empty = d.entries.length === 0;
  const hasContent = logged && !empty;
  if (!hasContent) {
    favDetailPlace = null;
    favDrawerOpen = false;
  } else {
    if (favDetailPlace && !d.placeList.some((it) => it.place.id === favDetailPlace)) favDetailPlace = null;
  }
  const stats = tf("travelStats", { n: d.entries.length, c: d.cities.length, p: d.placeList.length });
  const groups = d.cities.map((c, i) => favCityHTML(c, i)).join("");
  const cards = d.cities.map((c) => (c.places.length > 1 ? favCityCardHTML(c) : favCardHTML(c.places[0]))).join("");
  const privateBlock = d.unlocated.length
    ? '<section class="fav-private"><div class="fav-private-card">' +
      '<div class="fav-private-k">' + esc(t("travelPrivateTag")) + "</div>" +
      '<h2 class="fav-private-title">' + esc(t("travelPrivateTitle")) + "</h2>" +
      '<p class="fav-private-body">' + esc(t("travelPrivateBody")) + "</p>" +
      '<div class="fav-works fav-works-grid">' + d.unlocated.map((ref) => favWorkItemHTML(ref, true)).join("") + "</div>" +
      "</div></section>"
    : "";
  const eyebrow = logged ? tf("travelEyebrowUser", { name: displayNameOf(acct) }) : t("travelEyebrow");
  const statsLine = logged
    ? (empty ? tf("travelStoredAccount", { email: acct.email }) : stats)
    : t("travelGateStat");
  const owner = favOwnerHTML();
  const footHint = logged ? t("travelMapHint") : t("travelGateHint");
  const footNote = logged ? tf("travelStoredAccount", { email: acct.email }) : t("travelStoredNote");
  const pageCls = "fav-page" + (favDetailPlace ? " fav-detail-open" : "") + (favDrawerOpen ? " fav-drawer-open" : "");
  return (
    '<div class="' + pageCls + '" id="fav-page">' +
    '<div class="fav-map-wrap">' +
    '<div class="fav-map" id="fav-map" role="img" aria-label="' + esc(t("travelMapAria")) + '"></div>' +
    '<div class="fav-cards" id="fav-cards">' + cards + "</div>" +
    '<header class="fav-pill">' +
    brandBtn() +
    '<button class="fav-pill-back" data-go="#/">← ' + esc(t("backTimeline")) + "</button>" +
    '<div class="fav-pill-mid">' +
    '<h1 class="fav-pill-title">' + esc(t("travelTitle")) + "</h1>" +
    (hasContent ? '<span class="fav-pill-stats">' + esc(stats) + "</span>" : "") +
    "</div>" +
    '<div class="fav-pill-right">' +
    (hasContent ? '<button class="fav-pill-btn fav-pill-list" data-fav-drawer aria-label="' + esc(t("travelListAria")) + '">' + esc(t("travelList")) + ' <b data-fav-count>' + d.entries.length + "</b></button>" : "") +
    accountBtn() +
    langBtn() +
    "</div>" +
    "</header>" +
    (hasContent ? '<div class="fav-stats-chip">' + esc(stats) + "</div>" : "") +
    (hasContent ? '<div class="fav-legend">' + pinMiniHTML() + "<span>" + esc(t("travelLegend")) + "</span></div>" : "") +
    '<div class="fav-detail" id="fav-detail"></div>' +
    (hasContent ? "" : favEmptyHTML(statsLine, footHint, eyebrow, owner)) +
    "</div>" +
    '<div class="fav-scrim" data-fav-scrim></div>' +
    '<aside class="fav-drawer" id="fav-drawer" aria-label="' + esc(t("travelList")) + '">' +
    '<div class="fav-drawer-head">' +
    '<div class="fav-drawer-head-t">' +
    '<div class="fav-drawer-eyebrow">' + esc(eyebrow) + "</div>" +
    '<h2 class="fav-drawer-title">' + esc(t("travelList")) + '<span>' + esc(tf("travelCityWorks", { n: d.entries.length })) + "</span></h2>" +
    "</div>" +
    '<button class="fav-drawer-close" data-fav-drawer-close aria-label="' + esc(t("close")) + '">×</button>' +
    "</div>" +
    '<div class="fav-drawer-meta">' + owner + (statsLine ? '<div class="fav-drawer-stat">' + esc(statsLine) + "</div>" : "") + "</div>" +
    '<div class="fav-drawer-body">' + (hasContent ? groups + privateBlock : "") + "</div>" +
    '<div class="fav-drawer-foot"><p>' + esc(footNote) + "</p><p>" + esc(t("travelMapCredit")) + "</p></div>" +
    "</aside>" +
    "</div>"
  );
}

function destroyFavMap() {
  if (favMap) {
    try { favMap.remove(); } catch (e) {}
  }
  favMap = null;
  favCluster = null;
  favMarkers = {};
  favCityInfo = {};
  if (favCardsTick) {
    if (favCardsTick.raf && typeof window !== "undefined" && typeof window.cancelAnimationFrame === "function") {
      window.cancelAnimationFrame(favCardsTick.id);
    } else {
      clearTimeout(favCardsTick.id);
    }
    favCardsTick = null;
  }
}

function buildFavCityInfo(d) {
  const info = {};
  d.cities.forEach((c) => {
    let lat = 0;
    let lng = 0;
    c.places.forEach((it) => {
      lat += it.place.lat;
      lng += it.place.lng;
    });
    info[c.key] = {
      lat: lat / c.places.length,
      lng: lng / c.places.length,
      pids: c.places.map((it) => it.place.id)
    };
  });
  return info;
}

function favLatLng(lat, lng) {
  try {
    if (typeof window !== "undefined" && window.L && typeof window.L.latLng === "function") {
      return window.L.latLng(lat, lng);
    }
  } catch (e) {}
  return { lat: lat, lng: lng };
}

function favMarkerPoint(marker) {
  const mapEl = document.getElementById("fav-map");
  const el = favMarkerEl(marker);
  if (mapEl && el && typeof el.getBoundingClientRect === "function" && typeof mapEl.getBoundingClientRect === "function") {
    try {
      const r = el.getBoundingClientRect();
      const mr = mapEl.getBoundingClientRect();
      if ((r.width || r.height) && (mr.width || mr.height)) {
        return { x: r.left - mr.left + r.width / 2, y: r.bottom - mr.top - 2 };
      }
    } catch (e) {}
  }
  return favMap.latLngToContainerPoint(marker.getLatLng());
}

function favCityVisible(cityKey) {
  const info = favCityInfo[cityKey];
  if (!info) return false;
  let inLocalMixedCluster = false;
  for (let i = 0; i < info.pids.length; i++) {
    const marker = favMarkers[info.pids[i]];
    if (!marker) continue;
    if (!favCluster || typeof favCluster.getVisibleParent !== "function") return true;
    let parent;
    try {
      parent = favCluster.getVisibleParent(marker);
    } catch (e) {
      return true;
    }
    if (!parent || parent === marker) return true;
    if (typeof parent.getAllChildMarkers === "function") {
      const kids = parent.getAllChildMarkers();
      let allSame = kids.length > 0;
      let allNear = kids.length > 0;
      const first = kids[0] && typeof kids[0].getLatLng === "function" ? kids[0].getLatLng() : null;
      for (let j = 0; j < kids.length; j++) {
        const ck = kids[j].options && kids[j].options.favCityKey;
        if (ck !== cityKey) allSame = false;
        if (first && typeof kids[j].getLatLng === "function") {
          const ll = kids[j].getLatLng();
          if (Math.abs(ll.lat - first.lat) > 1.2 || Math.abs(ll.lng - first.lng) > 1.6) allNear = false;
        }
      }
      if (allSame) return true;
      // a cluster can mix neighbouring cities (e.g. Rome + Vatican City) — keep their cards
      if (allNear) inLocalMixedCluster = true;
    }
  }
  return inLocalMixedCluster;
}

function favCityAnchor(cityKey) {
  const info = favCityInfo[cityKey];
  if (!info) return null;
  for (let i = 0; i < info.pids.length; i++) {
    const marker = favMarkers[info.pids[i]];
    if (marker) return marker;
  }
  return null;
}

function favIsNarrow() {
  return typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia("(max-width: 720px)").matches;
}

function saveFavMarkerView(map) {
  try {
    const c = map.getCenter();
    return { center: [c.lat, c.lng], zoom: map.getZoom() };
  } catch (e) {
    return null;
  }
}

function favMarkerEl(marker) {
  if (!marker) return null;
  try {
    if (typeof marker.getElement === "function") return marker.getElement();
  } catch (e) {}
  return marker._icon || null;
}

function syncFavPinActive() {
  Object.keys(favMarkers).forEach((pid) => {
    const el = favMarkerEl(favMarkers[pid]);
    if (el) el.classList.toggle("is-active", pid === favDetailPlace);
  });
}

function positionFavCards() {
  const wrap = document.getElementById("fav-cards");
  if (!wrap) return;
  const narrow = favIsNarrow();
  const nodes = wrap.querySelectorAll(".fav-card");
  if (!favMap || narrow || !nodes.length) {
    Array.prototype.forEach.call(nodes, (el) => {
      el.classList.remove("off");
      if (narrow) {
        el.style.left = "";
        el.style.top = "";
      }
    });
    positionFavDetail();
    return;
  }
  const size = favMap.getSize();
  const placed = [];
  const margin = 10;
  const topSafe = 78;
  const bottomSafe = 12;
  Array.prototype.forEach.call(nodes, (el) => {
    const cityKey = el.getAttribute("data-fav-city-card");
    let pt = null;
    if (cityKey) {
      if (!favCityVisible(cityKey)) {
        el.classList.add("off");
        return;
      }
      const info = favCityInfo[cityKey];
      try {
        pt = favMap.latLngToContainerPoint(favLatLng(info.lat, info.lng));
      } catch (e) {
        const anchor = favCityAnchor(cityKey);
        try { pt = anchor ? favMarkerPoint(anchor) : null; } catch (e2) { pt = null; }
      }
    } else {
      const pid = el.getAttribute("data-fav-card");
      const marker = favMarkers[pid];
      if (!marker) {
        el.classList.add("off");
        return;
      }
      let visible = true;
      if (favCluster && typeof favCluster.getVisibleParent === "function") {
        try {
          const parent = favCluster.getVisibleParent(marker);
          visible = !parent || parent === marker;
        } catch (e) {
          visible = true;
        }
      }
      if (!visible) {
        el.classList.add("off");
        return;
      }
      pt = favMarkerPoint(marker);
    }
    if (!pt) {
      el.classList.add("off");
      return;
    }
    if (pt.x < -60 || pt.y < -60 || pt.x > size.x + 60 || pt.y > size.y + 60) {
      el.classList.add("off");
      return;
    }
    el.classList.remove("off");
    placed.push({
      el: el,
      pt: pt,
      w: el.offsetWidth || (cityKey ? 244 : 214),
      h: el.offsetHeight || 112
    });
  });
  // pick, for each card, the candidate spot closest to its pin that overlaps other cards least
  const pinGap = 26;
  placed.forEach((a) => {
    const clampL = (v) => Math.max(margin, Math.min(size.x - a.w - margin, v));
    const clampT = (v) => Math.max(topSafe, Math.min(size.y - a.h - bottomSafe, v));
    const cands = [
      { side: "right", left: clampL(a.pt.x + pinGap), top: clampT(a.pt.y - a.h / 2) },
      { side: "left", left: clampL(a.pt.x - pinGap - a.w), top: clampT(a.pt.y - a.h / 2) },
      { side: "right", left: clampL(a.pt.x + pinGap), top: clampT(a.pt.y - 46) },
      { side: "left", left: clampL(a.pt.x - pinGap - a.w), top: clampT(a.pt.y - 46) },
      { side: "above", left: clampL(a.pt.x - a.w / 2), top: clampT(a.pt.y - a.h - 18) },
      { side: "below", left: clampL(a.pt.x - a.w / 2), top: clampT(a.pt.y + 18) }
    ];
    let best = cands[0];
    let bestScore = Infinity;
    const pinL = a.pt.x - 22;
    const pinT = a.pt.y - 56;
    const pinW = 44;
    const pinH = 58;
    for (let i = 0; i < cands.length; i++) {
      const c = cands[i];
      let overlap = 0;
      for (let k = 0; k < placed.length; k++) {
        const b = placed[k];
        if (b === a || b.left === undefined) continue;
        const ox = Math.min(c.left + a.w, b.left + b.w) - Math.max(c.left, b.left);
        const oy = Math.min(c.top + a.h, b.top + b.h) - Math.max(c.top, b.top);
        if (ox > 0 && oy > 0) overlap += ox * oy;
      }
      const pox = Math.min(c.left + a.w, pinL + pinW) - Math.max(c.left, pinL);
      const poy = Math.min(c.top + a.h, pinT + pinH) - Math.max(c.top, pinT);
      const pinOverlap = pox > 0 && poy > 0 ? pox * poy : 0;
      const dx = Math.max(c.left - a.pt.x, 0, a.pt.x - (c.left + a.w));
      const dy = Math.max(c.top - a.pt.y, 0, a.pt.y - (c.top + a.h));
      const dist = Math.sqrt(dx * dx + dy * dy);
      const score = overlap * 1000 + pinOverlap * 1000 + dist + (c.side === "above" || c.side === "below" ? 10 : 0);
      if (score < bestScore) {
        bestScore = score;
        best = c;
      }
    }
    a.left = best.left;
    a.top = best.top;
    a.el.classList.toggle("side-left", best.side === "left");
    a.el.classList.toggle("side-right", best.side !== "left");
    a.el.style.left = a.left + "px";
    a.el.style.top = a.top + "px";
  });
  positionFavDetail();
  syncFavPinActive();
}

function renderFavDetail() {
  const host = document.getElementById("fav-detail");
  if (!host) return;
  const d = favoritesData();
  const it = favDetailPlace ? d.placeList.filter((x) => x.place.id === favDetailPlace)[0] : null;
  if (!it) {
    favDetailPlace = null;
    host.classList.remove("on");
    host.innerHTML = "";
    const page = document.getElementById("fav-page");
    if (page) page.classList.remove("fav-detail-open");
    syncFavPinActive();
    return;
  }
  host.innerHTML = favDetailHTML(it);
  host.classList.add("on");
  const card = host.querySelector(".fav-detail-card");
  if (card) card.scrollTop = 0;
  positionFavDetail();
}

function positionFavDetail() {
  const card = document.querySelector("#fav-detail .fav-detail-card");
  if (!card) return;
  if (favIsNarrow() || !favMap || !favDetailPlace || !favMarkers[favDetailPlace]) {
    card.style.left = "";
    card.style.top = "";
    return;
  }
  const size = favMap.getSize();
  const pt = favMarkerPoint(favMarkers[favDetailPlace]);
  const cw = card.offsetWidth || 308;
  const ch = card.offsetHeight || 300;
  const sideLeft = pt.x >= size.x * 0.56;
  let left = sideLeft ? pt.x - 40 - cw : pt.x + 40;
  left = Math.max(14, Math.min(size.x - cw - 14, left));
  let top = Math.max(84, Math.min(size.y - ch - 18, pt.y - ch + 36));
  card.style.left = left + "px";
  card.style.top = top + "px";
  card.classList.toggle("side-left", sideLeft);
}

function openFavDetail(placeId) {
  if (!PLACE_INDEX[placeId]) return;
  if (favDrawerOpen && favIsNarrow()) setFavDrawer(false);
  favDetailPlace = placeId;
  const page = document.getElementById("fav-page");
  if (page) page.classList.add("fav-detail-open");
  renderFavDetail();
  syncFavPinActive();
  const marker = favMarkers[placeId];
  if (favMap && marker) {
    const pt = favMap.latLngToContainerPoint(marker.getLatLng());
    const size = favMap.getSize();
    if (pt.x < 0 || pt.y < 0 || pt.x > size.x || pt.y > size.y) {
      favMap.panTo(marker.getLatLng(), { animate: !prefersReduced() });
    }
  }
  positionFavCards();
}

function switchFavDetail(placeId) {
  if (!PLACE_INDEX[placeId] || placeId === favDetailPlace) return;
  const marker = favMarkers[placeId];
  let clustered = false;
  if (marker && favCluster && typeof favCluster.getVisibleParent === "function") {
    try {
      const parent = favCluster.getVisibleParent(marker);
      clustered = !!(parent && parent !== marker);
    } catch (e) {}
  }
  openFavDetail(placeId);
  if (clustered && marker && favCluster && typeof favCluster.zoomToShowLayer === "function") {
    favCluster.zoomToShowLayer(marker, function () {
      setTimeout(function () {
        if (favDetailPlace === placeId) positionFavCards();
      }, 80);
    });
  }
}

function closeFavDetail() {
  favDetailPlace = null;
  const host = document.getElementById("fav-detail");
  if (host) {
    host.classList.remove("on");
    host.innerHTML = "";
  }
  const page = document.getElementById("fav-page");
  if (page) page.classList.remove("fav-detail-open");
  syncFavPinActive();
  positionFavDetail();
}

function setFavDrawer(open) {
  favDrawerOpen = !!open;
  const page = document.getElementById("fav-page");
  if (page) page.classList.toggle("fav-drawer-open", favDrawerOpen);
  if (favDrawerOpen && favIsNarrow() && favDetailPlace) closeFavDetail();
}

function initFavMap(opts) {
  const el = document.getElementById("fav-map");
  if (!el) return;
  if (favMap) {
    try { favMap.remove(); } catch (e) {}
    favMap = null;
  }
  favCluster = null;
  favMarkers = {};
  if (typeof window === "undefined") {
    el.classList.add("fav-map-fallback");
    el.innerHTML = '<div class="fav-map-msg">' + esc(t("travelMapFail")) + "</div>";
    return;
  }
  const Leaf =
    window.L && typeof window.L.map === "function"
      ? window.L
      : window.leaflet && typeof window.leaflet.map === "function"
        ? window.leaflet
        : null;
  if (!Leaf) {
    el.classList.add("fav-map-fallback");
    el.innerHTML = '<div class="fav-map-msg">' + esc(t("travelMapFail")) + "</div>";
    return;
  }
  const d = favoritesData();
  favCityInfo = buildFavCityInfo(d);
  const narrow = favIsNarrow();
  let map;
  try {
    map = Leaf.map(el, {
      center: [24, 4],
      zoom: 2,
      minZoom: 2,
      maxZoom: 11,
      zoomControl: false,
      scrollWheelZoom: true,
      worldCopyJump: true,
      attributionControl: true
    });
  } catch (e) {
    el.classList.add("fav-map-fallback");
    el.innerHTML = '<div class="fav-map-msg">' + esc(t("travelMapFail")) + "</div>";
    return;
  }
  favMap = map;
  if (!narrow && Leaf.control && typeof Leaf.control.zoom === "function") {
    Leaf.control.zoom({ position: "bottomright" }).addTo(map);
  }
  Leaf.tileLayer(WATERCOLOR_TILES, {
    minZoom: 2,
    maxZoom: 12,
    maxNativeZoom: 8,
    opacity: 0.97,
    attribution:
      'Map tiles by <a href="https://stamen.com" target="_blank" rel="noopener">Stamen Design</a>, CC BY 4.0' +
      ' · Data © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors, CC BY-SA'
  }).addTo(map);

  if (opts && opts.keepView) {
    map.setView(opts.keepView.center, opts.keepView.zoom, { animate: false });
  } else if (d.placeList.length === 1) {
    const only = d.placeList[0].place;
    map.setView([only.lat, only.lng], 6, { animate: false });
  } else if (d.placeList.length > 1) {
    const bounds = Leaf.latLngBounds(d.placeList.map((it) => [it.place.lat, it.place.lng]));
    map.fitBounds(bounds, {
      paddingTopLeft: narrow ? [30, 150] : [70, 110],
      paddingBottomRight: narrow ? [30, 190] : [70, 100],
      maxZoom: 6,
      animate: false
    });
  }

  let cluster;
  if (typeof Leaf.markerClusterGroup === "function") {
    cluster = Leaf.markerClusterGroup({
      showCoverageOnHover: false,
      zoomToBoundsOnClick: true,
      spiderfyOnMaxZoom: true,
      spiderfyDistanceMultiplier: 1.5,
      maxClusterRadius: 46,
      animate: !prefersReduced(),
      iconCreateFunction: function (c) {
        let total = 0;
        c.getAllChildMarkers().forEach((m) => {
          total += (m.options && m.options.favCount) || 1;
        });
        return Leaf.divIcon({
          className: "fav-cluster",
          html: '<div class="fav-cluster-inner"><span>' + total + "</span></div>",
          iconSize: [46, 46],
          iconAnchor: [23, 23]
        });
      }
    });
  } else {
    cluster = Leaf.layerGroup();
  }
  favCluster = cluster;
  d.placeList.forEach((it) => {
    const p = it.place;
    const marker = Leaf.marker([p.lat, p.lng], {
      icon: favPinIcon(Leaf, it.works.length),
      favCount: it.works.length,
      favCityKey: p.cityKey || p.city.en,
      title: loc(p.name),
      riseOnHover: true
    });
    marker.bindTooltip(loc(p.name), { direction: "top", offset: [0, -46], className: "fav-tip", opacity: 0.96 });
    marker.on("click", function () { openFavDetail(p.id); });
    cluster.addLayer(marker);
    favMarkers[p.id] = marker;
  });
  if (typeof cluster.addTo === "function") cluster.addTo(map);
  map.on("move zoom", scheduleFavCards);
  map.on("resize", scheduleFavCards);
  map.on("click", function () {
    if (favDetailPlace) closeFavDetail();
  });
  setTimeout(function () {
    if (favMap === map) {
      try { map.invalidateSize(); } catch (e) {}
      positionFavCards();
    }
  }, 80);
  positionFavCards();
}

function scheduleFavCards() {
  if (favCardsTick) return;
  const run = function () {
    favCardsTick = null;
    positionFavCards();
  };
  if (typeof window !== "undefined" && typeof window.requestAnimationFrame === "function") {
    favCardsTick = { raf: true, id: window.requestAnimationFrame(run) };
  } else {
    favCardsTick = { raf: false, id: setTimeout(run, 16) };
  }
}

function renderFavoritesInto(opts) {
  const keepScroll = opts && opts.keepScroll ? window.scrollY || 0 : 0;
  let keepView = null;
  if (opts && opts.keepView && favMap) {
    keepView = saveFavMarkerView(favMap);
  }
  destroyFavMap();
  const app = document.getElementById("app");
  if (!app) return;
  app.innerHTML = renderFavoritesPage();
  initFavMap({ keepView: keepView });
  if (favDetailPlace) renderFavDetail();
  if (keepScroll) window.scrollTo({ top: keepScroll, behavior: "instant" });
  syncFavButtons();
}

function focusPlaceOnMap(placeId) {
  if (!PLACE_INDEX[placeId]) return;
  setFavDrawer(false);
  const marker = favMarkers[placeId];
  if (!favMap || !marker) {
    openFavDetail(placeId);
    return;
  }
  const show = function () {
    if (!favMap || !marker || (typeof favMap.hasLayer === "function" && !favMap.hasLayer(marker))) return;
    favMap.setView(marker.getLatLng(), Math.max(favMap.getZoom(), 6), { animate: !prefersReduced() });
    openFavDetail(placeId);
  };
  if (favCluster && typeof favCluster.zoomToShowLayer === "function") {
    favCluster.zoomToShowLayer(marker, function () { setTimeout(show, 60); });
  } else {
    setTimeout(show, 120);
  }
}

/* ---------------------------------------------------------------------
   Book index page (#/books) — search + artist filter
   --------------------------------------------------------------------- */
let booksFilter = "all";
let booksQuery = "";

function applyBooksFilter() {
  const tokens = booksQuery.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const cards = document.querySelectorAll("[data-bk-card]");
  const shownByGroup = {};
  let shown = 0;
  Array.prototype.forEach.call(cards, (card) => {
    const aid = card.getAttribute("data-bk-artist");
    const hay = card.getAttribute("data-bk-q") || "";
    const okArtist = booksFilter === "all" || booksFilter === aid;
    const okQuery = !tokens.length || tokens.every((tk) => hay.indexOf(tk) !== -1);
    const show = okArtist && okQuery;
    card.hidden = !show;
    if (show) {
      shown++;
      shownByGroup[aid] = (shownByGroup[aid] || 0) + 1;
    }
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-bk-group]"), (g) => {
    g.hidden = !(shownByGroup[g.getAttribute("data-bk-group")] > 0);
  });
  const shownEl = document.querySelector("[data-bk-shown]");
  if (shownEl) shownEl.textContent = tf("booksShown", { n: shown, total: cards.length });
  const empty = document.querySelector("[data-bk-empty]");
  if (empty) empty.hidden = shown !== 0;
  Array.prototype.forEach.call(document.querySelectorAll("[data-bk-filter]"), (chip) => {
    const on = (chip.getAttribute("data-bk-filter") || "all") === booksFilter;
    chip.classList.toggle("on", on);
    chip.setAttribute("aria-pressed", on ? "true" : "false");
  });
}

function bindBooksPage() {
  const input = document.querySelector("[data-bk-search]");
  if (input) {
    input.value = booksQuery;
    input.addEventListener("input", () => {
      booksQuery = input.value;
      applyBooksFilter();
    });
  }
  applyBooksFilter();
}

function renderBooksInto(opts) {
  const keepScroll = opts && opts.keepScroll ? window.scrollY || 0 : 0;
  const app = document.getElementById("app");
  if (!app) return;
  app.innerHTML = renderBooksPage();
  bindBooksPage();
  if (keepScroll) window.scrollTo({ top: keepScroll, behavior: "instant" });
  syncFavButtons();
}

/* ---------------------------------------------------------------------
   Rendering into #app
   --------------------------------------------------------------------- */
function renderCorridorInto() {
  document.getElementById("app").innerHTML = renderCorridor();
  syncTimeline();
  bindCorridorTimeline();
  syncFavButtons();
}
function renderArtistInto() {
  const a = ARTISTS[ARTIST_INDEX[state.artistId]];
  document.getElementById("app").innerHTML = renderArtist(a);
  bindArtistPage();
  syncFavButtons();
}

function updateTitle() {
  const zh = state.lang === "zh";
  let s = zh ? "zooollery — 作品回廊" : "zooollery — The Gallery";
  if (state.view === "artist") {
    const a = ARTISTS[ARTIST_INDEX[state.artistId]];
    if (a) s = loc(a.name) + " — zooollery";
  } else if (state.view === "favorites") {
    s = zh ? "zooollery — 如果我在旅行" : "zooollery — If I Were Travelling";
  } else if (state.view === "books") {
    s = "zooollery — " + t("booksIndexTitle");
  }
  document.title = s;
}

/* ---------------------------------------------------------------------
   Routing
   --------------------------------------------------------------------- */
function parseHash(hash) {
  const raw = String(hash == null ? (typeof location !== "undefined" ? location.hash : "") : hash).replace(/^#/, "");
  const parts = raw.split("?");
  const seg = String(parts[0] || "").split("/").filter(Boolean);
  if (seg[0] === "favorites") {
    return { view: "favorites", artistId: null };
  }
  if (seg[0] === "books") {
    return { view: "books", artistId: null };
  }
  if (seg[0] === "artist" && seg[1] && ARTIST_INDEX[seg[1]] !== undefined) {
    return { view: "artist", artistId: seg[1] };
  }
  let id = null;
  const qs = new URLSearchParams(parts[1] || "");
  const qid = qs.get("artist");
  if (qid && ARTIST_INDEX[qid] !== undefined) id = qid;
  return { view: "corridor", artistId: id };
}

function route() {
  if (state.lb) closeLightbox();
  const r = parseHash();
  if (r.view === "books") {
    destroyFavMap();
    if (state.view !== "books") {
      booksFilter = "all";
      booksQuery = "";
    }
    if (typeof artistObserver !== "undefined" && artistObserver) {
      artistObserver.disconnect();
      artistObserver = null;
    }
    state.view = "books";
    state.artistId = null;
    renderBooksInto();
    window.scrollTo({ top: 0, behavior: "instant" });
    updateTitle();
    return;
  }
  if (r.view === "favorites") {
    if (state.view !== "favorites") {
      favDetailPlace = null;
      favDrawerOpen = false;
    }
    if (typeof artistObserver !== "undefined" && artistObserver) {
      artistObserver.disconnect();
      artistObserver = null;
    }
    state.view = "favorites";
    state.artistId = null;
    renderFavoritesInto();
    window.scrollTo({ top: 0, behavior: "instant" });
    updateTitle();
    return;
  }
  destroyFavMap();
  if (r.view === "artist") {
    state.view = "artist";
    state.artistId = r.artistId;
    renderArtistInto();
    window.scrollTo({ top: 0, behavior: "instant" });
  } else {
    if (typeof artistObserver !== "undefined" && artistObserver) {
      artistObserver.disconnect();
      artistObserver = null;
    }
    state.view = "corridor";
    state.artistId = null;
    if (r.artistId) state.artistIdx = ARTIST_INDEX[r.artistId];
    renderCorridorInto();
    if (r.artistId) {
      scrollToArtist(r.artistId, false);
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
      state.artistIdx = 0;
      syncTimeline();
    }
    syncCorridorFromScroll();
  }
  updateTitle();
}

function go(hash) {
  if (location.hash === hash || (!location.hash && hash === "#/")) {
    route();
  } else {
    location.hash = hash;
  }
}

function toggleLang() {
  state.lang = state.lang === "zh" ? "en" : "zh";
  try { localStorage.setItem(LS_LANG, state.lang); } catch (e) {}
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
  if (state.view === "corridor") {
    const y = window.scrollY || 0;
    renderCorridorInto();
    window.scrollTo({ top: y, behavior: "instant" });
    syncCorridorFromScroll();
  } else if (state.view === "artist") {
    const y = window.scrollY || 0;
    renderArtistInto();
    window.scrollTo({ top: y, behavior: "instant" });
  } else if (state.view === "favorites") {
    const y = window.scrollY || 0;
    renderFavoritesInto({ keepView: true });
    window.scrollTo({ top: y, behavior: "instant" });
  } else if (state.view === "books") {
    renderBooksInto({ keepScroll: true });
  }
  updateTitle();
}

/* ---------------------------------------------------------------------
   Events
   --------------------------------------------------------------------- */
const CLICK_SELECTOR =
  "[data-fav],[data-fav-drawer],[data-fav-drawer-close],[data-fav-scrim],[data-fav-detail-close],[data-fav-detail-switch],[data-fav-card-open]," +
  "[data-map-place],[data-work],[data-artist],[data-go],[data-tl-idx],[data-lang-toggle]," +
  "[data-bk-filter],[data-bk-reset],[data-book-jump]," +
  "[data-lb-close],[data-lb-prev],[data-lb-next],[data-scroll],[data-artist-prev],[data-artist-next]," +
  "[data-auth-open],[data-account-open],[data-auth-close],[data-auth-logout],[data-auth-map]";

function onDocClick(e) {
  if (e.target && e.target.hasAttribute && e.target.hasAttribute("data-auth-backdrop")) {
    closeAuthModal();
    return;
  }
  const tgt = e.target && e.target.closest ? e.target.closest(CLICK_SELECTOR) : null;
  if (!tgt) return;

  if (tgt.hasAttribute("data-auth-open")) {
    e.preventDefault();
    openAuthModal();
    return;
  }
  if (tgt.hasAttribute("data-account-open")) {
    e.preventDefault();
    openAccountModal();
    return;
  }
  if (tgt.hasAttribute("data-auth-close")) {
    e.preventDefault();
    closeAuthModal();
    return;
  }
  if (tgt.hasAttribute("data-auth-logout")) {
    e.preventDefault();
    handleAccountLogout();
    return;
  }
  if (tgt.hasAttribute("data-auth-map")) {
    e.preventDefault();
    goFavoritesFromAccount();
    return;
  }
  if (tgt.hasAttribute("data-fav-drawer")) {
    e.preventDefault();
    setFavDrawer(!favDrawerOpen);
    return;
  }
  if (tgt.hasAttribute("data-fav-drawer-close")) {
    e.preventDefault();
    setFavDrawer(false);
    return;
  }
  if (tgt.hasAttribute("data-fav-scrim")) {
    e.preventDefault();
    setFavDrawer(false);
    closeFavDetail();
    return;
  }
  if (tgt.hasAttribute("data-fav-detail-close")) {
    e.preventDefault();
    closeFavDetail();
    return;
  }
  if (tgt.hasAttribute("data-fav-detail-switch")) {
    e.preventDefault();
    switchFavDetail(tgt.getAttribute("data-fav-detail-switch"));
    return;
  }
  if (tgt.hasAttribute("data-fav-card-open")) {
    e.preventDefault();
    openFavDetail(tgt.getAttribute("data-fav-card-open"));
    return;
  }
  if (tgt.hasAttribute("data-fav")) {
    e.preventDefault();
    toggleFav(tgt.getAttribute("data-fav"));
    return;
  }
  if (tgt.hasAttribute("data-map-place")) {
    e.preventDefault();
    focusPlaceOnMap(tgt.getAttribute("data-map-place"));
    return;
  }
  if (tgt.hasAttribute("data-lb-close")) { closeLightbox(); return; }
  if (tgt.hasAttribute("data-lb-prev")) { stepLightbox(-1); return; }
  if (tgt.hasAttribute("data-lb-next")) { stepLightbox(1); return; }

  if (tgt.hasAttribute("data-work")) {
    e.preventDefault();
    openLightbox(tgt.getAttribute("data-work"));
    return;
  }
  if (tgt.hasAttribute("data-artist")) {
    const id = tgt.getAttribute("data-artist");
    if (state.lb) closeLightbox();
    go("#/artist/" + id);
    return;
  }
  if (tgt.hasAttribute("data-go")) {
    if (state.lb) closeLightbox();
    go(tgt.getAttribute("data-go"));
    return;
  }
  if (tgt.hasAttribute("data-tl-idx")) {
    if (suppressIdxClick) { suppressIdxClick = false; return; }
    corridorSelect(parseInt(tgt.getAttribute("data-tl-idx"), 10));
    return;
  }
  if (tgt.hasAttribute("data-lang-toggle")) { toggleLang(); return; }
  if (tgt.hasAttribute("data-bk-filter")) {
    booksFilter = tgt.getAttribute("data-bk-filter") || "all";
    applyBooksFilter();
    return;
  }
  if (tgt.hasAttribute("data-bk-reset")) {
    booksFilter = "all";
    booksQuery = "";
    const bkInput = document.querySelector("[data-bk-search]");
    if (bkInput) bkInput.value = "";
    applyBooksFilter();
    return;
  }
  if (tgt.hasAttribute("data-book-jump")) {
    const bkEl = document.getElementById(tgt.getAttribute("data-book-jump"));
    if (bkEl) bkEl.scrollIntoView({ behavior: prefersReduced() ? "auto" : "smooth", block: "start" });
    return;
  }
  if (tgt.hasAttribute("data-artist-prev")) { go("#/artist/" + tgt.getAttribute("data-artist-prev")); return; }
  if (tgt.hasAttribute("data-artist-next")) { go("#/artist/" + tgt.getAttribute("data-artist-next")); return; }
  if (tgt.hasAttribute("data-scroll")) {
    const sec = document.getElementById(tgt.getAttribute("data-scroll"));
    if (sec) {
      Array.prototype.forEach.call(document.querySelectorAll(".ap-nav-btn"), (b) => b.classList.toggle("on", b === tgt));
      sec.scrollIntoView({ behavior: prefersReduced() ? "auto" : "smooth", block: "start" });
    }
    return;
  }
}

function onDocSubmit(e) {
  const form = e.target;
  if (form && form.hasAttribute && form.hasAttribute("data-auth-form")) {
    e.preventDefault();
    submitAuthForm(form);
  }
}

function onKeyDown(e) {
  const authRoot = typeof document !== "undefined" ? document.getElementById("auth-root") : null;
  if (authRoot) {
    if (e.key === "Escape") { e.preventDefault(); closeAuthModal(); return; }
    if (e.key === "Tab") { trapAuthFocus(e, authRoot); }
    return;
  }
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  const tag = e.target && e.target.tagName ? e.target.tagName.toUpperCase() : "";
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

  if (state.lb) {
    if (e.key === "Escape") { e.preventDefault(); closeLightbox(); }
    else if (e.key === "ArrowRight") { e.preventDefault(); stepLightbox(1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); stepLightbox(-1); }
    return;
  }
  if (state.view === "favorites") {
    if (e.key === "Escape") {
      if (favDrawerOpen) { e.preventDefault(); setFavDrawer(false); }
      else if (favDetailPlace) { e.preventDefault(); closeFavDetail(); }
    }
    return;
  }
  if (state.view === "corridor") {
    if (e.key === "ArrowRight") { e.preventDefault(); corridorSelect(state.artistIdx + 1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); corridorSelect(state.artistIdx - 1); }
  } else if (state.view === "artist") {
    const cur = ARTIST_INDEX[state.artistId];
    if (cur === undefined) return;
    const n = ARTISTS.length;
    if (e.key === "ArrowRight") { e.preventDefault(); go("#/artist/" + ARTISTS[(cur + 1) % n].id); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); go("#/artist/" + ARTISTS[(cur - 1 + n) % n].id); }
  }
}

let corridorScrollRaf = 0;
function onCorridorScroll() {
  if (state.view !== "corridor" || state.lb || corridorScrollRaf) return;
  corridorScrollRaf = requestAnimationFrame(() => {
    corridorScrollRaf = 0;
    syncCorridorFromScroll();
  });
}

function init() {
  try {
    const saved = localStorage.getItem(LS_LANG);
    if (saved === "zh" || saved === "en") state.lang = saved;
  } catch (e) {}
  state.account = loadAccount();
  state.favs = state.account ? loadFavs() : [];
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
  window.addEventListener("hashchange", route);
  document.addEventListener("click", onDocClick);
  document.addEventListener("keydown", onKeyDown);
  document.addEventListener("submit", onDocSubmit);
  window.addEventListener("scroll", onCorridorScroll, { passive: true });
  window.addEventListener("resize", onCorridorScroll);
  window.addEventListener("storage", function (e) {
    if (e.key === LS_ACCOUNT || e.key === null) {
      state.account = loadAccount();
      state.favs = state.account ? loadFavs() : [];
      refreshAccountUI();
      return;
    }
    const activeKey = state.account ? accountFavKey(state.account.email) : LS_FAVS;
    if (e.key !== activeKey) return;
    state.favs = loadFavs();
    if (state.view === "favorites") renderFavoritesInto({ keepView: true, keepScroll: true });
    else syncFavButtons();
  });
  route();
}

if (typeof document !== "undefined" && typeof window !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
}
