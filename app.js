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
  favs: [] // work ids, persisted in localStorage
};

const LS_LANG = "lumen-lang";
const LS_FAVS = "zooollery-favs";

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
  hockney: { zh: "霍克尼", en: "Hockney" }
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
function dlBooksBtn(cls) {
  return '<button class="' + (cls || "link-btn") + '" data-dl-books>' + esc(t("downloadList")) + " ↓</button>";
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

/* ---------------------------------------------------------------------
   Favourites (localStorage) — collected works & their places
   --------------------------------------------------------------------- */
const PLACE_INDEX = {};
PLACES.forEach((p) => { PLACE_INDEX[p.id] = p; });

function loadFavs() {
  try {
    if (typeof localStorage === "undefined") return [];
    const raw = localStorage.getItem(LS_FAVS);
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
function saveFavs() {
  try {
    if (typeof localStorage !== "undefined") localStorage.setItem(LS_FAVS, JSON.stringify(state.favs));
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

function corridorSectionHTML(a, idx) {
  const total = ARTISTS.length;
  const cards = a.works.map((w, i) => corridorCardHTML(w, i)).join("");
  return (
    '<section class="g-sec" id="g-' + esc(a.id) + '" style="--tint:' + a.color + ";--tint-soft:" + hexToRgba(a.color, 0.13) + '">' +
    '<header class="g-head">' +
    '<div class="g-head-main">' +
    '<div class="g-chapter">' + esc(a.no) + " / " + pad2(total) + " · " + esc(loc(a.era)) + " · " + esc(other(a.era)) + "</div>" +
    '<h2 class="g-name"><button class="g-name-btn" data-artist="' + a.id + '">' +
    '<span>' + esc(loc(a.name)) + '</span><span class="g-alt">' + esc(other(a.name)) + "</span></button></h2>" +
    '<div class="g-meta"><b>' + esc(dashYears(a.years)) + "</b> · " + esc(loc(a.place)) + "</div>" +
    "</div>" +
    '<div class="g-head-side">' +
    '<p class="g-epithet">' + esc(loc(a.epithet)) + "</p>" +
    '<button class="btn-outline" data-artist="' + a.id + '">' + esc(t("enterArtist")) + " <span>→</span></button>" +
    "</div></header>" +
    '<div class="g-wall">' + cards + "</div>" +
    "</section>"
  );
}

function renderCorridor() {
  const a0 = ARTISTS[0];
  return (
    '<div class="corridor" id="corridor" style="--tint:' + a0.color + ";--tint-soft:" + hexToRgba(a0.color, 0.13) + '">' +
    '<header class="topbar">' + brandBtn() +
    '<div class="topbar-right">' + dlBooksBtn() + favNavBtn() + langBtn() + "</div></header>" +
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
    '<p class="lb-alt">' + esc(other(w.title)) + "</p>" +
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
   Reading list download
   --------------------------------------------------------------------- */
function downloadReadingList() {
  const lang = state.lang;
  const md = buildReadingList(lang);
  const blob = new Blob(["﻿" + md], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "zooollery-reading-list-" + lang + ".md";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1200);
}

/* ---------------------------------------------------------------------
   «如果我在旅行» — favourites page & watercolour map
   --------------------------------------------------------------------- */
const WATERCOLOR_TILES = "https://cdn.jsdelivr.net/gh/freetiler/watercolor@main/tiles/{z}/{x}/{y}.jpg";
let favMap = null;
let favCluster = null;
let favMarkers = {};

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
    '<div class="fav-venue-info">' +
    '<div class="fav-venue-city">' + esc(loc(p.city)) + "</div>" +
    '<h3 class="fav-venue-name">' + esc(loc(p.name)) + "</h3>" +
    '<p class="fav-venue-addr"><span class="fav-addr-k">' + esc(t("travelAddress")) + "</span>" + esc(loc(p.address)) + "</p>" +
    '<div class="fav-venue-actions">' +
    '<button class="fav-map-jump" data-map-place="' + esc(p.id) + '">' + esc(t("travelMapJump")) + " ↗</button>" +
    (p.link
      ? '<a class="fav-venue-link" href="' + esc(p.link) + '" target="_blank" rel="noopener">' + esc(t("museumSite")) + " ↗</a>"
      : "") +
    "</div></div>" +
    '<div class="fav-venue-works">' +
    '<div class="fav-venue-works-k">' + esc(t("travelWorksHere")) + "</div>" +
    '<div class="fav-works">' + it.works.map((ref) => favWorkItemHTML(ref, true)).join("") + "</div>" +
    "</div></article>"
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

function favEmptyHTML() {
  return (
    '<div class="fav-empty">' +
    heartSVG("fav-empty-ico") +
    '<h2 class="fav-empty-title">' + esc(t("travelEmptyTitle")) + "</h2>" +
    '<p class="fav-empty-body">' + esc(t("travelEmptyBody")) + "</p>" +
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
  const d = favoritesData();
  const empty = d.entries.length === 0;
  const stats = tf("travelStats", { n: d.entries.length, c: d.cities.length, p: d.placeList.length });
  const groups = d.cities.map((c, i) => favCityHTML(c, i)).join("");
  const privateBlock = d.unlocated.length
    ? '<section class="fav-private"><div class="fav-private-card">' +
      '<div class="fav-private-k">' + esc(t("travelPrivateTag")) + "</div>" +
      '<h2 class="fav-private-title">' + esc(t("travelPrivateTitle")) + "</h2>" +
      '<p class="fav-private-body">' + esc(t("travelPrivateBody")) + "</p>" +
      '<div class="fav-works fav-works-grid">' + d.unlocated.map((ref) => favWorkItemHTML(ref, true)).join("") + "</div>" +
      "</div></section>"
    : "";
  return (
    '<div class="fav-page" id="fav-page">' +
    '<header class="topbar">' + brandBtn() +
    '<div class="topbar-right">' +
    '<button class="ap-back fav-back" data-go="#/">← ' + esc(t("backTimeline")) + "</button>" +
    langBtn() +
    "</div></header>" +
    '<main class="fav-main">' +
    '<section class="fav-hero">' +
    '<div class="fav-eyebrow">' + esc(t("travelEyebrow")) + "</div>" +
    '<h1 class="fav-title">' + esc(t("travelTitle")) + "</h1>" +
    '<p class="fav-sub">' + esc(t("travelSub")) + "</p>" +
    '<div class="fav-stats">' + esc(empty ? t("travelStoredNote") : stats) + "</div>" +
    "</section>" +
    '<section class="fav-map-sec">' +
    '<div class="fav-map-frame">' +
    '<div class="fav-map" id="fav-map" role="img" aria-label="' + esc(t("travelMapAria")) + '"></div>' +
    (empty ? "" : '<div class="fav-map-legend">' + pinMiniHTML() + "<span>" + esc(t("travelLegend")) + "</span></div>") +
    (empty ? favEmptyHTML() : "") +
    "</div>" +
    '<div class="fav-map-foot"><span>' + esc(t("travelMapHint")) + "</span><span>" + esc(t("travelStoredNote")) + "</span></div>" +
    "</section>" +
    groups +
    privateBlock +
    "</main>" +
    '<footer class="fav-foot"><p>' + esc(t("travelMapCredit")) + "</p><p>" + esc(t("credits")) + "</p></footer>" +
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
  let map;
  try {
    map = Leaf.map(el, {
      center: [24, 4],
      zoom: 2,
      minZoom: 2,
      maxZoom: 11,
      zoomControl: true,
      scrollWheelZoom: false,
      worldCopyJump: true,
      attributionControl: true
    });
  } catch (e) {
    el.classList.add("fav-map-fallback");
    el.innerHTML = '<div class="fav-map-msg">' + esc(t("travelMapFail")) + "</div>";
    return;
  }
  favMap = map;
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
    map.fitBounds(bounds, { padding: [46, 46], maxZoom: 6, animate: false });
  }

  let cluster;
  if (typeof Leaf.markerClusterGroup === "function") {
    cluster = Leaf.markerClusterGroup({
      showCoverageOnHover: false,
      zoomToBoundsOnClick: true,
      spiderfyOnMaxZoom: true,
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
      title: loc(p.name),
      riseOnHover: true
    });
    marker.bindTooltip(loc(p.name), { direction: "top", offset: [0, -46], className: "fav-tip", opacity: 0.96 });
    marker.bindPopup(favPopupHTML(p, it.works), { maxWidth: 300, minWidth: 232, className: "fav-popup", autoPanPadding: [26, 26] });
    cluster.addLayer(marker);
    favMarkers[p.id] = marker;
  });
  if (typeof cluster.addTo === "function") cluster.addTo(map);
  setTimeout(function () {
    if (favMap === map) {
      try { map.invalidateSize(); } catch (e) {}
    }
  }, 80);
}

function renderFavoritesInto(opts) {
  const keepScroll = opts && opts.keepScroll ? window.scrollY || 0 : 0;
  let keepView = null;
  if (opts && opts.keepView && favMap) {
    try {
      const c = favMap.getCenter();
      keepView = { center: [c.lat, c.lng], zoom: favMap.getZoom() };
    } catch (e) {}
  }
  destroyFavMap();
  const app = document.getElementById("app");
  if (!app) return;
  app.innerHTML = renderFavoritesPage();
  initFavMap({ keepView: keepView });
  if (keepScroll) window.scrollTo({ top: keepScroll, behavior: "instant" });
  syncFavButtons();
}

function focusPlaceOnMap(placeId) {
  const el = document.getElementById("fav-map");
  const frame = el && el.closest ? el.closest(".fav-map-frame") : el;
  const marker = favMarkers[placeId];
  if (frame) frame.scrollIntoView({ behavior: prefersReduced() ? "auto" : "smooth", block: "center" });
  if (!favMap || !marker) return;
  const show = function () {
    if (!favMap || !marker || !favMap.hasLayer(marker)) return;
    favMap.setView(marker.getLatLng(), Math.max(favMap.getZoom(), 7), { animate: !prefersReduced() });
    marker.openPopup();
  };
  if (favCluster && typeof favCluster.zoomToShowLayer === "function") {
    favCluster.zoomToShowLayer(marker, function () { setTimeout(show, 40); });
  } else {
    setTimeout(show, 220);
  }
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
  if (r.view === "favorites") {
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
  }
  updateTitle();
}

/* ---------------------------------------------------------------------
   Events
   --------------------------------------------------------------------- */
const CLICK_SELECTOR =
  "[data-fav],[data-map-place],[data-work],[data-artist],[data-go],[data-tl-idx],[data-lang-toggle],[data-dl-books]," +
  "[data-lb-close],[data-lb-prev],[data-lb-next],[data-scroll],[data-artist-prev],[data-artist-next]";

function onDocClick(e) {
  const tgt = e.target && e.target.closest ? e.target.closest(CLICK_SELECTOR) : null;
  if (!tgt) return;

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
  if (tgt.hasAttribute("data-dl-books")) { downloadReadingList(); return; }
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

function onKeyDown(e) {
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  const tag = e.target && e.target.tagName ? e.target.tagName.toUpperCase() : "";
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

  if (state.lb) {
    if (e.key === "Escape") { e.preventDefault(); closeLightbox(); }
    else if (e.key === "ArrowRight") { e.preventDefault(); stepLightbox(1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); stepLightbox(-1); }
    return;
  }
  if (state.view === "corridor") {
    if (e.key === "ArrowRight") { e.preventDefault(); corridorSelect(state.artistIdx + 1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); corridorSelect(state.artistIdx - 1); }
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
  state.favs = loadFavs();
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
  window.addEventListener("hashchange", route);
  document.addEventListener("click", onDocClick);
  document.addEventListener("keydown", onKeyDown);
  window.addEventListener("scroll", onCorridorScroll, { passive: true });
  window.addEventListener("resize", onCorridorScroll);
  window.addEventListener("storage", function (e) {
    if (e.key !== LS_FAVS) return;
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
