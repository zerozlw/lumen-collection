# 拾光集 · LUMEN

一份私人艺术收藏图录：米开朗琪罗、贝尼尼、透纳、莫奈、加尼翁、霍克尼。
Six artists, four hundred and sixty years — a private collection catalogue, bilingual (中文 / English).

**Live:** https://zerozlw.github.io/lumen-collection/

## What's inside

- **封面 Cover** — 六位艺术家的入口
- **时间轴舞台 Stage** — 拖动 1475→1960 的时间轴在六位艺术家之间切换；墙面散落六件代表作，点击任意一件打开灯箱细看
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
app.js           state, hash router, cover/stage/lightbox, events
assets/img/      52 images (46 works + 6 portraits)
reading-list.md  static reading list (中 + EN)
```

No build step, no framework, no dependencies. Classic `<script>` tags, so it also works by opening `index.html` from disk (`file://`).

## Updating content

All content lives in `data.js`. Each artist object has `name`, `era`, `timeline[]`, `phases[]`, `works[]`, `museums[]`, `books[]`, `note` — every text field is `{ zh, en }`. To change the order of artists, reorder `ARTISTS` and renumber `no` (`"01"`…`"06"`). The timeline positions are computed from `birthYear`; the timeline spans 1475–1960 (`TIMELINE` in `app.js`).

To add a work: add an entry to `works[]` with `id`, `img` (or `plate`), `title`, `year`, `medium`, optional `museum` / `link` / `note`, then reference its id in `wall[]` and/or a phase's `works[]`.

## Credits & licences

- Artist & artwork texts are written for this site; dates and collection facts follow Wikipedia / museum records.
- Images are from Wikimedia Commons / Wikipedia and remain the property of their respective holders. Photographs carrying CC BY-SA licences include *La plage de Dinard* by Pymouss and *Olé!* by Wilfredor (CC BY-SA 4.0). Public-domain works (Michelangelo, Bernini, Turner, Monet, Gagnon) are reproduced for non-commercial study.
- David Hockney's paintings are still in copyright, so no originals are reproduced; the site shows original flat-colour SVG studies (`plates.js`) that only echo each work's palette and composition.
- Music of the page: Cormorant Garamond & Noto Serif SC via Google Fonts (OFL).
- A personal, non-commercial collection.
