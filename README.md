# zooollery

一份私人艺术收藏图录：六位艺术家——米开朗琪罗、贝尼尼、透纳、莫奈、加尼翁、霍克尼。
A private collection catalogue — a gallery of works, and the lives, places and books behind them. Bilingual (中文 / English).

**Live:** https://zerozlw.github.io/lumen-collection/

## What's inside

- **作品回廊 Gallery（首页）** — 一进来就是作品本身：按艺术家分段的整面作品墙，自由滚动浏览所有作品；点任意一件打开灯箱细看，点艺术家名或「进入艺术家馆」进入该艺术家的完整页面
- **底部时间轴 Timeline** — 固定在页面底部的年代轴，点圆点或在轴上拖动即可跳到对应艺术家；滚动页面时高亮会跟着当前艺术家走
- **艺术家页 Artist page** — 生平纪事（Chronicle）、创作阶段（Phases）、代表作（Masterworks）、馆藏展馆（Museums）、延伸书单（Reading list）、收藏者手记（Collector's note）
- **灯箱 Lightbox** — 点击放大、滚轮缩放（1×–4×）、拖拽平移、←/→ 翻作品、Esc 关闭
- **推荐书单** — 每本书带 Google Books / 豆瓣搜索外链；页面内可一键下载 Markdown 书单，或直接看仓库里的 [`reading-list.md`](reading-list.md)

## Structure

```
index.html       entry
styles.css       all styles (warm-paper editorial catalogue)
data.js          UI copy + all artist content (bilingual)
plates.js        original flat-colour SVG plates for Hockney works
artist.js        artist page renderer + reading-list builder
app.js           state, hash router, gallery corridor, lightbox, events
assets/img/      52 images (46 works + 6 portraits)
reading-list.md  static reading list (中 + EN)
```

No build step, no framework, no dependencies. Classic `<script>` tags, so it also works by opening `index.html` from disk (`file://`).

## Updating content

All content lives in `data.js`. Each artist object has `name`, `era`, `timeline[]`, `phases[]`, `works[]`, `museums[]`, `books[]`, `note` — every text field is `{ zh, en }`.

**Adding a new artist** — append one artist object to `ARTISTS` in `data.js` (same shape as the existing ones). That's all: artists are sorted by `birthYear` automatically and numbered `01`, `02`, … from the sorted order, the gallery corridor loops over whatever is in `ARTISTS`, and the timeline's span is derived from the earliest and latest `birthYear`. Optionally add a short label for the timeline in `SHORT_NAMES` at the top of `app.js` (otherwise the artist's `name` is used). Keep 「第一辑」/「六位」-style phrasings out of new copy — the reading-list header already counts artists and years dynamically.

To add a work: add an entry to `works[]` with `id`, `img` (or `plate`), `title`, `year`, `medium`, optional `museum` / `link` / `note`, then reference its id in a phase's `works[]`. The corridor and the artist page both list every entry in `works[]`.

## Credits & licences

- Artist & artwork texts are written for this site; dates and collection facts follow Wikipedia / museum records.
- Images are from Wikimedia Commons / Wikipedia and remain the property of their respective holders. Photographs carrying CC BY-SA licences include *La plage de Dinard* by Pymouss and *Olé!* by Wilfredor (CC BY-SA 4.0). Public-domain works (Michelangelo, Bernini, Turner, Monet, Gagnon) are reproduced for non-commercial study.
- David Hockney's paintings are still in copyright, so no originals are reproduced; the site shows original flat-colour SVG studies (`plates.js`) that only echo each work's palette and composition.
- Fonts: logo in **Array**, all headings & titles in **Bespoke Serif**, body copy, buttons & notes in **Sora** (all via [Fontshare](https://www.fontshare.com/), ITF Free Font License; woff2 self-hosted in `assets/fonts/`); Chinese fallbacks Noto Serif SC (headings) & Noto Sans SC (body) via Google Fonts, OFL.
- A personal, non-commercial collection.
