/* =====================================================================
   zooollery — artist page renderer + reading-list builder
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

function bookCoverAlt(b) {
  return tf("booksCoverAlt", { t: loc(b.title) });
}

function bookTitleText(b) {
  return state.lang === "zh" ? "《" + loc(b.title) + "》" : loc(b.title);
}

function bookCoverHTML(b, cls) {
  if (!b.cover) return "";
  return (
    '<figure class="' + (cls || "book-cover") + '">' +
    '<img src="' + esc(b.cover) + '" alt="' + esc(bookCoverAlt(b)) + '" loading="lazy" decoding="async">' +
    "</figure>"
  );
}

function bookLinksHTML(b, cls) {
  const links = bookSearchLinks(b);
  return (
    '<div class="' + (cls || "book-links") + '">' +
    '<a class="book-link" href="' + links.google + '" target="_blank" rel="noopener">' + esc(t("bookGoogle")) + " ↗</a>" +
    (state.lang === "zh"
      ? '<a class="book-link" href="' + links.douban + '" target="_blank" rel="noopener">' + esc(t("bookDouban")) + " ↗</a>"
      : "") +
    "</div>"
  );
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
    '<div class="ap-eyebrow">' + esc(loc(a.era)) + " · " + esc(loc(a.place)) + "</div>" +
    '<h1 class="ap-name">' + esc(loc(a.name)) + "</h1>" +
    '<div class="ap-meta"><b>' + esc(yearsDash(a)) + "</b> · " + esc(loc(a.full)) + "</div>" +
    '<p class="ap-epithet">' + esc(loc(a.epithet)) + "</p>" +
    '<p class="ap-intro">' + esc(loc(a.intro)) + "</p>";
  if (a.quote) {
    hero +=
      '<figure class="ap-quote"><blockquote>' + esc(loc(a.quote.text)) + "</blockquote>" +
      "<cite>— " + esc(loc(a.quote.by)) + "</cite></figure>";
  }
  hero +=
    "</div>" +
    '<figure class="ap-portrait">' +
    '<div class="ap-arch"><img src="' + esc(a.portrait) + '" alt="' + esc(loc(a.name) + " — " + t("profile")) + '"></div>' +
    "<figcaption><b>" + esc(t("profile")) + " · " + esc(loc(a.name)) + "</b>" + esc(loc(a.portraitNote) || "") + "</figcaption>" +
    "</figure>" +
    "</section>";

  /* ---------- room switcher + sticky nav ---------- */
  const roomChips = ARTISTS.map(
    (x) =>
      '<button class="ap-room-chip' + (x.id === a.id ? " on" : "") + '" data-artist="' + x.id + '"' +
      (x.id === a.id ? ' aria-current="true"' : "") + ">" +
      '<span class="rn">' + esc(x.no) + '</span><span class="nm">' + esc(loc(x.name)) + "</span></button>"
  ).join("");
  const rooms =
    '<div class="ap-rooms" role="navigation" aria-label="' + esc(t("roomSwitch")) + '">' +
    '<button class="ap-room-arrow" data-artist-prev="' + prev.id + '" aria-label="' + esc(t("roomSwitchPrev")) + '" title="' + esc(t("roomSwitchPrev")) + '">←</button>' +
    '<div class="ap-room-list">' + roomChips + "</div>" +
    '<button class="ap-room-arrow" data-artist-next="' + next.id + '" aria-label="' + esc(t("roomSwitchNext")) + '" title="' + esc(t("roomSwitchNext")) + '">→</button>' +
    "</div>";
  const nav =
    '<nav class="ap-nav" aria-label="Sections"><div class="ap-nav-inner">' +
    AP_SECTIONS.map(
      (s) =>
        '<button class="ap-nav-btn" data-scroll="sec-' + s.id + '"><span class="rn">' + s.rn + "</span>" + esc(t(s.ui)) + "</button>"
    ).join("") +
    "</div></nav>";
  const sticky = '<div class="ap-sticky">' + rooms + nav + "</div>";

  /* ---------- I · chronicle ---------- */
  const chron =
    '<section class="ap-sec" id="sec-chron">' + apSecHead("I", "secChron", "secChronSub") +
    '<div class="chr">' +
    a.timeline
      .map(
        (it) =>
          '<div class="chr-item"><div class="chr-y">' + esc(it.y) + "</div>" +
          '<h3 class="chr-t">' + esc(loc(it.t)) + "</h3>" +
          '<p class="chr-d">' + esc(loc(it.d)) + "</p></div>"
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
              ? plateSVG(w.plate, loc(w.title), "pt-img")
              : '<img class="pt-img" src="' + esc(w.img) + '" alt="" loading="lazy" decoding="async">';
            return '<button class="phase-thumb" data-work="' + w.id + '">' + thumb + '<span class="pt-name">' + esc(loc(w.title)) + "</span></button>";
          })
          .join("");
        return (
          '<article class="phase">' +
          '<div class="phase-no">' + esc(p.no) + '<span class="phase-years">' + esc(p.years) + "</span></div>" +
          "<div>" +
          '<h3 class="phase-name">' + esc(loc(p.name)) + "</h3>" +
          '<p class="phase-text">' + esc(loc(p.text)) + "</p>" +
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
    a.works.slice(0, WORKS_MAX).map((w, i) => workCardHTML(w, i)).join("") +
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
          '<div class="museum"><div class="museum-name">' + esc(loc(m.name)) +
          '<span class="museum-city">' + esc(loc(m.city)) + "</span></div>" +
          '<p class="museum-text">' + esc(loc(m.text)) + "</p>" + link + "</div>"
        );
      })
      .join("") +
    "</div></section>";

  /* ---------- V · books ---------- */
  const jumpChips = a.books
    .map((b, i) => {
      const bid = "book-" + a.id + "-" + (i + 1);
      return (
        '<button class="bk-jump" data-book-jump="' + bid + '" title="' + esc(loc(b.title)) + '">' +
        '<span class="bk-jump-no">' + pad2(i + 1) + "</span>" +
        '<span class="bk-jump-t">' + esc(loc(b.title)) + "</span></button>"
      );
    })
    .join("");
  const books =
    '<section class="ap-sec" id="sec-books">' + apSecHead("V", "secBooks", "secBooksSub") +
    '<div class="book-index"><span class="book-index-k">' + esc(t("booksIndexJump")) + "</span>" +
    '<div class="book-index-list">' + jumpChips + "</div></div>" +
    '<div class="books">' +
    a.books
      .map((b, i) => {
        const bid = "book-" + a.id + "-" + (i + 1);
        const by = [loc(b.author), b.publisher, b.year].filter(Boolean).join(" · ");
        return (
          '<article class="book" id="' + bid + '">' +
          bookCoverHTML(b, "book-cover") +
          '<div class="book-no">' + pad2(i + 1) + "</div>" +
          '<div class="book-main">' +
          '<h3 class="book-title">' + esc(bookTitleText(b)) + "</h3>" +
          '<div class="book-by">' + esc(by) + "</div>" +
          '<p class="book-note">' + esc(loc(b.note)) + "</p>" +
          "</div>" +
          bookLinksHTML(b, "book-links") +
          "</article>"
        );
      })
      .join("") +
    "</div>" +
    '<div class="books-foot"><p>' + esc(t("booksFoot")) + "</p>" +
    '<button class="btn-dark" data-go="#/books">' + esc(t("booksIndexBtn")) + " →</button></div>" +
    "</section>";

  /* ---------- VI · collector's note ---------- */
  const note =
    '<section class="ap-sec" id="sec-note">' + apSecHead("VI", "secNote", "secNoteSub") +
    '<div class="note-wrap"><div class="note-card"><p>' + esc(loc(a.note)) + "</p>" +
    '<div class="note-sign">' + esc(t("noteSign")) + "</div></div></div></section>";

  /* ---------- prev / next ---------- */
  const end =
    '<div class="ap-end">' +
    '<button class="ap-next-btn prev" data-artist-prev="' + prev.id + '">' +
    '<span class="k">← ' + esc(t("prevArtist")) + "</span>" +
    '<span class="n">' + esc(loc(prev.name)) + "</span>" +
    '<span class="e">' + esc(yearsDash(prev)) + "</span></button>" +
    '<button class="ap-next-btn next" data-artist-next="' + next.id + '">' +
    '<span class="k">' + esc(t("nextArtist")) + " →</span>" +
    '<span class="n">' + esc(loc(next.name)) + "</span>" +
    '<span class="e">' + esc(yearsDash(next)) + "</span></button>" +
    "</div>";

  const foot = '<div class="ap-foot">' + esc(t("credits")) + "</div>";

  return (
    '<div class="ap" style="--tint:' + a.color + ";--tint-soft:" + hexToRgba(a.color, 0.13) + '">' +
    '<header class="topbar">' +
    '<button class="ap-back" data-go="#/?artist=' + a.id + '">← ' + esc(t("backTimeline")) + "</button>" +
    '<span class="topbar-note">' + esc(a.no) + " / " + pad2(total) + "</span>" +
    '<div class="topbar-right">' + favNavBtn() + accountBtn() + langBtn() + "</div>" +
    "</header>" +
    hero + sticky + chron + phases + works + museums + books + note + end + foot +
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
  lines.push(isZh ? "# zooollery — 推荐书单" : "# zooollery — Recommended Reading");
  lines.push("");
  lines.push(
    isZh
      ? "> " + ARTISTS.length + " 位艺术家 · " + span + " 年 · 私人收藏的延伸书桌"
      : "> " + ARTISTS.length + " artists · " + span + " years · the reading desk beside a private collection"
  );
  lines.push("");
  ARTISTS.forEach((a) => {
    lines.push("## " + a.no + " · " + pick(a.name) + (isZh ? "（" : " (") + a.years + (isZh ? "）" : ")"));
    lines.push("");
    lines.push((isZh ? "全名: " : "Full name: ") + pick(a.full));
    lines.push((isZh ? "生卒: " : "Dates: ") + a.years + " · " + pick(a.place));
    lines.push((isZh ? "收藏理由: " : "Why collected: ") + pick(a.epithet));
    lines.push("");
    a.books.forEach((b, i) => {
      const links = bookSearchLinks(b);
      lines.push("### " + (i + 1) + ". " + pick(b.title));
      lines.push("");
      lines.push("- " + (isZh ? "作者" : "Author") + ": " + pick(b.author));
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
      ? "外链为搜索页；书目以原版书名为准，中译名仅供参考。图像来源 Wikimedia Commons / Wikipedia；霍克尼与考夫曼作品取自艺术家、美术馆与画廊公开资料，版权归各自权利人所有。本站为个人非商业收藏。"
      : "Links are searches; titles follow the original editions. Images via Wikimedia Commons / Wikipedia; Hockney and Kaufmann works are reproduced from official artist, museum and gallery sources, copyright remains with their respective holders. A personal, non-commercial collection."
  );
  lines.push("");
  return lines.join("\n");
}

/* ---------------------------------------------------------------------
   Book index page (#/books) — searchable, filterable by artist
   --------------------------------------------------------------------- */
function bookSearchHaystack(a, b) {
  return [
    b.title && b.title.zh, b.title && b.title.en,
    b.author && b.author.zh, b.author && b.author.en, typeof b.author === "string" ? b.author : "",
    b.publisher, b.year,
    a.name && a.name.zh, a.name && a.name.en
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

function renderBooksPage() {
  const total = ARTISTS.reduce((n, a) => n + a.books.length, 0);
  const chips = ARTISTS.map(
    (a) =>
      '<button class="bp-chip" data-bk-filter="' + a.id + '" aria-pressed="false" style="--chip-tint:' + a.color + '">' +
      '<i class="bp-chip-dot" aria-hidden="true"></i>' + esc(loc(a.name)) + " <b>" + a.books.length + "</b></button>"
  ).join("");
  const groups = ARTISTS.map((a, ai) => {
    const cards = a.books
      .map((b, i) => {
        const by = [loc(b.author), b.publisher, b.year].filter(Boolean).join(" · ");
        return (
          '<article class="bk-card" data-bk-card data-bk-artist="' + a.id + '" data-bk-q="' + esc(bookSearchHaystack(a, b)) + '">' +
          bookCoverHTML(b, "bk-cover") +
          '<div class="bk-body">' +
          '<div class="bk-no">' + esc(a.no) + " · " + pad2(i + 1) + "</div>" +
          '<h3 class="bk-title">' + esc(bookTitleText(b)) + "</h3>" +
          '<div class="bk-by">' + esc(by) + "</div>" +
          '<p class="bk-note">' + esc(loc(b.note)) + "</p>" +
          bookLinksHTML(b, "bk-links") +
          "</div></article>"
        );
      })
      .join("");
    return (
      '<section class="bk-group" data-bk-group="' + a.id + '" style="--tint:' + a.color + ";--tint-soft:" + hexToRgba(a.color, 0.13) + '">' +
      '<div class="bk-group-head">' +
      '<span class="bk-group-no">' + esc(a.no) + "</span>" +
      '<h2 class="bk-group-name"><button data-artist="' + a.id + '">' + esc(loc(a.name)) + "</button></h2>" +
      '<span class="bk-group-meta">' + esc(dashYears(a.years)) + " · " + esc(tf("booksCount", { n: a.books.length })) + "</span>" +
      '<button class="bk-group-link" data-artist="' + a.id + '">' + esc(t("enterArtist")) + " →</button>" +
      "</div>" +
      '<div class="bk-grid">' + cards + "</div>" +
      "</section>"
    );
  }).join("");
  const searchIcon =
    '<svg class="bp-search-ico" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false">' +
    '<circle cx="10.8" cy="10.8" r="6.4"/><path d="M15.6 15.6 20.4 20.4"/></svg>';
  return (
    '<div class="bp" id="books-page">' +
    '<header class="topbar">' +
    '<div class="bp-brand">' + brandBtn() +
    '<button class="ap-back" data-go="#/">← ' + esc(t("backTimeline")) + "</button></div>" +
    '<div class="topbar-right">' + favNavBtn() + accountBtn() + langBtn() + "</div>" +
    "</header>" +
    '<main class="bp-main">' +
    '<div class="bp-hero">' +
    '<div class="bp-eyebrow">' + esc(t("readingList")) + "</div>" +
    '<h1 class="bp-title">' + esc(t("booksIndexTitle")) + "</h1>" +
    '<p class="bp-sub">' + esc(t("booksIndexSub")) + "</p>" +
    '<div class="bp-stats">' + esc(tf("booksStats", { a: ARTISTS.length, n: total })) + "</div>" +
    "</div>" +
    '<div class="bp-tools">' +
    '<div class="bp-search">' + searchIcon +
    '<input type="search" data-bk-search placeholder="' + esc(t("booksSearchPh")) + '" aria-label="' + esc(t("booksSearchAria")) + '" autocomplete="off" spellcheck="false">' +
    "</div>" +
    '<div class="bp-chips" role="group" aria-label="' + esc(t("booksFilterAria")) + '">' +
    '<button class="bp-chip on" data-bk-filter="all" aria-pressed="true">' + esc(t("booksFilterAll")) + " <b>" + total + "</b></button>" +
    chips +
    "</div>" +
    '<div class="bp-shown" data-bk-shown aria-live="polite">' + esc(tf("booksShown", { n: total, total: total })) + "</div>" +
    "</div>" +
    '<div class="bp-groups">' + groups + "</div>" +
    '<div class="bp-empty" data-bk-empty hidden>' +
    "<p>" + esc(t("booksEmpty")) + "</p>" +
    '<button class="btn-outline" data-bk-reset>' + esc(t("booksReset")) + "</button>" +
    "</div>" +
    '<div class="bp-foot"><p>' + esc(t("booksFoot")) + "</p></div>" +
    "</main>" +
    '<footer class="g-foot">' + esc(t("credits")) + "</footer>" +
    "</div>"
  );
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
  const activeChip = document.querySelector(".ap-room-chip.on");
  const roomList = activeChip && activeChip.closest ? activeChip.closest(".ap-room-list") : null;
  if (activeChip && roomList) {
    const cr = activeChip.getBoundingClientRect();
    const lr = roomList.getBoundingClientRect();
    if (cr.right > lr.right - 8) roomList.scrollLeft += cr.right - lr.right + 8;
    else if (cr.left < lr.left + 8) roomList.scrollLeft -= lr.left - cr.left + 8;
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
  module.exports = { renderArtist, renderBooksPage, buildReadingList, bindArtistPage, bookSearchLinks };
}