/* =====================================================================
   拾光集 · LUMEN — artist page renderer + reading-list builder
   (depends on globals from data.js / plates.js / app.js at call time)
   ===================================================================== */

const AP_SECTIONS = [
  { id: "chron", rn: "I", ui: "secChron", sub: "secChronSub" },
  { id: "phases", rn: "II", ui: "secPhases", sub: "secPhasesSub" },
  { id: "works", rn: "III", ui: "secWorks", sub: "secWorksSub" },
  { id: "museums", rn: "IV", ui: "secMuseums", sub: "secMuseumsSub" },
  { id: "books", rn: "V", ui: "secBooks", sub: "secBooksSub" },
  { id: "note", rn: "VI", ui: "secNote", sub: "secNoteSub" }
];

function yearsDash(a) {
  return String(a.years || "").replace(/\s*—\s*/g, "–");
}

function bookQuery(book) {
  return typeof book.title === "string" ? book.title : book.title.en || book.title.zh || "";
}

function bookSearchLinks(book) {
  const q = encodeURIComponent(bookQuery(book));
  return {
    google: "https://www.google.com/search?tbm=bks&q=" + q,
    douban: "https://search.douban.com/book/subject_search?search_text=" + q
  };
}

function apSecHead(rn, key, subKey) {
  return (
    '<div class="ap-sec-head"><span class="ap-sec-no">' + rn + "</span>" +
    '<h2 class="ap-sec-title">' + esc(t(key)) + "</h2>" +
    '<span class="ap-sec-sub">' + esc(t(subKey)) + "</span></div>"
  );
}

function renderArtist(a) {
  const idx = ARTIST_INDEX[a.id];
  const total = ARTISTS.length;
  const prev = ARTISTS[(idx - 1 + total) % total];
  const next = ARTISTS[(idx + 1) % total];
  const wIndex = {};
  a.works.forEach((w) => (wIndex[w.id] = w));

  /* ---------- hero ---------- */
  let hero =
    '<section class="ap-hero">' +
    '<div class="ap-giant" aria-hidden="true">' + esc(a.no) + "</div>" +
    '<div class="ap-hero-text">' +
    '<div class="ap-eyebrow">' + esc(L(a.era)) + " · " + esc(other(a.era)) + " · " + esc(L(a.place)) + "</div>" +
    '<h1 class="ap-name">' + esc(L(a.name)) + "</h1>" +
    '<p class="ap-alt">' + esc(other(a.name)) + "</p>" +
    '<div class="ap-meta"><b>' + esc(yearsDash(a)) + "</b> · " + esc(L(a.full)) + "</div>" +
    '<p class="ap-epithet">' + esc(L(a.epithet)) + "</p>" +
    '<p class="ap-intro">' + esc(L(a.intro)) + "</p>";
  if (a.quote) {
    hero +=
      '<figure class="ap-quote"><blockquote>' + esc(L(a.quote.text)) + "</blockquote>" +
      "<cite>— " + esc(L(a.quote.by)) + "</cite></figure>";
  }
  hero +=
    "</div>" +
    '<figure class="ap-portrait">' +
    '<div class="ap-arch"><img src="' + esc(a.portrait) + '" alt="' + esc(L(a.name) + " — " + t("profile")) + '"></div>' +
    "<figcaption><b>" + esc(t("profile")) + " · " + esc(L(a.name)) + "</b>" + esc(L(a.portraitNote) || "") + "</figcaption>" +
    "</figure>" +
    "</section>";

  /* ---------- sticky nav ---------- */
  const nav =
    '<nav class="ap-nav" aria-label="Sections"><div class="ap-nav-inner">' +
    AP_SECTIONS.map(
      (s) =>
        '<button class="ap-nav-btn" data-scroll="sec-' + s.id + '"><span class="rn">' + s.rn + "</span>" + esc(t(s.ui)) + "</button>"
    ).join("") +
    "</div></nav>";

  /* ---------- I · chronicle ---------- */
  const chron =
    '<section class="ap-sec" id="sec-chron">' + apSecHead("I", "secChron", "secChronSub") +
    '<div class="chr">' +
    a.timeline
      .map(
        (it) =>
          '<div class="chr-item"><div class="chr-y">' + esc(it.y) + "</div>" +
          '<h3 class="chr-t">' + esc(L(it.t)) + "</h3>" +
          '<p class="chr-d">' + esc(L(it.d)) + "</p></div>"
      )
      .join("") +
    "</div></section>";

  /* ---------- II · phases ---------- */
  const phases =
    '<section class="ap-sec" id="sec-phases">' + apSecHead("II", "secPhases", "secPhasesSub") +
    '<div class="phases">' +
    a.phases
      .map((p) => {
        const thumbs = p.works
          .map((wid) => {
            const w = wIndex[wid];
            if (!w) return "";
            const thumb = w.plate
              ? plateSVG(w.plate, L(w.title), "pt-img")
              : '<img class="pt-img" src="' + esc(w.img) + '" alt="" loading="lazy" decoding="async">';
            return '<button class="phase-thumb" data-work="' + w.id + '">' + thumb + '<span class="pt-name">' + esc(L(w.title)) + "</span></button>";
          })
          .join("");
        return (
          '<article class="phase">' +
          '<div class="phase-no">' + esc(p.no) + '<span class="phase-years">' + esc(p.years) + "</span></div>" +
          "<div>" +
          '<h3 class="phase-name">' + esc(L(p.name)) + "</h3>" +
          '<p class="phase-text">' + esc(L(p.text)) + "</p>" +
          '<div class="phase-thumbs">' + thumbs + "</div>" +
          "</div></article>"
        );
      })
      .join("") +
    "</div></section>";

  /* ---------- III · masterworks ---------- */
  const works =
    '<section class="ap-sec" id="sec-works">' + apSecHead("III", "secWorks", "secWorksSub") +
    '<div class="works">' +
    a.works
      .map((w, i) => {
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
      })
      .join("") +
    "</div></section>";

  /* ---------- IV · museums ---------- */
  const museums =
    '<section class="ap-sec" id="sec-museums">' + apSecHead("IV", "secMuseums", "secMuseumsSub") +
    '<div class="museums">' +
    a.museums
      .map((m) => {
        const link = m.link
          ? '<a class="museum-link" href="' + esc(m.link) + '" target="_blank" rel="noopener">' + esc(t("museumSite")) + " ↗</a>"
          : '<span class="museum-link off" aria-hidden="true">—</span>';
        return (
          '<div class="museum"><div class="museum-name">' + esc(L(m.name)) +
          '<span class="museum-city">' + esc(L(m.city)) + "</span></div>" +
          '<p class="museum-text">' + esc(L(m.text)) + "</p>" + link + "</div>"
        );
      })
      .join("") +
    "</div></section>";

  /* ---------- V · books ---------- */
  const books =
    '<section class="ap-sec" id="sec-books">' + apSecHead("V", "secBooks", "secBooksSub") +
    '<div class="books">' +
    a.books
      .map((b, i) => {
        const links = bookSearchLinks(b);
        const title = state.lang === "zh" ? "《" + L(b.title) + "》" : L(b.title);
        const by = [b.author, b.publisher, b.year].filter(Boolean).join(" · ");
        return (
          '<div class="book"><div class="book-no">' + pad2(i + 1) + "</div>" +
          "<div>" +
          '<h3 class="book-title">' + esc(title) + "</h3>" +
          '<div class="book-by">' + esc(by) + "</div>" +
          '<p class="book-note">' + esc(L(b.note)) + "</p>" +
          "</div>" +
          '<div class="book-links">' +
          '<a class="book-link" href="' + links.google + '" target="_blank" rel="noopener">' + esc(t("bookGoogle")) + " ↗</a>" +
          (state.lang === "zh"
            ? '<a class="book-link" href="' + links.douban + '" target="_blank" rel="noopener">' + esc(t("bookDouban")) + " ↗</a>"
            : "") +
          "</div></div>"
        );
      })
      .join("") +
    "</div>" +
    '<div class="books-foot"><p>' + esc(t("booksFoot")) + "</p>" +
    '<button class="btn-dark" data-dl-books>' + esc(t("downloadList")) + " ↓</button></div>" +
    "</section>";

  /* ---------- VI · collector's note ---------- */
  const note =
    '<section class="ap-sec" id="sec-note">' + apSecHead("VI", "secNote", "secNoteSub") +
    '<div class="note-wrap"><div class="note-card"><p>' + esc(L(a.note)) + "</p>" +
    '<div class="note-sign">' + esc(t("noteSign")) + "</div></div></div></section>";

  /* ---------- prev / next ---------- */
  const end =
    '<div class="ap-end">' +
    '<button class="ap-next-btn prev" data-artist-prev="' + prev.id + '">' +
    '<span class="k">← ' + esc(t("prevArtist")) + "</span>" +
    '<span class="n">' + esc(L(prev.name)) + "</span>" +
    '<span class="e">' + esc(other(prev.name)) + " · " + esc(yearsDash(prev)) + "</span></button>" +
    '<button class="ap-next-btn next" data-artist-next="' + next.id + '">' +
    '<span class="k">' + esc(t("nextArtist")) + " →</span>" +
    '<span class="n">' + esc(L(next.name)) + "</span>" +
    '<span class="e">' + esc(other(next.name)) + " · " + esc(yearsDash(next)) + "</span></button>" +
    "</div>";

  const foot = '<div class="ap-foot">' + esc(t("credits")) + "</div>";

  return (
    '<div class="ap" style="--tint:' + a.color + ";--tint-soft:" + hexToRgba(a.color, 0.13) + '">' +
    '<header class="topbar">' +
    '<button class="ap-back" data-go="#/?artist=' + a.id + '">← ' + esc(t("backTimeline")) + "</button>" +
    '<span class="topbar-note">' + esc(a.no) + " / " + pad2(total) + "</span>" +
    '<div class="topbar-right">' + langBtn() + "</div>" +
    "</header>" +
    hero + nav + chron + phases + works + museums + books + note + end + foot +
    "</div>"
  );
}

/* ---------------------------------------------------------------------
   Reading list (Markdown) — used for download and the static file
   --------------------------------------------------------------------- */
function buildReadingList(lang) {
  const pick = (v) => (typeof v === "string" ? v : (v && (v[lang] || v.zh || v.en)) || "");
  const isZh = lang === "zh";
  const yrs = ARTISTS.map((a) => a.birthYear);
  const span = Math.max.apply(null, yrs) - Math.min.apply(null, yrs);
  const lines = [];
  lines.push(isZh ? "# 拾光集 · LUMEN — 推荐书单" : "# 拾光集 · LUMEN — Recommended Reading");
  lines.push("");
  lines.push(
    isZh
      ? "> " + ARTISTS.length + " 位艺术家 · " + span + " 年 · 私人收藏的延伸书桌"
      : "> " + ARTISTS.length + " artists · " + span + " years · the reading desk beside a private collection"
  );
  lines.push("");
  ARTISTS.forEach((a) => {
    const nameOther = isZh ? a.name.en : a.name.zh;
    lines.push("## " + a.no + " · " + pick(a.name) + " " + nameOther + "（" + a.years + "）");
    lines.push("");
    lines.push((isZh ? "全名 / Full name: " : "Full name / 全名: ") + pick(a.full));
    lines.push((isZh ? "生卒 / Dates: " : "Dates / 生卒: ") + a.years + " · " + pick(a.place));
    lines.push((isZh ? "收藏理由 / " : "Why collected / ") + pick(a.epithet));
    lines.push("");
    a.books.forEach((b, i) => {
      const links = bookSearchLinks(b);
      lines.push("### " + (i + 1) + ". " + pick(b.title));
      lines.push("");
      lines.push("- " + (isZh ? "作者" : "Author") + ": " + b.author);
      if (b.publisher || b.year) {
        lines.push("- " + (isZh ? "出版" : "Published") + ": " + [b.publisher, b.year].filter(Boolean).join(", "));
      }
      lines.push("- " + (isZh ? "简介" : "Note") + ": " + pick(b.note));
      lines.push("- Google Books: " + links.google);
      lines.push("- " + (isZh ? "豆瓣" : "Douban") + ": " + links.douban);
      lines.push("");
    });
  });
  lines.push("---");
  lines.push(
    isZh
      ? "外链为搜索页；书目以原版书名为准，中译名仅供参考。图像来源 Wikimedia Commons / Wikipedia；霍克尼作品为原创色彩示意，不复制原作。本站为个人非商业收藏。"
      : "Links are searches; titles follow the original editions. Images via Wikimedia Commons / Wikipedia; Hockney works are original colour studies, not copies. A personal, non-commercial collection."
  );
  lines.push("");
  return lines.join("\n");
}

/* ---------------------------------------------------------------------
   Scroll-spy for the sticky section nav
   --------------------------------------------------------------------- */
let artistObserver = null;

function bindArtistPage() {
  if (artistObserver) {
    artistObserver.disconnect();
    artistObserver = null;
  }
  const btns = Array.prototype.slice.call(document.querySelectorAll(".ap-nav-btn"));
  const secs = btns.map((b) => document.getElementById(b.getAttribute("data-scroll"))).filter(Boolean);
  if (!secs.length) return;
  const setOn = (id) => btns.forEach((b) => b.classList.toggle("on", b.getAttribute("data-scroll") === id));
  setOn(secs[0].id);
  if (typeof IntersectionObserver === "undefined") return;
  const seen = {};
  artistObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        seen[en.target.id] = en.isIntersecting;
      });
      let current = null;
      for (let i = 0; i < secs.length; i++) {
        if (seen[secs[i].id]) {
          current = secs[i].id;
          break;
        }
      }
      if (current) setOn(current);
    },
    { rootMargin: "-28% 0px -60% 0px", threshold: 0 }
  );
  secs.forEach((s) => artistObserver.observe(s));
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { renderArtist, buildReadingList, bindArtistPage, bookSearchLinks };
}