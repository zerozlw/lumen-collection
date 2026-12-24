/* =====================================================================
   拾光集 · LUMEN — app core: state, router, gallery corridor, lightbox
   Classic script (no modules) so the site also works from file://
   ===================================================================== */

const state = {
  lang: "zh",
  view: "corridor", // corridor | artist
  artistIdx: 0,
  artistId: null,
  lb: null // { artistIdx, workIdx } when the lightbox is open
};

const LS_LANG = "lumen-lang";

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
function L(v) {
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
  return L(UI[key]);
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
  return SHORT_NAMES[a.id] ? L(SHORT_NAMES[a.id]) : L(a.name);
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
    '<button class="brand" data-go="#/" aria-label="拾光集 LUMEN">' +
    '<span class="brand-cn">拾光集</span><span class="dot">·</span><span class="brand-en">LUMEN</span></button>'
  );
}
function dlBooksBtn(cls) {
  return '<button class="' + (cls || "link-btn") + '" data-dl-books>' + esc(t("downloadList")) + " ↓</button>";
}

/* ---------------------------------------------------------------------
   Timeline (shared by the gallery corridor)
   --------------------------------------------------------------------- */
function timelineMarkersHTML() {
  return ARTISTS.map((a, i) => {
    const pct = tlPct(a.birthYear);
    return (
      '<button class="tl-marker" data-tl-idx="' + i + '" style="--p:' + pct.toFixed(2) + '" aria-label="' + esc(L(a.name) + " · " + dashYears(a.years)) + '">' +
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
  const media = w.plate
    ? plateSVG(w.plate, L(w.title))
    : '<img src="' + esc(w.img) + '" alt="' + esc(L(w.title)) + '" loading="lazy" decoding="async">';
  const line = w.year + (w.museum ? " · " + L(w.museum) : "");
  return (
    '<button class="work-tile" data-work="' + w.id + '" aria-label="' + esc(L(w.title) + " — " + t("lookCloser")) + '">' +
    '<span class="wt-media">' + media + "</span>" +
    '<span class="wt-meta"><span class="wt-no">' + pad2(i + 1) + "</span>" +
    '<span class="wt-title">' + esc(L(w.title)) + "</span>" +
    '<span class="wt-year">' + esc(line) + "</span></span></button>"
  );
}

function corridorSectionHTML(a, idx) {
  const total = ARTISTS.length;
  const cards = a.works.map((w, i) => corridorCardHTML(w, i)).join("");
  return (
    '<section class="g-sec" id="g-' + esc(a.id) + '" style="--tint:' + a.color + ";--tint-soft:" + hexToRgba(a.color, 0.13) + '">' +
    '<header class="g-head">' +
    '<div class="g-head-main">' +
    '<div class="g-chapter">' + esc(a.no) + " / " + pad2(total) + " · " + esc(L(a.era)) + " · " + esc(other(a.era)) + "</div>" +
    '<h2 class="g-name"><button class="g-name-btn" data-artist="' + a.id + '">' +
    '<span>' + esc(L(a.name)) + '</span><span class="g-alt">' + esc(other(a.name)) + "</span></button></h2>" +
    '<div class="g-meta"><b>' + esc(dashYears(a.years)) + "</b> · " + esc(L(a.place)) + "</div>" +
    "</div>" +
    '<div class="g-head-side">' +
    '<p class="g-epithet">' + esc(L(a.epithet)) + "</p>" +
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
    '<div class="topbar-right">' + dlBooksBtn() + langBtn() + "</div></header>" +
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
  track.setAttribute("aria-valuetext", L(a.name) + " · " + dashYears(a.years));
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
    ? plateSVG(w.plate, L(w.title))
    : '<img src="' + esc(w.img) + '" alt="' + esc(L(w.title)) + '" draggable="false">';
  const rows =
    "<dt>" + esc(t("year")) + "</dt><dd>" + esc(w.year) + "</dd>" +
    "<dt>" + esc(t("medium")) + "</dt><dd>" + esc(L(w.medium)) + "</dd>" +
    (w.museum ? "<dt>" + esc(t("collection")) + "</dt><dd>" + esc(L(w.museum)) + "</dd>" : "");
  let actions = "";
  if (w.link) {
    actions += '<a class="btn-outline" href="' + esc(w.link) + '" target="_blank" rel="noopener">' + esc(t("viewAtMuseum")) + " ↗</a>";
  }
  actions += '<button class="btn-ghost" data-artist="' + a.id + '">' + esc(t("enterArtist")) + " →</button>";

  return (
    '<div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="' + esc(L(w.title)) + '">' +
    '<button class="lb-close" data-lb-close aria-label="' + esc(t("close")) + '">×</button>' +
    '<div class="lb-left">' +
    '<div class="lb-media' + (w.plate ? " plate-holder" : "") + '" data-lb-media>' + media + "</div>" +
    '<div class="lb-zoomhint">' + esc(t("zoomHint")) + "</div>" +
    "</div>" +
    '<div class="lb-right">' +
    '<div class="lb-eyebrow">' + esc(L(a.name)) + " · " + esc(L(a.era)) + "</div>" +
    '<h2 class="lb-title">' + esc(L(w.title)) + "</h2>" +
    '<p class="lb-alt">' + esc(other(w.title)) + "</p>" +
    '<div class="lb-year">' + esc(w.year) + "</div>" +
    '<dl class="lb-placard">' + rows + "</dl>" +
    (w.note ? '<p class="lb-note">' + esc(L(w.note)) + "</p>" : "") +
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
  a.download = "lumen-reading-list-" + lang + ".md";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1200);
}

/* ---------------------------------------------------------------------
   Rendering into #app
   --------------------------------------------------------------------- */
function renderCorridorInto() {
  document.getElementById("app").innerHTML = renderCorridor();
  syncTimeline();
  bindCorridorTimeline();
}
function renderArtistInto() {
  const a = ARTISTS[ARTIST_INDEX[state.artistId]];
  document.getElementById("app").innerHTML = renderArtist(a);
  bindArtistPage();
}

function updateTitle() {
  const zh = state.lang === "zh";
  let s = zh ? "拾光集 · LUMEN — 作品回廊" : "拾光集 · LUMEN — The Gallery";
  if (state.view === "artist") {
    const a = ARTISTS[ARTIST_INDEX[state.artistId]];
    if (a) s = L(a.name) + " — 拾光集 · LUMEN";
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
  if (r.view === "artist") {
    state.view = "artist";
    state.artistId = r.artistId;
    renderArtistInto();
    window.scrollTo({ top: 0, behavior: "instant" });
  } else {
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
  }
  updateTitle();
}

/* ---------------------------------------------------------------------
   Events
   --------------------------------------------------------------------- */
const CLICK_SELECTOR =
  "[data-work],[data-artist],[data-go],[data-tl-idx],[data-lang-toggle],[data-dl-books]," +
  "[data-lb-close],[data-lb-prev],[data-lb-next],[data-scroll],[data-artist-prev],[data-artist-next]";

function onDocClick(e) {
  const tgt = e.target && e.target.closest ? e.target.closest(CLICK_SELECTOR) : null;
  if (!tgt) return;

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
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
  window.addEventListener("hashchange", route);
  document.addEventListener("click", onDocClick);
  document.addEventListener("keydown", onKeyDown);
  window.addEventListener("scroll", onCorridorScroll, { passive: true });
  window.addEventListener("resize", onCorridorScroll);
  route();
}

if (typeof document !== "undefined" && typeof window !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
}
