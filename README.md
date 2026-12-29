# zooollery

一份私人艺术收藏图录：七位艺术家——米开朗琪罗、贝尼尼、透纳、莫奈、加尼翁、霍克尼、鲁普雷希特·冯·考夫曼。
A private collection catalogue — a gallery of works, and the lives, places and books behind them. Bilingual (中文 / English).

**Live:** https://zerozlw.github.io/lumen-collection/

## What's inside

- **作品回廊 Gallery（首页）** — 每位艺术家先展示肖像、生平简介与三件代表作（选自 `wall` 的前三件，也可用 `featured` 数组单独指定）；点任意一件打开灯箱细看，点「进入艺术家馆」或底部按钮进入该艺术家 room 查看全部作品，也可直接点顶部时间轴切换
- **底部时间轴 Timeline** — 固定在页面底部的年代轴，点圆点或在轴上拖动即可跳到对应艺术家；滚动页面时高亮会跟着当前艺术家走
- **艺术家页 Artist page（room）** — 顶部吸顶的 room 切换条可直接在七位艺术家之间跳转（全部姓名标签 + 前后箭头 + 键盘 ←/→），不必回首页；页面含生平纪事（Chronicle）、创作阶段（Phases）、代表作（Masterworks，最多 20 件）、馆藏展馆（Museums）、延伸书单（Reading list）、收藏者手记（Collector's note）
- **灯箱 Lightbox** — 点击放大、滚轮缩放（1×–4×）、拖拽平移、←/→ 翻作品、Esc 关闭
- **邮箱登录 Email sign-in** — 收藏前必须先登录：点击任意心形按钮或顶部「邮箱登录」会打开弹窗，填写邮箱和可选的称呼即可；登录后记录个人资料（邮箱、称呼、首次登录时间、最近登录时间、登录次数），收藏按邮箱隔离保存。**这是纯静态站：不做真实邮箱验证、没有后端，资料与收藏只存在本机浏览器（`localStorage`），不上传、不跨设备同步**
  - 存储键：当前登录 `zooollery-account`、本地账号注册表 `zooollery-accounts`、上次邮箱 `zooollery-last-email`、按邮箱的收藏 `zooollery-favs:<email>`；旧的匿名收藏键 `zooollery-favs` 会在首次登录时自动迁移到该账号并删除，之后新建的账号不会继承
  - 登出后顶部与收藏页回到未登录状态，收藏仍保留在原邮箱名下，再次用同一邮箱登录即可恢复
- **收藏 Favourites** — 每件作品卡片右上角与灯箱内都有一颗心，点一下即可收藏；未登录时点击会先弹出邮箱登录并在登录成功后自动完成这次收藏；顶部入口显示收藏数，并会跨标签页同步
- **如果我在旅行 If I Were Travelling** (`#/favorites`) — 未登录时地图上显示登录引导（不展示他人/本机收藏）；登录后显示「{称呼} 的私人旅行地图」与地图主人邮箱，按城市与展馆整理该邮箱收藏的作品：每座城市下面列出对应画廊/博物馆的名称、地址、官网，以及在这里能看到哪几件收藏；手绘水彩地图为每个有收藏的展馆打上带数量的图钉（聚合簇 + 弹出作品清单），点「在地图上看」可定位到对应图钉；未能定位到具体展馆的收藏（私人收藏等）会在页面底部单独列出
- **推荐书单与书单索引** — 每本书都展示封面书影，并附 Google Books / 豆瓣搜索外链；艺术家页书单顶部有本页索引（点书名直接跳到对应书目），底部按钮进入完整书单索引 [`#/books`](https://zerozlw.github.io/lumen-collection/#/books)：可按书名、作者、出版社、年份搜索，也可按艺术家筛选，分组展示 30 本书的封面与简介；仓库里的 [`reading-list.md`](reading-list.md) 保留为静态纯文本镜像（不再提供下载按钮）

## Structure

```
index.html       entry
styles.css       all styles (warm-paper editorial catalogue)
data.js          UI copy + all artist content + PLACES / WORK_PLACES (bilingual)
plates.js        original flat-colour SVG plates (fallback, currently unused)
artist.js        artist page + book index page renderer, reading-list builder
app.js           state, hash router, gallery corridor, lightbox, local email accounts, favourites page, events
assets/img/      138 images (131 works + 7 portraits)
assets/img/books/ 30 book cover images (≤500px, edition reference only)
assets/fonts/    self-hosted Array / Bespoke Serif / Sora woff2 files
assets/vendor/   Leaflet 1.9.4 + Leaflet.markercluster 1.5.3 (vendored locally)
reading-list.md  static reading list (中 + EN)
```

No build step or framework. Classic `<script>` tags and vendored Leaflet, so it also works by opening `index.html` from disk (`file://`); the watercolour tiles and Google Fonts load from the network when available, and the map shows a friendly fallback message when offline.

## Updating content

All content lives in `data.js`. Each artist object has `name`, `era`, `timeline[]`, `phases[]`, `works[]`, `museums[]`, `books[]`, `note` — every text field is `{ zh, en }`.

Each book entry has `title { zh, en }`, `author { zh, en }`, `publisher`, `year`, `note { zh, en }` and `cover` (`assets/img/books/<artist>-<n>.jpg`, shown on the artist page and in the `#/books` index).

**Adding a new artist** — append one artist object to `ARTISTS` in `data.js` (same shape as the existing ones). That's all: artists are sorted by `birthYear` automatically and numbered `01`, `02`, … from the sorted order, the gallery corridor loops over whatever is in `ARTISTS`, and the timeline's span is derived from the earliest and latest `birthYear`. Optionally add a short label for the timeline in `SHORT_NAMES` at the top of `app.js` (otherwise the artist's `name` is used). Keep 「第一辑」/「六位」-style phrasings out of new copy — the reading-list header already counts artists and years dynamically.

To add a work: add an entry to `works[]` with `id`, `img` (or `plate`), `title`, `year`, `medium`, optional `museum` / `link` / `note`, then reference its id in a phase's `works[]`. The room's Masterworks section renders up to `WORKS_MAX` (20) entries from `works[]`; the homepage only shows three representative works per artist — by default the first three ids in `wall` (or an optional `featured` array of three work ids). Finally add the work's id to `WORK_PLACES` in `data.js` (an array of venue ids from `PLACES`, or `[]` if it cannot be pinned to a visitable venue); 「如果我在旅行」 maps the favourites through `WORK_PLACES` → `PLACES`.

**Adding a venue** — append `{ id, name, city, cityKey, address, lat, lng, link? }` to `PLACES` in `data.js` (`name` / `city` / `address` are `{ zh, en }`; `cityKey` groups venues under one city heading; `link` is optional). Run `node scripts/validate.mjs` to check coordinates, bilingual fields and work mappings.

## Credits & licences

- Artist & artwork texts are written for this site; dates and collection facts follow Wikipedia / museum records.
- Images of the first six artists are from Wikimedia Commons / Wikipedia; photographs carrying CC BY-SA licences include *La plage de Dinard* by Pymouss and *Olé!* by Wilfredor (CC BY-SA 4.0). Public-domain works (Michelangelo, Bernini, Turner, Monet, Gagnon) are reproduced for non-commercial study.
- David Hockney's and Ruprecht von Kaufmann's works are reproduced from official artist, museum, gallery and auction records for personal, non-commercial study; copyright remains with David Hockney, Ruprecht von Kaufmann and their respective rights holders. Kaufmann's portrait (`assets/img/p-kaufmann.jpg`) is courtesy of Kristin Hjellegjerde Gallery.
- Map: **Leaflet 1.9.4** (BSD-2-Clause) and **Leaflet.markercluster 1.5.3** (MIT), vendored in `assets/vendor/`. Watercolour tiles are the **Stamen Watercolor** style by [Stamen Design](https://stamen.com), CC BY 4.0, served via the `freetiler/watercolor` jsDelivr mirror; map data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors, CC BY-SA.
- Fonts: logo in **Array**, all headings & titles in **Bespoke Serif**, body copy, buttons & notes in **Sora** (all via [Fontshare](https://www.fontshare.com/), ITF Free Font License; woff2 self-hosted in `assets/fonts/`); Chinese fallbacks Noto Serif SC (headings) & Noto Sans SC (body) via Google Fonts, OFL.
- Book cover images (`assets/img/books/`) come from public publisher and bookseller listings and are shown for edition reference only; copyright remains with the respective publishers and rights holders.
- A personal, non-commercial collection.
