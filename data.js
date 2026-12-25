/* =====================================================================
   zooollery — 收藏图录内容数据 (bilingual zh / en)
   All artwork images live in assets/img/. Hockney works are represented by
   original stylised colour plates (no image file) for copyright reasons.
   ===================================================================== */

const UI = {
  readingList: { zh: "书单", en: "Reading List" },
  downloadList: { zh: "下载完整书单（Markdown）", en: "Download the full reading list" },
  backTimeline: { zh: "作品回廊", en: "The Gallery" },
  timelineTitle: { zh: "时间轴", en: "Timeline" },
  enterArtist: { zh: "进入艺术家馆", en: "Enter the artist’s rooms" },
  enterArtistSub: { zh: "生平 · 阶段 · 代表作 · 馆藏 · 书单", en: "Life · Phases · Masterworks · Museums · Books" },
  lookCloser: { zh: "细看", en: "A closer look" },
  prevWork: { zh: "上一件", en: "Previous" },
  nextWork: { zh: "下一件", en: "Next" },
  prevArtist: { zh: "上一位艺术家", en: "Previous artist" },
  nextArtist: { zh: "下一位艺术家", en: "Next artist" },
  medium: { zh: "材质", en: "Medium" },
  collection: { zh: "馆藏", en: "Collection" },
  year: { zh: "年代", en: "Date" },
  viewAtMuseum: { zh: "在官方页面查看", en: "View on the official site" },
  zoomHint: { zh: "点击放大 · 拖动平移 · 滚轮缩放", en: "Click to zoom · drag to pan · scroll to zoom" },
  plateNote: { zh: "版权原因，此件以色彩示意，并非原作图像；点下方「在官方页面查看」可直达馆方页面看原作", en: "Copyright: a stylised colour study, not the original image — use the button below to see the work on the official site" },
  close: { zh: "关闭", en: "Close" },
  secChron: { zh: "生平", en: "Chronicle" },
  secChronSub: { zh: "一条时间线", en: "A life in dates" },
  secPhases: { zh: "创作阶段", en: "Phases of a Practice" },
  secPhasesSub: { zh: "他的手，走过哪些路", en: "How the hand travelled" },
  secWorks: { zh: "代表作", en: "Masterworks" },
  secWorksSub: { zh: "在展厅里，一件一件看", en: "One by one, in the room" },
  secMuseums: { zh: "所在展馆", en: "Where to See Them" },
  secMuseumsSub: { zh: "如果只为一个人出发，去哪里", en: "Where to go for this artist alone" },
  secBooks: { zh: "画册与书单", en: "Books to Go Deeper" },
  secBooksSub: { zh: "带回家慢慢翻", en: "To take home and read slowly" },
  secNote: { zh: "收藏手记", en: "A Collector’s Note" },
  secNoteSub: { zh: "为什么是这一位", en: "Why this one" },
  noteSign: { zh: "—— zooollery · 藏者手记", en: "— The Collector, zooollery" },
  museumSite: { zh: "官网", en: "Website" },
  bookGoogle: { zh: "Google 图书", en: "Google Books" },
  bookDouban: { zh: "豆瓣", en: "Douban" },
  booksFoot: { zh: "外链为搜索页；书目以原版书名为准，中译名仅供参考。", en: "Links are searches; titles follow the original editions, Chinese titles are for reference only." },
  credits: {
    zh: "图像：Wikimedia Commons / Wikipedia（公有领域；部分为 CC BY-SA 4.0，摄影者 Pymouss、Wilfredor）· 霍克尼作品为原创色彩示意，不复制原作 · 本站为个人非商业收藏",
    en: "Images: Wikimedia Commons / Wikipedia (public domain; some CC BY-SA 4.0 by Pymouss and Wilfredor) · Hockney works are original colour studies, not copies · A personal, non-commercial collection"
  },
  profile: { zh: "画像", en: "Portrait" },
  onTimeline: { zh: "在时间轴上", en: "On the timeline" },
  beside: { zh: "相邻的艺术家", en: "Nearby on the timeline" },
  travelTitle: { zh: "如果我在旅行", en: "If I Were Travelling" },
  travelEyebrow: { zh: "我的私人旅行地图", en: "A private travel map" },
  travelSub: { zh: "把收藏过心动的作品放在地图上——哪座城市、哪一间美术馆、哪条街。下一次出发，就从这里开始。", en: "Every collected work, pinned to its city, museum and street. The next journey starts here." },
  travelStats: { zh: "{n} 件作品 · {c} 座城市 · {p} 间展馆", en: "{n} works · {c} cities · {p} museums" },
  favNav: { zh: "如果我在旅行", en: "If I Were Travelling" },
  favNavAria: { zh: "如果我在旅行 · {n} 件收藏", en: "If I Were Travelling · {n} collected" },
  favAdd: { zh: "收藏", en: "Collect" },
  favSaved: { zh: "已收藏", en: "Collected" },
  favAddAria: { zh: "收藏《{t}》", en: "Collect “{t}”" },
  favSavedAria: { zh: "取消收藏《{t}》", en: "Remove “{t}” from collection" },
  favRemove: { zh: "移除", en: "Remove" },
  favRemoveAria: { zh: "从收藏中移除《{t}》", en: "Remove “{t}” from collection" },
  travelMapHint: { zh: "点击水彩地图上的图钉，看看这座城市的收藏", en: "Tap a pin on the watercolour map to see what you have collected there" },
  travelLegend: { zh: "图钉上的数字，是这里能看到的收藏件数", en: "The number on a pin = collected works you can see there" },
  travelWorksHere: { zh: "在这里可以看到", en: "You can see here" },
  travelMapJump: { zh: "在地图上定位", en: "Find on map" },
  travelAddress: { zh: "地址", en: "Address" },
  travelCityWorks: { zh: "{n} 件收藏", en: "{n} collected" },
  travelEmptyTitle: { zh: "地图还在等第一枚图钉", en: "The map is waiting for its first pin" },
  travelEmptyBody: { zh: "在作品回廊里点一下作品右上角的小心形，收藏你想亲眼看到的那一件。它会带着所在的城市、美术馆和街道，落在这张水彩地图上。", en: "Tap the little heart on a work in the gallery to collect the one you want to see in person. It will land on this watercolour map with its city, museum and street." },
  travelEmptyCta: { zh: "去作品回廊挑选", en: "Browse the gallery" },
  travelPrivateTitle: { zh: "没有落在公开地图上的收藏", en: "Not on any public map" },
  travelPrivateBody: { zh: "有些作品属于私人收藏，或馆藏地尚未公开——先在这里替你收着。", en: "Some works are in private hands, or their whereabouts are not publicly known — kept here for now." },
  travelPrivateTag: { zh: "馆藏地未公开 / 私人收藏", en: "Private collection / location not public" },
  travelMapFail: { zh: "水彩地图没有加载出来（可能离线）。你的收藏仍按城市列在下方。", en: "The watercolour map could not load (perhaps offline). Your collection is still listed below by city." },
  travelMapAria: { zh: "收藏作品所在展馆的水彩地图", en: "Watercolour map of museums holding collected works" },
  travelMapCredit: { zh: "水彩底图 Stamen Design（CC BY 4.0）· 地图数据 © OpenStreetMap 贡献者（CC BY-SA）· Leaflet · MarkerCluster", en: "Watercolour tiles Stamen Design (CC BY 4.0) · Map data © OpenStreetMap contributors (CC BY-SA) · Leaflet · MarkerCluster" },
  travelStoredNote: { zh: "收藏只保存在这台设备上（浏览器本地），不会上传。", en: "Favourites are saved only in this browser on this device — nothing is uploaded." },
  travelStoredAccount: { zh: "收藏保存在这台设备的 {email} 名下（浏览器本地），不会上传。", en: "Favourites are saved under {email} in this browser on this device — nothing is uploaded." },
  travelEyebrowUser: { zh: "{name} 的私人旅行地图", en: "{name}’s private travel map" },
  travelOwner: { zh: "地图主人", en: "Map keeper" },
  travelGateTitle: { zh: "登录后，开启你的私人地图", en: "Sign in to open your private map" },
  travelGateBody: { zh: "收藏心动的作品之前，先用邮箱登录。登录后，你的收藏会按城市与展馆，一枚一枚落在这张水彩地图上。", en: "Sign in with your email before collecting. Your favourites will then land on this watercolour map, pin by pin, by city and museum." },
  travelGateStat: { zh: "登录后生成专属收藏地图", en: "Sign in to generate your own collection map" },
  travelGateHint: { zh: "登录后，水彩地图会为你的收藏亮起图钉", en: "Once you sign in, pins will appear for your collected works" },
  authLogin: { zh: "邮箱登录", en: "Sign in" },
  authLoginAria: { zh: "用邮箱登录", en: "Sign in with email" },
  authAccountAria: { zh: "个人账户：{email}", en: "Account: {email}" },
  authLoginCta: { zh: "用邮箱登录，继续收藏", en: "Sign in with email to keep collecting" },
  authTitle: { zh: "用邮箱登录", en: "Sign in with email" },
  authSub: { zh: "登录之后就可以收藏作品；它们会带着所在城市与展馆，落在属于你的水彩地图上。", en: "Sign in to collect works — they will land on your own watercolour map, pinned by city and museum." },
  authPending: { zh: "登录后会自动收藏《{t}》", en: "“{t}” will be added to your collection after sign-in" },
  authEyebrow: { zh: "zooollery · 私人地图", en: "zooollery · private map" },
  authEmailLabel: { zh: "个人邮箱", en: "Email address" },
  authEmailPh: { zh: "name@example.com", en: "name@example.com" },
  authNameLabel: { zh: "怎么称呼你", en: "What should we call you?" },
  authNameOpt: { zh: "可选", en: "optional" },
  authNamePh: { zh: "例如 Zoe（留空就用邮箱名）", en: "e.g. Zoe (we’ll use your email name if blank)" },
  authSubmit: { zh: "登录并继续", en: "Sign in and continue" },
  authErrEmailRequired: { zh: "请先填写邮箱。", en: "Please enter your email address." },
  authErrEmailInvalid: { zh: "邮箱格式好像不太对，检查一下？", en: "That email doesn’t look quite right — please check it." },
  authErrStorage: { zh: "浏览器禁用了本地存储，暂时无法登录。", en: "This browser has local storage disabled, so sign-in is unavailable." },
  authNote: { zh: "这是静态收藏站：邮箱、称呼与收藏只记录在本机浏览器，不会上传服务器；换设备需要重新登录。", en: "This is a static collection site: your email, name and favourites stay in this browser on this device and are never uploaded. Sign in again on another device." },
  authInfoCollected: { zh: "已收藏", en: "Collected" },
  authInfoSince: { zh: "开始收藏", en: "Collecting since" },
  authInfoLast: { zh: "最近登录", en: "Last sign-in" },
  authInfoStore: { zh: "保存位置", en: "Saved in" },
  authInfoStoreVal: { zh: "本机浏览器（不上传）", en: "This browser (never uploaded)" },
  authOpenMap: { zh: "打开我的旅行地图", en: "Open my travel map" },
  authLogout: { zh: "退出登录", en: "Sign out" },
  authLogoutNote: { zh: "退出不会删除收藏；之后用同一邮箱登录即可恢复。", en: "Signing out keeps your collection — sign in again with the same email to restore it." }
};

const ARTISTS = [
  /* =================================================================
     01 · MICHELANGELO
     ================================================================= */
  {
    id: "michelangelo",
    no: "01",
    birthYear: 1475,
    color: "#96603a",
    name: { zh: "米开朗琪罗", en: "Michelangelo" },
    full: { zh: "米开朗琪罗·博纳罗蒂", en: "Michelangelo Buonarroti" },
    years: "1475 — 1564",
    era: { zh: "文艺复兴", en: "Renaissance" },
    place: { zh: "意大利 · 佛罗伦萨 / 罗马", en: "Florence & Rome, Italy" },
    epithet: { zh: "把囚禁在石头里的人解放出来", en: "Setting free the figure imprisoned in the stone" },
    quote: {
      text: { zh: "最好的艺术家，也没有任何构想，是大理石本身不曾包含的。", en: "The finest artist has no conception that marble itself does not already contain." },
      by: { zh: "十四行诗，约 1538–1544", en: "Sonnet, c. 1538–1544" }
    },
    intro: {
      zh: "雕塑家、画家、建筑师、诗人。他一生与石头和壁画搏斗，把“未完成”也变成一种语言。他自称只是雕塑家，却画下了西方艺术史上最著名的两幅壁画。",
      en: "Sculptor, painter, architect, poet. He wrestled with marble and fresco all his life, and made “unfinished” a language of its own. He called himself a sculptor — and yet painted the two most famous frescoes in Western art."
    },
    portrait: "assets/img/p-michelangelo.jpg",
    portraitNote: { zh: "Daniele da Volterra 绘，约 1544", en: "by Daniele da Volterra, c. 1544" },
    cover: "mi-david",
    wall: ["mi-david", "mi-adam", "mi-pieta", "mi-judgment", "mi-moses", "mi-bacchus"],
    timeline: [
      { y: "1475", t: { zh: "生于卡普雷塞", en: "Born in Caprese" }, d: { zh: "6 岁丧母，由奶妈一家带大；父亲是当地行政官，不久全家迁回佛罗伦萨。", en: "Born in the Tuscan hills; his mother died when he was six. The family soon returned to Florence." } },
      { y: "1488", t: { zh: "走进美第奇的花园", en: "In the Medici garden" }, d: { zh: "13 岁进入吉兰达约作坊，后受罗伦佐·德·美第奇赏识，得以亲近古代雕塑。", en: "Apprenticed at thirteen to Ghirlandaio, then taken up by Lorenzo de’ Medici and given access to his collection of antiquities." } },
      { y: "1496", t: { zh: "罗马：圣殇", en: "Rome: the Pietà" }, d: { zh: "24 岁完成《圣殇》，成为唯一在他生前刻上名字的作品。", en: "At twenty-four he finished the Pietà — the only work he signed in his lifetime." } },
      { y: "1501", t: { zh: "回到佛罗伦萨：大卫", en: "Home: the David" }, d: { zh: "用一块被弃置多年的大理石雕出《大卫》，成为共和国的象征。", en: "From a block abandoned for decades he carved the David, and gave the Republic its emblem." } },
      { y: "1508", t: { zh: "西斯廷天顶", en: "The Sistine ceiling" }, d: { zh: "1508–1512 年，独自完成天顶画《创世纪》。", en: "Between 1508 and 1512 he painted the ceiling of the Sistine Chapel almost single-handed." } },
      { y: "1536", t: { zh: "最后的审判", en: "The Last Judgment" }, d: { zh: "重返西斯廷，完成祭坛墙巨作；晚年的画越画越黑、越凿越简。", en: "He returned to the Sistine for the altar wall; his late work grows darker in colour and sparer in form." } },
      { y: "1564", t: { zh: "在罗马去世", en: "Dies in Rome" }, d: { zh: "享年 88 岁。他曾为圣彼得大教堂设计穹顶，工程在他身后完成。", en: "He died at eighty-eight. He had designed the dome of St Peter’s; others would finish it after him." } }
    ],
    phases: [
      {
        no: "I", name: { zh: "初露锋芒", en: "First Blossom" }, years: "1488–1501",
        text: { zh: "在美第奇的收藏里，他第一次听见古典大理石的回声。《酒神》与《圣殇》把少年的天赋变成一封写给罗马的宣言。", en: "Among the Medici marbles he first heard the echo of antiquity. The Bacchus and the Pietà turned precocious talent into a manifesto addressed to Rome." },
        works: ["mi-bacchus", "mi-pieta"]
      },
      {
        no: "II", name: { zh: "巨人的诞生", en: "The Giant" }, years: "1501–1508",
        text: { zh: "一块被弃置了近四十年的大理石，在他手里成为《大卫》；紧接着是《多尼圆图》——雕塑家的画笔同样有力。", en: "From a block abandoned for almost forty years he drew out the David; next came the Doni Tondo — proof that the sculptor’s brush was just as sure." },
        works: ["mi-david", "mi-doni"]
      },
      {
        no: "III", name: { zh: "天顶与陵墓", en: "Ceiling and Tomb" }, years: "1508–1534",
        text: { zh: "他在西斯廷的高架上仰望自己的画；在美第奇礼拜堂里，把晨、昏、昼、夜刻进石头。《摩西》是他为教宗陵墓留下的最强音。", en: "From a scaffold in the Sistine he looked up at his own painting; in the Medici Chapel he carved Dawn, Dusk, Day and Night into stone. The Moses is the loudest note of the pope’s tomb he never finished." },
        works: ["mi-adam", "mi-moses"]
      },
      {
        no: "IV", name: { zh: "晚年的未完成", en: "The Unfinished" }, years: "1536–1564",
        text: { zh: "《最后的审判》之后，他的信与画都越来越沉。直到去世，《隆达尼尼圣殇》仍未完成——像他说的，石头里的人还没完全走出来。", en: "After the Last Judgment his letters and his art grow heavier. The Rondanini Pietà was still unfinished when he died — the figure, as he said, never quite got out of the stone." },
        works: ["mi-judgment", "mi-rondanini"]
      }
    ],
    works: [
      { id: "mi-bacchus", img: "assets/img/mi-bacchus.jpg", title: { zh: "酒神巴克斯", en: "Bacchus" }, year: "1496–1497", medium: { zh: "大理石", en: "Marble" }, museum: { zh: "巴杰罗美术馆 · 佛罗伦萨", en: "Bargello · Florence" },
        note: { zh: "他的第一个罗马大委托：眼神迷离的酒神，身后藏着一个偷葡萄的小萨提尔。", en: "His first great Roman commission: a wine-glazed Bacchus, with a small satyr sneaking grapes behind him." } },
      { id: "mi-pieta", img: "assets/img/mi-pieta.jpg", title: { zh: "圣殇", en: "Pietà" }, year: "1498–1499", medium: { zh: "大理石", en: "Marble" }, museum: { zh: "圣彼得大教堂 · 梵蒂冈", en: "St Peter’s Basilica · Vatican City" },
        note: { zh: "24 岁的他让圣母看上去比死去的儿子更年轻。整块大理石像一块被揉皱又抚平的布。", en: "At twenty-four he made the Virgin look younger than her dead son. The whole block seems to be marble that was folded, then smoothed again." } },
      { id: "mi-david", img: "assets/img/mi-david.jpg", title: { zh: "大卫", en: "David" }, year: "1501–1504", medium: { zh: "大理石", en: "Marble" }, museum: { zh: "佛罗伦萨学院美术馆 · 佛罗伦萨", en: "Galleria dell’Accademia · Florence" },
        note: { zh: "从一块被雕坏了的大理石里“救”出来的巨人。他不看向歌利亚，而是绷紧、等待，像弓弦拉满的那一刻。", en: "A giant rescued from a block already spoiled by another hand. He does not look at Goliath; he is coiled in the moment before — a bowstring drawn taut." },
        link: "https://www.galleriaaccademiafirenze.it/en/" },
      { id: "mi-doni", img: "assets/img/mi-doni.png", title: { zh: "多尼圆图", en: "Doni Tondo" }, year: "c. 1506–1508", medium: { zh: "蛋彩与油彩 · 木板", en: "Tempera and oil on panel" }, museum: { zh: "乌菲齐美术馆 · 佛罗伦萨", en: "Uffizi · Florence" },
        note: { zh: "他唯一存世的完成板画。圣家族像一群被揽在螺旋里的人，背景里还留着五名青年——像他青春的镜像。", en: "His only surviving finished panel painting. The Holy Family coils together like a single spiral — and five youths linger in the background like a mirror of his own youth." },
        link: "https://www.uffizi.it/en/the-uffizi" },
      { id: "mi-adam", img: "assets/img/mi-adam.jpg", title: { zh: "创造亚当", en: "The Creation of Adam" }, year: "c. 1512", medium: { zh: "湿壁画", en: "Fresco" }, museum: { zh: "西斯廷礼拜堂 · 梵蒂冈博物馆", en: "Sistine Chapel · Vatican Museums" },
        note: { zh: "两只指尖之间只差几毫米——那是整个文艺复兴最著名的一段空白。", en: "A few millimetres separate the two fingertips — the most famous gap in the Renaissance." },
        link: "https://www.museivaticani.va/content/museivaticani/en/collezioni/musei/cappella-sistina.html" },
      { id: "mi-moses", img: "assets/img/mi-moses.jpg", title: { zh: "摩西", en: "Moses" }, year: "1513–1515", medium: { zh: "大理石", en: "Marble" }, museum: { zh: "圣伯多禄锁链堂 · 罗马", en: "San Pietro in Vincoli · Rome" },
        note: { zh: "胡须像流水一样垂下来，头上有双角的光——弗洛伊德为他写过一整本书。", en: "Beard like falling water, horns of light on his head — Freud devoted a whole book to him." } },
      { id: "mi-judgment", img: "assets/img/mi-judgment.jpg", title: { zh: "最后的审判", en: "The Last Judgment" }, year: "1536–1541", medium: { zh: "湿壁画", en: "Fresco" }, museum: { zh: "西斯廷礼拜堂 · 梵蒂冈博物馆", en: "Sistine Chapel · Vatican Museums" },
        note: { zh: "提香称赞它“足以锻炼最优秀的头脑”。他把自己画成一张剥下的人皮，悬在画面里。", en: "Titian said it was enough to exercise the finest minds. Michelangelo painted himself as the flayed skin hanging in the scene." },
        link: "https://www.museivaticani.va/content/museivaticani/en/collezioni/musei/cappella-sistina.html" },
      { id: "mi-rondanini", img: "assets/img/mi-rondanini.jpg", title: { zh: "隆达尼尼圣殇", en: "Rondanini Pietà" }, year: "1552–1564", medium: { zh: "大理石", en: "Marble" }, museum: { zh: "斯福尔扎城堡 · 米兰", en: "Castello Sforzesco · Milan" },
        note: { zh: "生命的最后十年，他一遍遍凿改这组群像。两个身体几乎融成一道向上生长的线。", en: "In the last decade of his life he cut and recut this group. The two bodies almost merge into one upward-growing line." } }
    ],
    museums: [
      { name: { zh: "梵蒂冈博物馆", en: "Vatican Museums" }, city: { zh: "梵蒂冈", en: "Vatican City" }, text: { zh: "西斯廷礼拜堂的《创世纪》与《最后的审判》，以及圣彼得大教堂里的《圣殇》。", en: "The Sistine ceiling and Last Judgment, plus the Pietà in St Peter’s Basilica." }, link: "https://www.museivaticani.va/" },
      { name: { zh: "佛罗伦萨学院美术馆", en: "Galleria dell’Accademia" }, city: { zh: "佛罗伦萨", en: "Florence" }, text: { zh: "《大卫》真身所在；还有他为教宗陵墓所作的奴隶像。", en: "The original David, together with a group of his unfinished slaves." }, link: "https://www.galleriaaccademiafirenze.it/" },
      { name: { zh: "乌菲齐美术馆", en: "Uffizi Galleries" }, city: { zh: "佛罗伦萨", en: "Florence" }, text: { zh: "《多尼圆图》《圣家族》与素描与版画部的大量手稿。", en: "The Doni Tondo and the Sacra Famiglia, plus many sheets in the prints and drawings department." }, link: "https://www.uffizi.it/" },
      { name: { zh: "圣伯多禄锁链堂", en: "San Pietro in Vincoli" }, city: { zh: "罗马", en: "Rome" }, text: { zh: "《摩西》——教宗尤利乌斯二世陵墓未竟工程的残响。", en: "The Moses — the surviving note of an unfinished papal tomb." } },
      { name: { zh: "斯福尔扎城堡", en: "Castello Sforzesco" }, city: { zh: "米兰", en: "Milan" }, text: { zh: "《隆达尼尼圣殇》，他最后一凿留下的身体。", en: "The Rondanini Pietà, the last body his chisel touched." } }
    ],
    books: [
      { title: { zh: "米开朗琪罗：史诗一生（Michelangelo: His Epic Life）", en: "Michelangelo: His Epic Life" }, author: "Martin Gayford", year: "2013", publisher: "Fig Tree / Penguin", note: { zh: "最扎实的现代传记，把书信与账本里的米开朗琪罗还原成一个会疲惫、会算钱、会动笔写信的人。", en: "The most solid modern biography — Michelangelo restored to a man who tired, kept accounts and wrote letters." } },
      { title: { zh: "米开朗琪罗：艺术家、人与他的时代（Michelangelo: The Artist, the Man, and His Times）", en: "Michelangelo: The Artist, the Man, and His Times" }, author: "William E. Wallace", year: "2010", publisher: "Cambridge University Press", note: { zh: "从委托人、朋友与对手的角度，看这位大师如何在人情里做事。", en: "The master seen through patrons, friends and rivals — art as a life among people." } },
      { title: { zh: "米开朗琪罗（Michelangelo）", en: "Michelangelo" }, author: "Gilles Néret", publisher: "Taschen · Basic Art", note: { zh: "图版极佳的大开本入门，适合先看画，再读字。", en: "A generously illustrated entry point: look first, read after." } },
      { title: { zh: "西斯廷礼拜堂：新的观看（The Sistine Chapel: A New Vision）", en: "The Sistine Chapel: A New Vision" }, author: "Heinrich W. Pfeiffer", year: "2007", publisher: "Abbeville Press", note: { zh: "逐格解读天顶画，配合图版一起看最过瘾。", en: "A scene-by-scene reading of the ceiling — best enjoyed beside the plates." } }
    ],
    note: {
      zh: "他把一生都花在“不够”上：不够好，不够白，不够完整。可也正是在那些未完成的边缘，我第一次觉得石头是活的——它像人一样，会犹豫。",
      en: "He spent a lifetime on “not enough”: not good enough, not white enough, not finished enough. And it is exactly at those unfinished edges that marble first felt alive to me — hesitant, like a person."
    }
  },

  /* =================================================================
     02 · BERNINI
     ================================================================= */
  {
    id: "bernini",
    no: "02",
    birthYear: 1598,
    color: "#a1792f",
    name: { zh: "贝尼尼", en: "Bernini" },
    full: { zh: "吉安·洛伦佐·贝尼尼", en: "Gian Lorenzo Bernini" },
    years: "1598 — 1680",
    era: { zh: "巴洛克", en: "Baroque" },
    place: { zh: "意大利 · 罗马", en: "Rome, Italy" },
    epithet: { zh: "让大理石变软的人", en: "The man who made marble soft" },
    quote: {
      text: { zh: "如果说莎士比亚之于戏剧，那么贝尼尼之于雕塑——他是第一位泛欧洲的雕塑家，他的名字一出口，就带着一整套风格与目光。", en: "What Shakespeare is to drama, Bernini may be to sculpture: the first pan-European sculptor whose name is instantaneously identifiable with a particular manner and vision." },
      by: { zh: "一位艺术史学者的评语", en: "A scholar’s assessment" }
    },
    intro: {
      zh: "17 世纪的罗马，几乎每一处喷泉、教堂与广场都在讲述他的野心。他给石头以温度，把戏剧、光影和情节压进大理石，也把整座城市当成自己的剧场。",
      en: "In seventeenth-century Rome, nearly every fountain, church and square told of his ambition. He gave stone warmth, pressed theatre and light into marble, and used the whole city as his stage."
    },
    portrait: "assets/img/p-bernini.jpg",
    portraitNote: { zh: "自画像，约 1623", en: "Self-portrait, c. 1623" },
    cover: "be-apollo",
    wall: ["be-apollo", "be-teresa", "be-proserpina", "be-david", "be-baldachin", "be-fiumi"],
    timeline: [
      { y: "1598", t: { zh: "生于那不勒斯", en: "Born in Naples" }, d: { zh: "父亲彼得罗是位雕塑家，全家很快搬到罗马。", en: "His father Pietro was a sculptor; the family soon moved to Rome." } },
      { y: "1606", t: { zh: "神童时期", en: "The prodigy" }, d: { zh: "十几岁便为圣彼得大教堂做雕塑。教宗说：“这个孩子是米开朗琪罗的转世。”", en: "By his teens he was carving for St Peter’s. A pope is said to have remarked that the boy was Michelangelo’s reincarnation." } },
      { y: "1621", t: { zh: "博尔盖塞别墅", en: "The Galleria Borghese" }, d: { zh: "《劫掠普洛塞庇娜》《阿波罗与达芙妮》《大卫》接连完成——他刚二十出头。", en: "The Rape of Proserpina, Apollo and Daphne and David follow one another — he is barely in his twenties." } },
      { y: "1623", t: { zh: "乌尔班八世时代", en: "The age of Urban VIII" }, d: { zh: "出掌圣彼得大教堂工程；青铜华盖与四河喷泉相继动工。", en: "Put in charge of St Peter’s; the great bronze baldachin and the Fountain of the Four Rivers follow." } },
      { y: "1647", t: { zh: "圣特蕾莎的狂喜", en: "Ecstasy of Saint Teresa" }, d: { zh: "科尔纳罗礼拜堂落成，他把“被神击中”的一瞬变成剧场。", en: "In the Cornaro Chapel he turns the instant of being struck by God into theatre." } },
      { y: "1656", t: { zh: "圣彼得广场柱廊", en: "Piazza San Pietro colonnade" }, d: { zh: "四排共 284 根柱子环抱广场，“像母亲张开的双臂”。", en: "284 columns in four rows around the square, “like the open arms of a mother”." } },
      { y: "1665", t: { zh: "巴黎之行", en: "To Paris" }, d: { zh: "应路易十四之邀赴法，留下著名的国王胸像。", en: "Summoned by Louis XIV, he leaves the famous bust of the king behind." } },
      { y: "1680", t: { zh: "在罗马去世", en: "Dies in Rome" }, d: { zh: "11 月 28 日去世，享年 81 岁。", en: "He died on 28 November, aged eighty-one." } }
    ],
    phases: [
      {
        no: "I", name: { zh: "神童的时代", en: "The Prodigy" }, years: "1606–1622",
        text: { zh: "父亲彼得罗的作坊给了他大理石与自信。十几岁的他，已经能为罗马的教堂做圣徒像。", en: "His father’s workshop gave him marble and confidence. Still a teenager, he was already carving saints for Roman churches." },
        works: ["be-aeneas", "be-proserpina"]
      },
      {
        no: "II", name: { zh: "博尔盖塞的剧场", en: "The Borghese Theatre" }, years: "1621–1625",
        text: { zh: "红衣主教的别墅成了他的剧场：追逐、变形、掷石——大理石前所未有地“快”了起来。", en: "A cardinal’s villa became his theatre: flight, metamorphosis, the throw of a stone — marble became fast for the first time." },
        works: ["be-apollo", "be-david"]
      },
      {
        no: "III", name: { zh: "为教宗造城", en: "Building for the Popes" }, years: "1624–1651",
        text: { zh: "乌尔班八世说他是为罗马而生的。圣彼得大教堂的青铜华盖像一座会发光的舞台；纳沃纳广场的四河喷泉让整座广场跟着水声呼吸。", en: "Urban VIII said he was born for Rome. The bronze baldachin in St Peter’s is a stage that seems to give light; the Four Rivers fountain makes a whole piazza breathe with water." },
        works: ["be-baldachin", "be-fiumi"]
      },
      {
        no: "IV", name: { zh: "狂喜与暮年", en: "Ecstasy and Late Years" }, years: "1647–1674",
        text: { zh: "在信仰与衰老之间，他把最私密的一瞬刻进石头——圣特蕾莎的狂喜、路易十四的胸像，以及暮年的卢多维卡。", en: "Between faith and ageing he carved his most private instants into stone: Teresa’s ecstasy, the bust of Louis XIV, and the Ludovica of his old age." },
        works: ["be-teresa", "be-louis", "be-ludovica"]
      }
    ],
    works: [
      { id: "be-aeneas", img: "assets/img/be-aeneas.jpg", title: { zh: "埃涅阿斯、安喀塞斯和阿斯卡尼俄斯", en: "Aeneas, Anchises, and Ascanius" }, year: "1618–1619", medium: { zh: "大理石", en: "Marble" }, museum: { zh: "博尔盖塞美术馆 · 罗马", en: "Galleria Borghese · Rome" },
        note: { zh: "儿子背着父亲逃离火城——十七岁贝尼尼的早期杰作，力量的三角形已经确立。", en: "The son carries the father out of the burning city — the work of a seventeen-year-old, already a triangle of strength." } },
      { id: "be-proserpina", img: "assets/img/be-proserpina.jpg", title: { zh: "劫掠普洛塞庇娜", en: "The Rape of Proserpina" }, year: "1621–1622", medium: { zh: "大理石", en: "Marble" }, museum: { zh: "博尔盖塞美术馆 · 罗马", en: "Galleria Borghese · Rome" },
        note: { zh: "普路托的手指按进她大腿的柔软里——一块石头，被雕出了“肉”。", en: "Pluto’s fingers sink into the softness of her thigh — “flesh” carved out of stone." } },
      { id: "be-apollo", img: "assets/img/be-apollo.jpg", title: { zh: "阿波罗与达芙妮", en: "Apollo and Daphne" }, year: "1622–1625", medium: { zh: "大理石", en: "Marble" }, museum: { zh: "博尔盖塞美术馆 · 罗马", en: "Galleria Borghese · Rome" },
        note: { zh: "达芙妮的指尖正在变成月桂叶。你记得那一刻，是因为它再也停不下来——追与被追，永远凝固在变形的瞬间。", en: "Daphne’s fingertips are turning into laurel. You remember it because it cannot stop: the chase and the chased, fixed forever at the instant of transformation." },
        link: "https://galleriaborghese.beniculturali.it/en/" },
      { id: "be-david", img: "assets/img/be-david.jpg", title: { zh: "大卫", en: "David" }, year: "1623–1624", medium: { zh: "大理石", en: "Marble" }, museum: { zh: "博尔盖塞美术馆 · 罗马", en: "Galleria Borghese · Rome" },
        note: { zh: "和米开朗琪罗不同，他的大卫已经出手——你站在那儿，成了歌利亚。", en: "Unlike Michelangelo’s, his David has already released the stone — you stand there in the place of Goliath." } },
      { id: "be-baldachin", img: "assets/img/be-baldachin.jpg", title: { zh: "圣彼得大教堂青铜华盖", en: "St Peter’s Baldachin" }, year: "1624–1633", medium: { zh: "青铜与镀金", en: "Bronze and gilding" }, museum: { zh: "圣彼得大教堂 · 梵蒂冈", en: "St Peter’s Basilica · Vatican City" },
        note: { zh: "29 米高的青铜华盖，拧成麻花一样的柱子。教宗做弥撒时，祭坛上方的光会变。", en: "A twenty-nine-metre bronze canopy on twisted columns. When the Pope says Mass, the light above the altar seems to turn." } },
      { id: "be-teresa", img: "assets/img/be-teresa.jpg", title: { zh: "圣特蕾莎的狂喜", en: "Ecstasy of Saint Teresa" }, year: "1647–1652", medium: { zh: "大理石、镀金青铜与彩绘", en: "Marble, gilded bronze and paint" }, museum: { zh: "胜利圣母堂 · 罗马", en: "Santa Maria della Vittoria · Rome" },
        note: { zh: "天使的箭尖，与圣徒仰起的脸之间有一段让整个教堂都屏息的空隙。光从看不见的天窗落下来。", en: "Between the angel’s arrow and the saint’s upturned face hangs a hush that silences the whole church. Light falls from a hidden window above." } },
      { id: "be-fiumi", img: "assets/img/be-fiumi.jpg", title: { zh: "四河喷泉", en: "Fountain of the Four Rivers" }, year: "1648–1651", medium: { zh: "大理石、石灰华与青铜", en: "Marble, travertine and bronze" }, museum: { zh: "纳沃纳广场 · 罗马", en: "Piazza Navona · Rome" },
        note: { zh: "世界的四条河流围绕方尖碑，人和马在石头上和泉水一起喧哗。", en: "Four rivers of the world gather round an obelisk; figures and horses shout along with the water." } },
      { id: "be-louis", img: "assets/img/be-louis.jpg", title: { zh: "路易十四胸像", en: "Bust of Louis XIV" }, year: "1665", medium: { zh: "大理石", en: "Marble" }, museum: { zh: "卢浮宫 · 巴黎", en: "Louvre · Paris" },
        note: { zh: "他一生只见过路易一次，却为王写下了最傲慢、也最自由的雕像。", en: "He met Louis once and gave the king his most imperious — and most free — portrait." } },
      { id: "be-ludovica", img: "assets/img/be-ludovica.jpg", title: { zh: "真福卢多维卡·阿尔贝托尼", en: "Blessed Ludovica Albertoni" }, year: "1671–1674", medium: { zh: "大理石", en: "Marble" }, museum: { zh: "里帕的圣方济各堂 · 罗马", en: "San Francesco a Ripa · Rome" },
        note: { zh: "八十岁前的最后一件大雕塑，他把“狂喜”变成了几乎听不见的叹息。", en: "His last great sculpture before eighty: ecstasy reduced to something close to a whisper." } }
    ],
    museums: [
      { name: { zh: "博尔盖塞美术馆", en: "Galleria Borghese" }, city: { zh: "罗马", en: "Rome" }, text: { zh: "《阿波罗与达芙妮》《劫掠普洛塞庇娜》《大卫》都在这里——一屋子最年轻的杰作。", en: "Apollo and Daphne, the Rape of Proserpina and David are all here — a room of his youngest masterpieces." }, link: "https://galleriaborghese.beniculturali.it/en/" },
      { name: { zh: "梵蒂冈圣彼得大教堂与广场", en: "St Peter’s Basilica & Square" }, city: { zh: "梵蒂冈", en: "Vatican City" }, text: { zh: "青铜华盖与环抱广场的柱廊，他让整座建筑像在呼吸。", en: "The bronze baldachin and the colonnade that seems to breathe around the square." }, link: "https://www.vatican.va/various/basiliche/san_pietro/index_en.htm" },
      { name: { zh: "胜利圣母堂", en: "Santa Maria della Vittoria" }, city: { zh: "罗马", en: "Rome" }, text: { zh: "科尔纳罗礼拜堂——《圣特蕾莎的狂喜》。", en: "The Cornaro Chapel — the Ecstasy of Saint Teresa." } },
      { name: { zh: "纳沃纳广场", en: "Piazza Navona" }, city: { zh: "罗马", en: "Rome" }, text: { zh: "四河喷泉，连同身后的圣依搦斯教堂立面都出自他手。", en: "The Fountain of the Four Rivers, with the façade of Sant’Agnese behind it, also his." } },
      { name: { zh: "卢浮宫", en: "Musée du Louvre" }, city: { zh: "巴黎", en: "Paris" }, text: { zh: "路易十四胸像——一次短暂会面的长久回响。", en: "The bust of Louis XIV — the long echo of a single meeting." }, link: "https://www.louvre.fr/en" }
    ],
    books: [
      { title: { zh: "贝尼尼：他的生活与他的罗马（Bernini: His Life and His Rome）", en: "Bernini: His Life and His Rome" }, author: "Franco Mormando", year: "2011", publisher: "University of Chicago Press", note: { zh: "把贝尼尼放回罗马的街道、宫廷与人情里，写得像一部时代剧。", en: "Bernini put back into the streets, court and gossip of Rome — it reads like a period drama." } },
      { title: { zh: "贝尼尼：罗马巴洛克的雕塑家（Bernini: The Sculptor of the Roman Baroque）", en: "Bernini: The Sculptor of the Roman Baroque" }, author: "Rudolf Wittkower", year: "1955", publisher: "Phaidon", note: { zh: "艺术史家的经典研究，作品分析的标杆。", en: "The classic art-historical study; the benchmark for reading his sculptures." } },
      { title: { zh: "贝尼尼：以泥塑形（Bernini: Sculpting in Clay）", en: "Bernini: Sculpting in Clay" }, author: "C. D. Dickerson III, Anthony Sigel, Ian Wardropper", year: "2012", publisher: "The Metropolitan Museum of Art / Yale", note: { zh: "看泥稿如何变成大理石——创作现场的“火候”。", en: "How clay sketches become marble — the heat of the workshop." } },
      { title: { zh: "贝尼尼传（The Life of Gian Lorenzo Bernini）", en: "The Life of Gian Lorenzo Bernini" }, author: "Domenico Bernini（英译 Franco Mormando）", year: "2011", publisher: "Penn State University Press", note: { zh: "儿子写父亲的传记，一份带着深情也带着距离的一手文献。", en: "The son’s life of the father — a primary source, tender and distant at once." } }
    ],
    note: {
      zh: "贝尼尼从不掩饰他想打动你。他要你停下、抬头、倒吸一口气——很直白，很热烈。我喜欢他这种不讲道理的感染力：站在《圣特蕾莎》前，理性是最后才赶到的东西。",
      en: "Bernini never hid his wish to move you. He wants you to stop, look up, catch your breath — direct, ardent, unashamed. I love that unreasoning power: in front of the Ecstasy of Saint Teresa, reason is the last thing to arrive."
    }
  },

  /* =================================================================
     03 · TURNER
     ================================================================= */
  {
    id: "turner",
    no: "03",
    birthYear: 1775,
    color: "#ad813f",
    name: { zh: "透纳", en: "Turner" },
    full: { zh: "约瑟夫·马洛德·威廉·透纳", en: "Joseph Mallord William Turner" },
    years: "1775 — 1851",
    era: { zh: "浪漫主义", en: "Romanticism" },
    place: { zh: "英国 · 伦敦", en: "London, England" },
    epithet: { zh: "用光淹没世界", en: "Flooding the world with light" },
    quote: {
      text: { zh: "太阳就是上帝。", en: "The sun is God." },
      by: { zh: "据传为临终之言，1851", en: "Attributed, said to be his last words, 1851" }
    },
    intro: {
      zh: "伦敦理发师的儿子，14 岁进皇家艺术学院，27 岁成为院士。他一生画风暴与雾，晚年把形都交给了光——莫奈和印象派都曾在伦敦看过他。",
      en: "Son of a London barber, admitted to the Royal Academy at fourteen, a full Academician at twenty-seven. He painted storms and mist like no one before him, and in old age gave form over to light — Monet and the Impressionists came to London to see him."
    },
    portrait: "assets/img/p-turner.jpg",
    portraitNote: { zh: "自画像，1799", en: "Self-portrait, 1799" },
    cover: "tu-temeraire",
    wall: ["tu-temeraire", "tu-slave", "tu-rainsteam", "tu-hannibal", "tu-burning", "tu-snowstorm"],
    timeline: [
      { y: "1775", t: { zh: "生于伦敦考文特花园", en: "Born in Covent Garden" }, d: { zh: "父亲是理发师，母亲早逝；少年时便帮父亲给出售的画片上色。", en: "His father was a barber; his mother died young. As a boy he coloured prints for sale in the shop." } },
      { y: "1789", t: { zh: "皇家艺术学院", en: "Royal Academy" }, d: { zh: "14 岁入学；次年第一次在年展上展出作品。", en: "Admitted at fourteen; exhibited at the Academy’s annual show the following year." } },
      { y: "1796", t: { zh: "第一幅油画", en: "First oil" }, d: { zh: "《海上渔夫》在学院展出，评论家开始注意这个年轻人。", en: "Fishermen at Sea hangs at the Academy, and critics begin to watch the young man." } },
      { y: "1802", t: { zh: "首次欧陆之行", en: "First continental tour" }, d: { zh: "阿尔卑斯山与巴黎卢浮宫——他开始把风景当作情感来画。", en: "The Alps and the Louvre — he begins to paint landscape as feeling." } },
      { y: "1812", t: { zh: "崇高的风暴", en: "The sublime" }, d: { zh: "《暴风雪：汉尼拔翻越阿尔卑斯山》——人在自然面前只剩一团暗影。", en: "Snow Storm: Hannibal — before nature, humanity is only a shadow." } },
      { y: "1839", t: { zh: "晚年的光", en: "Late light" }, d: { zh: "《被拖去解体的战舰无畏号》《奴隶船》《雨、蒸汽和速度》接连问世。", en: "The Fighting Temeraire, The Slave Ship and Rain, Steam and Speed follow one another." } },
      { y: "1851", t: { zh: "在切尔西去世", en: "Dies in Chelsea" }, d: { zh: "他把大量作品遗赠给国家，成为今天泰特美术馆的“透纳遗赠”。", en: "He left a vast body of work to the nation — the Turner Bequest at Tate." } }
    ],
    phases: [
      {
        no: "I", name: { zh: "制图师的眼睛", en: "The Draughtsman’s Eye" }, years: "1789–1802",
        text: { zh: "早年他画建筑、画地形，线条精确得像测绘——但海和雾已经在画框边缘试探。", en: "He began with buildings and topography, line as exact as a surveyor’s — but sea and mist were already pressing at the edges of the frame." },
        works: ["tu-fishermen"]
      },
      {
        no: "II", name: { zh: "崇高的风暴", en: "The Sublime" }, years: "1802–1835",
        text: { zh: "阿尔卑斯山教会他：风景可以像历史画一样吓人。《汉尼拔》与《上议院大火》里，人是被光吞没的。", en: "The Alps taught him that landscape could terrify like a history painting. In Hannibal and the Burning of the Houses, people are swallowed by light." },
        works: ["tu-hannibal", "tu-burning"]
      },
      {
        no: "III", name: { zh: "光吞没了形", en: "Light Devours Form" }, years: "1835–1843",
        text: { zh: "《无畏号》《奴隶船》《暴风雪》——船、火、海都化进了呼吸一样的笔触。英国最伟大的画家开始“看不见”了。", en: "The Temeraire, The Slave Ship, the Snow Storm — ship, fire and sea dissolve into breath-like strokes. Britain’s greatest painter begins to “not see”." },
        works: ["tu-temeraire", "tu-slave", "tu-snowstorm"]
      },
      {
        no: "IV", name: { zh: "最后的雾", en: "The Last Mist" }, years: "1842–1851",
        text: { zh: "《雨、蒸汽和速度》像一列迎面开来的火车，《诺勒姆城堡》只剩下光。他早已替二十世纪探了路。", en: "Rain, Steam and Speed is a train coming straight at you; Norham Castle is nothing but light. He had already scouted the road for the twentieth century." },
        works: ["tu-rigi", "tu-light", "tu-rainsteam", "tu-norham"]
      }
    ],
    works: [
      { id: "tu-fishermen", img: "assets/img/tu-fishermen.jpg", title: { zh: "海上渔夫", en: "Fishermen at Sea" }, year: "1796", medium: { zh: "布面油画", en: "Oil on canvas" }, museum: { zh: "泰特不列颠 · 伦敦", en: "Tate Britain · London" },
        note: { zh: "21 岁，皇家艺术学院年展的第一幅油画。月光、礁石和一条小灯船——他一生所有的夜都从这里开始。", en: "Twenty-one, his first oil at the Royal Academy. Moonlight, a ledge of rock, one lantern-lit boat — every night he would paint begins here." },
        link: "https://www.tate.org.uk/art/artworks/turner-fishermen-at-sea-t01512" },
      { id: "tu-hannibal", img: "assets/img/tu-hannibal.jpg", title: { zh: "暴风雪：汉尼拔翻越阿尔卑斯山", en: "Snow Storm: Hannibal and his Army Crossing the Alps" }, year: "1812", medium: { zh: "布面油画", en: "Oil on canvas" }, museum: { zh: "泰特不列颠 · 伦敦", en: "Tate Britain · London" },
        note: { zh: "整支军队被卷进雪雾，太阳像一个模糊的橙点。历史在自然面前，只剩一团暗影。", en: "An entire army swallowed by snow; the sun a blurred orange disc. Before nature, history is only shadow." } },
      { id: "tu-burning", img: "assets/img/tu-burning.jpg", title: { zh: "上议院和下议院的火灾", en: "The Burning of the Houses of Lords and Commons" }, year: "1834", medium: { zh: "布面油画", en: "Oil on canvas" }, museum: { zh: "克利夫兰艺术博物馆 · 克利夫兰", en: "Cleveland Museum of Art · Cleveland" },
        note: { zh: "他亲眼看着议会大厦烧了一夜，第二天就搭船画速写。火焰像水一样漫过泰晤士河。", en: "He watched Parliament burn through the night and was on a boat sketching by morning. Flames poured across the Thames like water." } },
      { id: "tu-temeraire", img: "assets/img/tu-temeraire.jpg", title: { zh: "被拖去解体的战舰无畏号", en: "The Fighting Temeraire" }, year: "1839", medium: { zh: "布面油画", en: "Oil on canvas" }, museum: { zh: "英国国家美术馆 · 伦敦", en: "The National Gallery · London" },
        note: { zh: "一艘老战船被蒸汽拖船拖向拆解场。夕阳、新旧的交替——2005 年被英国公众票选为最伟大的英国画。", en: "An old warship towed by a steam tug to the breaker’s yard. Sunset, the passing of one age into another — voted Britain’s greatest painting in 2005." },
        link: "https://www.nationalgallery.org.uk/paintings/joseph-mallord-william-turner-the-fighting-temeraire" },
      { id: "tu-slave", img: "assets/img/tu-slave.jpg", title: { zh: "奴隶船", en: "The Slave Ship" }, year: "1840", medium: { zh: "布面油画", en: "Oil on canvas" }, museum: { zh: "波士顿美术馆 · 波士顿", en: "Museum of Fine Arts · Boston" },
        note: { zh: "落日的金子底下，是手铐和正在被海水吞没的人。最华丽的光，照着最残忍的事。", en: "Beneath the gold of the sunset: shackles, and bodies sinking into the sea. The most gorgeous light lights the most terrible thing." } },
      { id: "tu-snowstorm", img: "assets/img/tu-snowstorm.jpg", title: { zh: "暴风雪：汽船离开港口", en: "Snow Storm: Steam-Boat off a Harbour’s Mouth" }, year: "1842", medium: { zh: "布面油画", en: "Oil on canvas" }, museum: { zh: "泰特不列颠 · 伦敦", en: "Tate Britain · London" },
        note: { zh: "据说他把自己绑在船桅上看了四小时，才画出这场漩涡。后人争论他到底有没有真的上过船。", en: "He said he had himself lashed to a mast for four hours to watch this whirlpool. Whether he really did is still argued." } },
      { id: "tu-rigi", img: "assets/img/tu-rigi.jpg", title: { zh: "蓝色的瑞吉山", en: "The Blue Rigi" }, year: "1842", medium: { zh: "纸本水彩", en: "Watercolour on paper" }, museum: { zh: "泰特不列颠 · 伦敦", en: "Tate Britain · London" },
        note: { zh: "清晨的瑞吉山只剩一个蓝色的影子，湖上有一只小船。他用水彩画出了“看完就忘不掉”的雾。", en: "Mount Rigi at dawn, no more than a blue shadow with one boat on the lake. Watercolour as mist you cannot forget." } },
      { id: "tu-light", img: "assets/img/tu-light.jpg", title: { zh: "光与色（歌德理论）——大洪水后的清晨", en: "Light and Colour (Goethe’s Theory) – The Morning after the Deluge" }, year: "1843", medium: { zh: "布面油画", en: "Oil on canvas" }, museum: { zh: "泰特不列颠 · 伦敦", en: "Tate Britain · London" },
        note: { zh: "晚年的他把画变成了一轮旋转的太阳。连标题都是在和歌德讨论颜色。", en: "Late Turner turns the canvas into a spinning sun — even the title argues colour with Goethe." } },
      { id: "tu-rainsteam", img: "assets/img/tu-rainsteam.jpg", title: { zh: "雨、蒸汽和速度", en: "Rain, Steam and Speed" }, year: "1844", medium: { zh: "布面油画", en: "Oil on canvas" }, museum: { zh: "英国国家美术馆 · 伦敦", en: "The National Gallery · London" },
        note: { zh: "一列火车从雨雾里迎面冲来。左下方还有一只奔跑的野兔——速度第一次成为画的主角。", en: "A train bursts out of rain and mist head-on. A hare runs ahead of it, lower left — speed becomes the subject of painting for the first time." },
        link: "https://www.nationalgallery.org.uk/paintings/joseph-mallord-william-turner-rain-steam-and-speed-the-great-western-railway" },
      { id: "tu-norham", img: "assets/img/tu-norham.jpg", title: { zh: "诺勒姆城堡·日出", en: "Norham Castle, Sunrise" }, year: "c. 1845", medium: { zh: "布面油画", en: "Oil on canvas" }, museum: { zh: "泰特不列颠 · 伦敦", en: "Tate Britain · London" },
        note: { zh: "城堡几乎看不清了，只剩一片发着光的蓝。它像是莫奈《日出·印象》的远房祖先。", en: "The castle has almost dissolved into a glowing blue. It looks like a distant ancestor of Monet’s Impression, Sunrise." } }
    ],
    museums: [
      { name: { zh: "泰特不列颠", en: "Tate Britain" }, city: { zh: "伦敦", en: "London" }, text: { zh: "“透纳遗赠”：约三万件作品，从速写到最后的雾。", en: "The Turner Bequest: some 30,000 works, from early sketches to the last mist." }, link: "https://www.tate.org.uk/visit/tate-britain" },
      { name: { zh: "英国国家美术馆", en: "The National Gallery" }, city: { zh: "伦敦", en: "London" }, text: { zh: "《无畏号》与《雨、蒸汽和速度》。", en: "The Fighting Temeraire and Rain, Steam and Speed." }, link: "https://www.nationalgallery.org.uk/" },
      { name: { zh: "波士顿美术馆", en: "Museum of Fine Arts" }, city: { zh: "波士顿", en: "Boston" }, text: { zh: "《奴隶船》。", en: "The Slave Ship." }, link: "https://www.mfa.org/" },
      { name: { zh: "克利夫兰艺术博物馆", en: "Cleveland Museum of Art" }, city: { zh: "克利夫兰", en: "Cleveland" }, text: { zh: "《上议院和下议院的火灾》。", en: "The Burning of the Houses of Lords and Commons." }, link: "https://www.clevelandart.org/" },
      { name: { zh: "大都会艺术博物馆", en: "The Metropolitan Museum of Art" }, city: { zh: "纽约", en: "New York" }, text: { zh: "威尼斯组画与大量水彩。", en: "Venice watercolours and works on paper." }, link: "https://www.metmuseum.org/" }
    ],
    books: [
      { title: { zh: "透纳（Turner）", en: "Turner" }, author: "Michael Bockemühl", publisher: "Taschen · Basic Art", note: { zh: "一册轻巧的入口，把“光的世界”讲得清清楚楚。", en: "A light-footed entry point that makes his “world of light” clear." } },
      { title: { zh: "透纳：奇妙的心智（J. M. W. Turner: “A Wonderful Range of Mind”）", en: "J. M. W. Turner: “A Wonderful Range of Mind”" }, author: "John Gage", year: "1987", publisher: "Yale University Press", note: { zh: "关于色彩与观看的经典研究，读透纳绕不开的一本。", en: "The classic study of colour and seeing — unavoidable for reading Turner." } },
      { title: { zh: "透纳：非凡的一生与时代（Turner: The Extraordinary Life and Momentous Times of J. M. W. Turner）", en: "Turner: The Extraordinary Life and Momentous Times of J. M. W. Turner" }, author: "Franny Moyle", year: "2016", publisher: "Viking", note: { zh: "把画家的倔强、吝啬与深情一并写进时代里。", en: "The painter’s stubbornness, meanness and tenderness, all set in their times." } },
      { title: { zh: "现代画家（Modern Painters）", en: "Modern Painters" }, author: "John Ruskin", year: "1843", note: { zh: "为透纳辩护的那本书——从一位年轻批评家的笔下，透纳成为“现代”的开端。", en: "The defence of Turner — from a young critic’s pen, Turner becomes the beginning of the modern." } }
    ],
    note: {
      zh: "透纳让我相信，风景画可以是关于人的：我们对风暴的恐惧、对落日的贪恋，都在那些快要化开的颜料里。他越到晚年越“看不见”，却越接近我们闭眼时看见的世界。",
      en: "Turner convinces me that a landscape can be about being human: our fear of storms and our greed for sunsets are all there in paint about to dissolve. The older he got, the less he “saw” — and the closer he came to the world we see with eyes closed."
    }
  },

  /* =================================================================
     04 · MONET
     ================================================================= */
  {
    id: "monet",
    no: "04",
    birthYear: 1840,
    color: "#4f7a80",
    name: { zh: "莫奈", en: "Monet" },
    full: { zh: "克洛德·莫奈", en: "Claude Monet" },
    years: "1840 — 1926",
    era: { zh: "印象派", en: "Impressionism" },
    place: { zh: "法国 · 巴黎 / 吉维尼", en: "Paris & Giverny, France" },
    epithet: { zh: "守着一池水，画了一辈子光", en: "A lifetime of light, kept in one pond" },
    quote: {
      text: { zh: "色彩是我日复一日的痴迷，是我的喜悦，也是我的折磨。", en: "Colour is my day-long obsession, my joy and my torment." },
      by: { zh: "约 1908 年访谈", en: "Interview, c. 1908" }
    },
    intro: {
      zh: "诺曼底勒阿弗尔长大的孩子，后来把整个印象派的名字，写进了自己一幅画的标题里。他一生追着光跑：塞纳河、火车站、干草堆、鲁昂大教堂，最后停在吉维尼的睡莲池边。",
      en: "A boy from Le Havre who would put the name of Impressionism into the title of a painting. He chased light all his life — the Seine, a railway station, haystacks, Rouen Cathedral — and finally stopped beside the water-lily pond at Giverny."
    },
    portrait: "assets/img/p-monet.jpg",
    portraitNote: { zh: "Nadar 摄，1899", en: "Photograph by Nadar, 1899" },
    cover: "mo-impression",
    wall: ["mo-impression", "mo-parasol", "mo-poppies", "mo-haystacks", "mo-lilies", "mo-rouen"],
    timeline: [
      { y: "1840", t: { zh: "生于巴黎，童年在勒阿弗尔", en: "Born in Paris, raised in Le Havre" }, d: { zh: "父亲是杂货商；少年时他因漫画小有名气。", en: "His father was a grocer; as a boy he was known locally for caricatures." } },
      { y: "1858", t: { zh: "遇见布丹", en: "Meets Boudin" }, d: { zh: "风景画家布丹带他到户外作画：“像鸟唱歌一样，画眼前的东西。”", en: "Eugène Boudin took him outdoors to paint: “paint what is in front of you, as a bird sings.”" } },
      { y: "1862", t: { zh: "巴黎·格莱尔画室", en: "Studio of Gleyre" }, d: { zh: "与雷诺阿、巴齐耶、西斯莱结为好友，开始户外写生。", en: "He befriends Renoir, Bazille and Sisley and begins painting en plein air." } },
      { y: "1872", t: { zh: "印象·日出", en: "Impression, Sunrise" }, d: { zh: "1874 年首届印象派展览，批评家以“印象”讽刺，反而命名了一个时代。", en: "Mocked as a mere “impression” at the 1874 exhibition — and the name stuck for an age." } },
      { y: "1877", t: { zh: "圣拉扎尔火车站", en: "Gare Saint-Lazare" }, d: { zh: "他请站长停工、让火车冒烟，只为画蒸汽与光。", en: "He asked for the trains to be held and kept in steam, just to paint vapour and light." } },
      { y: "1883", t: { zh: "搬进吉维尼", en: "Moves to Giverny" }, d: { zh: "在这里住了 43 年，亲手造了花园和睡莲池。", en: "He lived here for forty-three years and made the garden and the lily pond himself." } },
      { y: "1890", t: { zh: "系列画", en: "The series" }, d: { zh: "干草堆、白杨、鲁昂大教堂——同一对象在不同光下反复画。", en: "Haystacks, poplars, Rouen Cathedral — one subject painted again and again in different light." } },
      { y: "1926", t: { zh: "在吉维尼去世", en: "Dies at Giverny" }, d: { zh: "晚年白内障几乎夺走视力，睡莲反而越画越大、越像梦。", en: "Cataracts had almost taken his sight; the water lilies grew larger and more dreamlike." } }
    ],
    phases: [
      {
        no: "I", name: { zh: "勒阿弗尔的少年", en: "Le Havre Beginnings" }, years: "1858–1870",
        text: { zh: "布丹把他带到大自然面前：不要画“风景”，画空气。《喜鹊》里，连雪都是彩色的。", en: "Boudin placed him in front of nature: do not paint “landscape”, paint air. In The Magpie, even snow is full of colour." },
        works: ["mo-magpie"]
      },
      {
        no: "II", name: { zh: "印象的诞生", en: "The Birth of Impressionism" }, years: "1872–1877",
        text: { zh: "《日出·印象》引来嘲笑，却成了新流派的名字；《撑阳伞的女人》把妻子和风一起画进了蓝天；《圣拉扎尔站》让蒸汽成了城市的主角。", en: "Impression, Sunrise was laughed at and named a movement; Woman with a Parasol painted his wife and the wind into the same blue sky; Gare Saint-Lazare made steam the hero of the city." },
        works: ["mo-impression", "mo-poppies", "mo-parasol", "mo-gare"]
      },
      {
        no: "III", name: { zh: "光的系列", en: "The Series" }, years: "1890–1894",
        text: { zh: "同一堆干草、同一面石墙——他要画的不是物体，是时间。", en: "The same heap of hay, the same stone façade — what he paints is not the object but time." },
        works: ["mo-haystacks", "mo-rouen"]
      },
      {
        no: "IV", name: { zh: "吉维尼的睡莲", en: "Water Lilies at Giverny" }, years: "1899–1926",
        text: { zh: "花园成了他的画室。晚年，水面上的倒影与天空连成一片，几乎没有了地平线；伦敦议会大厦的雾则变成了紫与金。", en: "The garden became his studio. In old age the reflections and the sky merge, almost without horizon; the fog of the Houses of Parliament turns purple and gold." },
        works: ["mo-lilies", "mo-garden", "mo-parliament"]
      }
    ],
    works: [
      { id: "mo-magpie", img: "assets/img/mo-magpie.jpg", title: { zh: "喜鹊", en: "The Magpie" }, year: "1868–1869", medium: { zh: "布面油画", en: "Oil on canvas" }, museum: { zh: "奥赛博物馆 · 巴黎", en: "Musée d’Orsay · Paris" },
        note: { zh: "一只黑鸟落在雪地栅门上——莫奈第一次画出“雪是彩色的”。", en: "A black bird on a snowbound gate — and snow, for the first time, is full of colour." } },
      { id: "mo-impression", img: "assets/img/mo-impression.jpg", title: { zh: "印象·日出", en: "Impression, Sunrise" }, year: "1872", medium: { zh: "布面油画", en: "Oil on canvas" }, museum: { zh: "玛摩丹莫奈美术馆 · 巴黎", en: "Musée Marmottan Monet · Paris" },
        note: { zh: "勒阿弗尔的港口，一轮橘红的太阳，和一道几乎看不清的小船。1874 年展出时被讥为“印象”——名字从此留了下来。", en: "Le Havre harbour: an orange sun, and boats you can barely see. Mocked as a mere “impression” in 1874 — and the name stuck." },
        link: "https://www.marmottan.fr/" },
      { id: "mo-poppies", img: "assets/img/mo-poppies.jpg", title: { zh: "阿让特伊的罂粟花田", en: "Poppies (The Poppy Field near Argenteuil)" }, year: "1873", medium: { zh: "布面油画", en: "Oil on canvas" }, museum: { zh: "奥赛博物馆 · 巴黎", en: "Musée d’Orsay · Paris" },
        note: { zh: "近处的罂粟是笔触，远处的也是；红绿之间，夏天在晃。", en: "The poppies near are brushstrokes; so are the ones far away. Between red and green, summer sways." } },
      { id: "mo-parasol", img: "assets/img/mo-parasol.jpg", title: { zh: "撑阳伞的女人", en: "Woman with a Parasol – Madame Monet and Her Son" }, year: "1875", medium: { zh: "布面油画", en: "Oil on canvas" }, museum: { zh: "美国国家美术馆 · 华盛顿", en: "National Gallery of Art · Washington" },
        note: { zh: "从低处仰望妻子卡米耶和儿子。风、云和她裙摆的弧线，全都在同一口气里。", en: "Looking up at his wife Camille and their son. Wind, cloud and the arc of her dress, all in one breath." },
        link: "https://www.nga.gov/" },
      { id: "mo-gare", img: "assets/img/mo-gare.jpg", title: { zh: "诺曼底号列车的到来，圣拉扎尔火车站", en: "Arrival of the Normandy Train, Gare Saint-Lazare" }, year: "1877", medium: { zh: "布面油画", en: "Oil on canvas" }, museum: { zh: "芝加哥艺术博物馆 · 芝加哥", en: "Art Institute of Chicago · Chicago" },
        note: { zh: "蒸汽、玻璃顶棚和刚进站的火车——现代城市的第一幅“印象”。", en: "Steam, a glass roof and the arriving train — the modern city’s first “impression”." } },
      { id: "mo-haystacks", img: "assets/img/mo-haystacks.jpg", title: { zh: "干草堆（夏末）", en: "Haystacks (End of Summer)" }, year: "1890–1891", medium: { zh: "布面油画", en: "Oil on canvas" }, museum: { zh: "芝加哥艺术博物馆 · 芝加哥", en: "Art Institute of Chicago · Chicago" },
        note: { zh: "他为这堆草画了二十多张：同一堆草，在不同时刻有不同的颜色。", en: "He painted this stack more than twenty times: the same hay, a different colour at every hour." } },
      { id: "mo-rouen", img: "assets/img/mo-rouen.jpg", title: { zh: "鲁昂大教堂", en: "Rouen Cathedral" }, year: "1892–1894", medium: { zh: "布面油画", en: "Oil on canvas" }, museum: { zh: "奥赛博物馆等 · 巴黎及各地", en: "Musée d’Orsay and others · Paris & elsewhere" },
        note: { zh: "同一面教堂正面，从晨光画到暮色——石头的颜色其实是光的颜色。", en: "One cathedral façade, from dawn to dusk — the colour of stone turns out to be the colour of light." } },
      { id: "mo-lilies", img: "assets/img/mo-lilies.jpg", title: { zh: "睡莲", en: "Water Lilies" }, year: "1899–1926", medium: { zh: "布面油画", en: "Oil on canvas" }, museum: { zh: "橘园美术馆、奥赛博物馆等 · 巴黎及各地", en: "Musée de l’Orangerie, Musée d’Orsay and others" },
        note: { zh: "池水、倒影、天空、云，没有地平线，也没有岸。这是他送给二十世纪的一扇窗。", en: "Water, reflection, sky, cloud — no horizon and no shore. A window he left open for the twentieth century." } },
      { id: "mo-garden", img: "assets/img/mo-garden.jpg", title: { zh: "吉维尼的花园", en: "The Artist’s Garden at Giverny" }, year: "1900", medium: { zh: "布面油画", en: "Oil on canvas" }, museum: { zh: "奥赛博物馆 · 巴黎", en: "Musée d’Orsay · Paris" },
        note: { zh: "他自己造的花园：花架、小径与一排向光生长的花。这是他最幸福的一张画。", en: "The garden he made himself: trellises, paths and flowers all leaning toward the light. His happiest picture." } },
      { id: "mo-parliament", img: "assets/img/mo-parliament.jpg", title: { zh: "日落时的英国议会大厦", en: "The Houses of Parliament, Sunset" }, year: "1903", medium: { zh: "布面油画", en: "Oil on canvas" }, museum: { zh: "美国国家美术馆 · 华盛顿 / 苏黎世美术馆等", en: "National Gallery of Art · Washington / Kunsthaus Zürich and others" },
        note: { zh: "伦敦的雾变成了紫色和金色。他说：“没有雾，伦敦就不会这么美。”", en: "London fog turned purple and gold. Without the fog, he said, London would not be beautiful." } }
    ],
    museums: [
      { name: { zh: "玛摩丹莫奈美术馆", en: "Musée Marmottan Monet" }, city: { zh: "巴黎", en: "Paris" }, text: { zh: "《印象·日出》与莫奈晚年的私人收藏。", en: "Impression, Sunrise and the late private collection." }, link: "https://www.marmottan.fr/" },
      { name: { zh: "奥赛博物馆", en: "Musée d’Orsay" }, city: { zh: "巴黎", en: "Paris" }, text: { zh: "《罂粟花田》《喜鹊》《吉维尼的花园》与鲁昂系列。", en: "Poppies, The Magpie, The Artist’s Garden and the Rouen series." }, link: "https://www.musee-orsay.fr/en" },
      { name: { zh: "橘园美术馆", en: "Musée de l’Orangerie" }, city: { zh: "巴黎", en: "Paris" }, text: { zh: "两间椭圆展厅里的《睡莲》全景——莫奈留给巴黎的礼物。", en: "The great Water Lilies cycle in two oval rooms — Monet’s gift to Paris." }, link: "https://www.musee-orangerie.fr/en" },
      { name: { zh: "莫奈故居与花园", en: "Fondation Monet" }, city: { zh: "吉维尼", en: "Giverny" }, text: { zh: "那座他亲手造了四十年的花园，画里的睡莲池还在。", en: "The garden he built for forty years; the lily pond of the paintings is still there." }, link: "https://fondation-monet.com/en/" },
      { name: { zh: "芝加哥艺术博物馆", en: "Art Institute of Chicago" }, city: { zh: "芝加哥", en: "Chicago" }, text: { zh: "《干草堆》与《圣拉扎尔站》。", en: "Haystacks and Arrival of the Normandy Train." }, link: "https://www.artic.edu/" },
      { name: { zh: "美国国家美术馆", en: "National Gallery of Art" }, city: { zh: "华盛顿", en: "Washington" }, text: { zh: "《撑阳伞的女人》与《议会大厦》。", en: "Woman with a Parasol and the Houses of Parliament." }, link: "https://www.nga.gov/" }
    ],
    books: [
      { title: { zh: "莫奈：印象派的胜利（Monet: The Triumph of Impressionism）", en: "Monet: The Triumph of Impressionism" }, author: "Daniel Wildenstein", publisher: "Taschen", note: { zh: "最全的作品年表与图版，一本可以当画册收藏的厚书。", en: "The fullest catalogue and plates — a book to own as an album." } },
      { title: { zh: "莫奈（Monet）", en: "Monet" }, author: "Christoph Heinrich", publisher: "Taschen · Basic Art", note: { zh: "轻巧的入门，适合先认识他的颜色。", en: "A compact introduction to his colour." } },
      { title: { zh: "莫奈本人（Monet by Himself）", en: "Monet by Himself" }, author: "Richard Kendall（编）", year: "1989", note: { zh: "他自己的书信与访谈——比任何传记都更直接。", en: "His own letters and interviews — more direct than any biography." } },
      { title: { zh: "不为人知的莫奈：色粉画与素描（The Unknown Monet: Pastels and Drawings）", en: "The Unknown Monet: Pastels and Drawings" }, author: "James A. Ganz & Richard Kendall", year: "2007", publisher: "Clark Art Institute / Yale", note: { zh: "在油画之外，补上他“手稿”的那一面。", en: "The draftsman beside the painter." } }
    ],
    note: {
      zh: "莫奈教给我的事很朴素：同一件事物，多看几次，每一次都不同，而且都值得。他老了以后眼睛几乎看不见，画的睡莲反而越来越像梦。也许真正的看见，从来不是用眼睛。",
      en: "What Monet taught me is plain: look at the same thing again and again and it is different every time — and every time worth it. Nearly blind at the end, his water lilies grew more and more like a dream. Perhaps real seeing was never done with the eyes."
    }
  },

  /* =================================================================
     05 · CLARENCE GAGNON
     ================================================================= */
  {
    id: "gagnon",
    no: "05",
    birthYear: 1881,
    color: "#4d6a88",
    name: { zh: "克拉伦斯·加尼翁", en: "Clarence Gagnon" },
    full: { zh: "克拉伦斯·阿尔方斯·加尼翁", en: "Clarence Alphonse Gagnon" },
    years: "1881 — 1942",
    era: { zh: "现代 · 北境", en: "Modern North" },
    place: { zh: "加拿大 · 蒙特利尔 / 夏勒瓦", en: "Montreal & Charlevoix, Canada" },
    epithet: { zh: "把魁北克的冬天画成一首歌", en: "Quebec’s winter, painted like a song" },
    intro: {
      zh: "法裔加拿大画家、版画家与插画家，生于蒙特利尔。他把劳伦琴山区与夏勒瓦的雪、木屋、马拉雪橇画成了那个国家最动人的风景，也为《玛丽亚·夏普德莱纳》留下的插图成为传世之作。",
      en: "French-Canadian painter, printmaker and illustrator, born in Montreal. He painted the snow, cabins and horse-drawn sleighs of the Laurentians and Charlevoix into some of Canada’s most beloved landscapes, and his illustrations for Maria Chapdelaine became an heirloom of the country’s book art."
    },
    portrait: "assets/img/p-gagnon.jpg",
    portraitNote: { zh: "档案照片", en: "Archival photograph" },
    cover: "ga-carriole",
    wall: ["ga-carriole", "ga-winter", "ga-homestead", "ga-iceharvest", "ga-dinard", "ga-birch"],
    timeline: [
      { y: "1881", t: { zh: "生于蒙特利尔", en: "Born in Montreal" }, d: { zh: "母亲带他去夏勒瓦的圣罗斯村度假，早早鼓励他画画。", en: "His mother took him to Sainte-Rose in Charlevoix in summer and encouraged him to draw early." } },
      { y: "1897", t: { zh: "蒙特利尔艺术协会", en: "Art Association of Montreal" }, d: { zh: "师从威廉·布莱姆纳，第一次接触到印象派的光。", en: "He studies with William Brymner and first meets Impressionist light." } },
      { y: "1904", t: { zh: "巴黎", en: "Paris" }, d: { zh: "入朱利安学院，假期到诺曼底、布列塔尼与西班牙写生。", en: "Enters the Académie Julian; sketches in Normandy, Brittany and Spain in the holidays." } },
      { y: "1907", t: { zh: "定居夏勒瓦", en: "Settles in Charlevoix" }, d: { zh: "回到加拿大，在拜圣保罗一带画雪、村庄与木屋。", en: "Back in Canada, he paints snow, villages and cabins around Baie-Saint-Paul." } },
      { y: "1913", t: { zh: "巴黎个展", en: "Paris solo show" }, d: { zh: "在巴黎举办个展——第一位在巴黎办个展的在世加拿大艺术家。", en: "A solo exhibition in Paris — the first living Canadian artist to have one." } },
      { y: "1919", t: { zh: "与露西尔·罗迪耶结婚", en: "Marries Lucile Rodier" }, d: { zh: "之后在夏勒瓦、威尼斯、鲁昂与北欧写生。", en: "Sketching trips follow to Charlevoix, Venice, Rouen and Scandinavia." } },
      { y: "1933", t: { zh: "《玛丽亚·夏普德莱纳》插图", en: "Maria Chapdelaine illustrations" }, d: { zh: "为路易·埃蒙的小说画插图，成为加拿大书籍插画的巅峰。", en: "His illustrations for Louis Hémon’s novel become the summit of Canadian book illustration." } },
      { y: "1942", t: { zh: "在蒙特利尔去世", en: "Dies in Montreal" }, d: { zh: "享年 60 岁；身后留下约 670 幅小稿。", en: "He died at sixty, leaving about 670 pochades behind." } }
    ],
    phases: [
      {
        no: "I", name: { zh: "求学与远行", en: "Study and Travel" }, years: "1904–1907",
        text: { zh: "巴黎与布列塔尼的海滩教会他光；西班牙给了他热烈的红。", en: "Paris and the beaches of Brittany taught him light; Spain gave him a passionate red." },
        works: ["ga-ole", "ga-dinard"]
      },
      {
        no: "II", name: { zh: "回到雪国", en: "Back to the Snow" }, years: "1907–1919",
        text: { zh: "他回到夏勒瓦，第一次用明亮的蓝、紫、白去画加拿大漫长的冬天，也把一列蒸汽火车放进了雪原。", en: "Back in Charlevoix he paints Canada’s long winter in bright blues, violets and whites — and sets a steam train loose in the snow." },
        works: ["ga-winter", "ga-birch", "ga-train"]
      },
      {
        no: "III", name: { zh: "雪国的史诗", en: "The Epic of the Snow" }, years: "1919–1930",
        text: { zh: "《劳伦琴的农庄》《红色雪橇》《魁北克冰桥》把日常生活画成了史诗：雪道上的车辙、冰河上的桥。", en: "A Laurentian Homestead, La Carriole rouge and Ice Bridge at Quebec turn daily life into epic: ruts in a snow lane, a bridge on the frozen river." },
        works: ["ga-icebridge", "ga-homestead", "ga-carriole"]
      },
      {
        no: "IV", name: { zh: "晚年的劳作与绝笔", en: "Late Labour and Last Works" }, years: "1933–1942",
        text: { zh: "《玛丽亚·夏普德莱纳》的插图与《采冰》——他把故土的严寒画成了一种近乎神圣的劳作。", en: "The Maria Chapdelaine illustrations and The Ice Harvest — the cold of his homeland painted as something close to sacred labour." },
        works: ["ga-iceharvest"]
      }
    ],
    works: [
      { id: "ga-ole", img: "assets/img/ga-ole.jpg", title: { zh: "奥莱！", en: "Olé!" }, year: "1906", medium: { zh: "布面油画", en: "Oil on canvas" },
        note: { zh: "西班牙之夜：舞者、吉他手与烛光。留学时期最热烈的一张。", en: "A Spanish night: dancer, guitarist and candlelight. His most ardent student picture." } },
      { id: "ga-dinard", img: "assets/img/ga-dinard.jpg", title: { zh: "迪纳尔海滩", en: "La plage de Dinard" }, year: "1909", medium: { zh: "布面油画", en: "Oil on canvas" }, museum: { zh: "蒙特利尔美术博物馆 · 蒙特利尔", en: "Montreal Museum of Fine Arts · Montreal" },
        note: { zh: "留学巴黎时期的作品。布列塔尼的海风、浅色的沙，和后来他画雪时用的是同一双眼睛。", en: "From his Paris student years. The sea wind of Brittany and its pale sand — the same eye that would later paint snow." } },
      { id: "ga-winter", img: "assets/img/ga-winter.jpg", title: { zh: "劳伦琴之冬", en: "In the Laurentians, Winter" }, year: "1910", medium: { zh: "布面油画", en: "Oil on canvas" }, museum: { zh: "加拿大国家美术馆 · 渥太华", en: "National Gallery of Canada · Ottawa" },
        note: { zh: "雪不是白的：蓝、紫、灰、赭都在雪里。他让寒冷有了颜色。", en: "Snow is not white: blue, violet, grey and ochre all live in it. He gave cold a colour." } },
      { id: "ga-birch", img: "assets/img/ga-birch.webp", title: { zh: "三月白桦林", en: "March in the Birch Woods" }, year: "c. 1910s", medium: { zh: "布面油画", en: "Oil on canvas" },
        note: { zh: "白桦的枝条像一夜之间写满的诗行。", en: "The birches look like lines of poetry written overnight." } },
      { id: "ga-train", img: "assets/img/ga-train.jpg", title: { zh: "冬日列车", en: "Train in Winter" }, year: "c. 1913–1914", medium: { zh: "布面油画", en: "Oil on canvas" }, museum: { zh: "私人收藏", en: "Private collection" },
        note: { zh: "一列蒸汽火车从雪原里穿过——现代与荒寒在同一个画框里。", en: "A steam train cuts through the snowfield — the modern and the wild in one frame." } },
      { id: "ga-icebridge", img: "assets/img/ga-icebridge.jpg", title: { zh: "魁北克冰桥", en: "Ice Bridge, Quebec" }, year: "1920", medium: { zh: "布面油画", en: "Oil on canvas" },
        note: { zh: "圣劳伦斯河封冻，人们竟在冰上搭起桥来。那是旧日魁北克最惊险的冬天仪式。", en: "The St Lawrence froze and people built a bridge across the ice — the most daring winter ritual of old Quebec." } },
      { id: "ga-homestead", img: "assets/img/ga-homestead.jpg", title: { zh: "劳伦琴的农庄", en: "A Laurentian Homestead" }, year: "1923", medium: { zh: "布面油画", en: "Oil on canvas" }, museum: { zh: "加拿大国家美术馆 · 渥太华", en: "National Gallery of Canada · Ottawa" },
        note: { zh: "木屋、栅栏、柴垛与雪——他画的不是“风景点”，是过冬的方式。", en: "Cabin, fence, woodpile and snow — he paints not a view but a way of getting through winter." } },
      { id: "ga-carriole", img: "assets/img/ga-carriole.jpg", title: { zh: "红色雪橇", en: "La Carriole rouge" }, year: "1924–1925", medium: { zh: "布面油画", en: "Oil on canvas" }, museum: { zh: "魁北克国立美术博物馆 · 魁北克市", en: "Musée national des beaux-arts du Québec · Quebec City" },
        note: { zh: "雪道上的一抹红。沿着弯曲的车辙，你的目光被带向远处的村庄。", en: "One stroke of red on a snow lane. Your eye is led along the winding ruts toward the village." } },
      { id: "ga-iceharvest", img: "assets/img/ga-iceharvest.jpg", title: { zh: "采冰", en: "The Ice Harvest" }, year: "1935", medium: { zh: "布面油画", en: "Oil on canvas" }, museum: { zh: "私人收藏（2023 年以 98.4 万加元成交）", en: "Private collection (sold for C$984,000 in 2023)" },
        note: { zh: "严寒里的劳作：锯冰、拖运、堆垛。2023 年以 98.4 万加元成交，创下他的拍卖纪录。", en: "Labour in deep cold: sawing ice, hauling, stacking. In 2023 it sold for C$984,000, his auction record." } }
    ],
    museums: [
      { name: { zh: "加拿大国家美术馆", en: "National Gallery of Canada" }, city: { zh: "渥太华", en: "Ottawa" }, text: { zh: "《劳伦琴之冬》《劳伦琴的农庄》等风景与版画。", en: "In the Laurentians, Winter, A Laurentian Homestead and works on paper." }, link: "https://www.gallery.ca/" },
      { name: { zh: "蒙特利尔美术博物馆", en: "Montreal Museum of Fine Arts" }, city: { zh: "蒙特利尔", en: "Montreal" }, text: { zh: "《迪纳尔海滩》与他的部分插图原稿。", en: "La plage de Dinard and illustration work." }, link: "https://www.mbam.qc.ca/en/" },
      { name: { zh: "魁北克国立美术博物馆", en: "Musée national des beaux-arts du Québec" }, city: { zh: "魁北克市", en: "Quebec City" }, text: { zh: "《红色雪橇》与 2006 年大型回顾展的核心馆藏。", en: "La Carriole rouge and core holdings from the 2006 retrospective." }, link: "https://www.mnbaq.org/" },
      { name: { zh: "安大略美术馆", en: "Art Gallery of Ontario" }, city: { zh: "多伦多", en: "Toronto" }, text: { zh: "加拿大风景画收藏中的加尼翁。", en: "Gagnon in the Canadian landscape collection." }, link: "https://ago.ca/" },
      { name: { zh: "麦克迈克尔加拿大艺术收藏馆", en: "McMichael Canadian Art Collection" }, city: { zh: "克莱因堡", en: "Kleinburg" }, text: { zh: "与七人画派同室陈列的冬景。", en: "His winters alongside the Group of Seven." }, link: "https://mcmichael.com/" }
    ],
    books: [
      { title: { zh: "克拉伦斯·加尼翁 1881–1942：梦一般的风景（Clarence Gagnon, 1881–1942: Dreaming the Landscape）", en: "Clarence Gagnon, 1881–1942: Dreaming the Landscape" }, author: "Hélène Sicotte & Michèle Grandbois", year: "2006", publisher: "Musée national des beaux-arts du Québec", note: { zh: "最权威的回顾展图录，研究加尼翁的必读。", en: "The definitive retrospective catalogue — essential for studying Gagnon." } },
      { title: { zh: "玛丽亚·夏普德莱纳（Maria Chapdelaine，加尼翁插图版）", en: "Maria Chapdelaine (illustrated by Clarence Gagnon)" }, author: "Louis Hémon", year: "1933", note: { zh: "他配插图的经典小说，插图本身已是艺术品。找带加尼翁插图的版本。", en: "The classic novel he illustrated; the illustrations are artworks in their own right. Look for the Gagnon edition." } },
      { title: { zh: "加拿大印象派：重新发现的旅程（Impressionism in Canada: A Journey of Rediscovery）", en: "Impressionism in Canada: A Journey of Rediscovery" }, author: "A. K. Prakash", year: "2015", publisher: "Arnoldsche", note: { zh: "把加尼翁放回加拿大印象派的脉络里。", en: "Places Gagnon within the current of Canadian Impressionism." } },
      { title: { zh: "加拿大绘画简史（A Concise History of Canadian Painting）", en: "A Concise History of Canadian Painting" }, author: "Dennis Reid", publisher: "Oxford University Press", note: { zh: "先读一遍大历史，再回头看他的雪。", en: "Read the larger history first, then return to his snow." } }
    ],
    note: {
      zh: "第一次看到《红色雪橇》，是在一个没有雪的冬天。画里的雪却让我一下想起了小时候的早晨——那种冷是安静的，亮得像被人擦过。加尼翁画的不是风景，是北方人共有的童年。",
      en: "I first saw La Carriole rouge in a winter without snow. And the snow in it took me straight back to childhood mornings — the cold quiet, the light polished. Gagnon does not paint landscape; he paints a childhood shared by everyone in the North."
    }
  },

  /* =================================================================
     06 · DAVID HOCKNEY
     ================================================================= */
  {
    id: "hockney",
    no: "06",
    birthYear: 1937,
    color: "#3f7fa4",
    name: { zh: "大卫·霍克尼", en: "David Hockney" },
    full: { zh: "大卫·霍克尼", en: "David Hockney" },
    years: "1937 — 2026",
    era: { zh: "当代", en: "Contemporary" },
    place: { zh: "英国 · 布拉德福德 / 约克郡", en: "Bradford & Yorkshire, England" },
    epithet: { zh: "活得鲜艳，画得诚实", en: "Bright colours, a truer light" },
    quote: {
      text: { zh: "春天不能被取消。", en: "Spring cannot be cancelled." },
      by: { zh: "2020 年，于诺曼底", en: "Normandy, 2020" }
    },
    intro: {
      zh: "从布拉德福德到洛杉矶，从波普、泳池到约克郡的春天。他一生都在画“看见”这件事：换一种工具、换一种光，世界就重新变得新鲜。2026 年 6 月，他在 88 岁时去世。",
      en: "From Bradford to Los Angeles, from Pop and swimming pools to springs in Yorkshire. He painted “seeing” all his life: change the tool, change the light, and the world turns new again. He died in June 2026, at eighty-eight."
    },
    portrait: "assets/img/p-hockney.jpg",
    portraitNote: { zh: "摄于纽约华盛顿广场公园，1977", en: "Washington Square Park, New York, 1977" },
    cover: "ho-splash",
    wall: ["ho-splash", "ho-clarks", "ho-portrait", "ho-canyon", "ho-trees", "ho-spring"],
    timeline: [
      { y: "1937", t: { zh: "生于布拉德福德", en: "Born in Bradford" }, d: { zh: "约克郡一个重视读书与认真生活的家庭，家中有五个孩子。", en: "One of five children in a Yorkshire family that valued reading and plain living." } },
      { y: "1953", t: { zh: "布拉德福德艺术学院", en: "Bradford College of Art" }, d: { zh: "之后考入伦敦皇家艺术学院（RCA）。", en: "Then on to the Royal College of Art in London." } },
      { y: "1962", t: { zh: "皇家艺术学院", en: "Royal College of Art" }, d: { zh: "与彼得·布莱克等人一同被视为英国波普艺术的新面孔；为坚持作画而拒绝按常规写论文。", en: "With Peter Blake and others he is seen as the new face of British Pop; he refused to write a conventional thesis, insisting on painting instead." } },
      { y: "1964", t: { zh: "初到洛杉矶", en: "First Los Angeles" }, d: { zh: "阳光、泳池与丙烯颜料，让他找到了最明亮的题材。", en: "Sun, swimming pools and acrylic paint give him his brightest subject." } },
      { y: "1967", t: { zh: "泳池与双人像", en: "Pools and double portraits" }, d: { zh: "《大水花》《克拉克夫妇与珀西》《艺术家肖像》接连诞生。", en: "A Bigger Splash, Mr and Mrs Clark and Percy, Portrait of an Artist (Pool with Two Figures) follow." } },
      { y: "1980", t: { zh: "拼贴与舞台", en: "Photocollages and stage" }, d: { zh: "他开始用宝丽来“拼贴照片”，同时也成为歌剧舞台设计大师。", en: "He begins joining photographs into “photocollages”, and becomes a celebrated opera designer." } },
      { y: "1998", t: { zh: "回归约克郡", en: "Return to Yorkshire" }, d: { zh: "大幅风景：《加罗比山》《更大的大峡谷》《沃特附近的大树》。", en: "Large landscapes: Garrowby Hill, A Bigger Grand Canyon, Bigger Trees Near Warter." } },
      { y: "2018", t: { zh: "最贵的在世艺术家", en: "The most expensive living artist" }, d: { zh: "《艺术家肖像（泳池与两个人像）》以 9030 万美元成交。", en: "Portrait of an Artist (Pool with Two Figures) sells for $90.3 million." } },
      { y: "2026", t: { zh: "最后的春天", en: "The last spring" }, d: { zh: "疫情中在诺曼底画出四季；生命最后几年仍在使用 iPad 作画。6 月 11 日去世。", en: "Through the pandemic he painted the four seasons in Normandy; he was still drawing on an iPad in his last years." } }
    ],
    phases: [
      {
        no: "I", name: { zh: "加州之光", en: "California Light" }, years: "1964–1972",
        text: { zh: "洛杉矶给了他阳光、泳池与丙烯。他画的不是泳池，是那种“生活可以很明亮”的信念。", en: "Los Angeles gave him sun, pools and acrylic paint. He paints not a pool but the belief that life can be bright." },
        works: ["ho-splash", "ho-portrait"]
      },
      {
        no: "II", name: { zh: "双人像与观看", en: "Double Portraits & Ways of Seeing" }, years: "1970–1985",
        text: { zh: "《克拉克夫妇与珀西》把婚姻画成一张精心布置的图；《穆赫兰道》则把车窗外的一切摊平在画布上。", en: "Mr and Mrs Clark and Percy turns a marriage into a careful plan; Mulholland Drive spreads the view from a car window flat across the canvas." },
        works: ["ho-clarks", "ho-drive"]
      },
      {
        no: "III", name: { zh: "回归约克郡", en: "Return to Yorkshire" }, years: "1997–2010",
        text: { zh: "他回到故乡，用几十块画布拼出大峡谷、山坡与早春的树林——像转动头部一样看风景。", en: "He returns home and joins dozens of canvases into canyons, hills and early-spring woods — landscape the way the head actually sees it." },
        works: ["ho-canyon", "ho-garrowby", "ho-trees"]
      },
      {
        no: "IV", name: { zh: "春天不能被取消", en: "Spring Cannot Be Cancelled" }, years: "2011–2026",
        text: { zh: "iPad 成了他的速写本：同一段路上的春天，每天一张。明亮是他对时间最有力的回答。", en: "The iPad becomes his sketchbook: one drawing a day of spring along the same lane. Brightness is his strongest answer to time." },
        works: ["ho-spring"]
      }
    ],
    works: [
      { id: "ho-splash", plate: "splash", title: { zh: "大水花", en: "A Bigger Splash" }, year: "1967", medium: { zh: "布面丙烯", en: "Acrylic on canvas" }, museum: { zh: "泰特不列颠 · 伦敦", en: "Tate Britain · London" },
        note: { zh: "画面里没有跳水的人，只有刚溅起的水花——那一瞬比任何人物都更在场。", en: "No diver in the picture — only the splash just raised. That instant is more present than any figure." },
        link: "https://www.tate.org.uk/art/artworks/hockney-a-bigger-splash-t03254" },
      { id: "ho-clarks", plate: "clarks", title: { zh: "克拉克夫妇与珀西", en: "Mr and Mrs Clark and Percy" }, year: "1970–1971", medium: { zh: "布面丙烯", en: "Acrylic on canvas" }, museum: { zh: "泰特不列颠 · 伦敦", en: "Tate Britain · London" },
        note: { zh: "一对新婚夫妇、一只白猫。猫在丈夫这边，不在妻子这边——婚姻里的张力全在构图上。", en: "Newlyweds and a white cat. The cat is on his side, not hers — the tension of a marriage in one composition." },
        link: "https://www.tate.org.uk/art/artworks/hockney-mr-and-mrs-clark-and-percy-t01269" },
      { id: "ho-portrait", plate: "portrait", title: { zh: "艺术家肖像（泳池与两个人像）", en: "Portrait of an Artist (Pool with Two Figures)" }, year: "1972", medium: { zh: "布面丙烯", en: "Acrylic on canvas" }, museum: { zh: "私人收藏", en: "Private collection" },
        note: { zh: "一个人在水里，一个人穿红衣站在岸上。2018 年以 9030 万美元售出，创下当时在世艺术家的拍卖纪录。", en: "One figure in the water, another in red on the bank. Sold in 2018 for $90.3 million — then a record for a living artist." },
        link: "https://www.christies.com/en/lot/lot-6171867" },
      { id: "ho-drive", plate: "drive", title: { zh: "穆赫兰道：通往画室的路", en: "Mulholland Drive: The Road to the Studio" }, year: "1980", medium: { zh: "布面丙烯 · 多块拼贴", en: "Acrylic on canvas, multiple panels" }, museum: { zh: "洛杉矶郡立艺术博物馆 · 洛杉矶", en: "LACMA · Los Angeles" },
        note: { zh: "从空中俯瞰洛杉矶的蜿蜒道路，像把车窗外的一切摊平在画布上。", en: "Los Angeles from the air, the winding road spread flat like a windshield unfolded onto canvas." },
        link: "https://collections.lacma.org/object/45065" },
      { id: "ho-canyon", plate: "canyon", title: { zh: "更大的大峡谷", en: "A Bigger Grand Canyon" }, year: "1998", medium: { zh: "布面丙烯 · 60 块画布", en: "Oil / acrylic on 60 canvases" }, museum: { zh: "澳大利亚国家美术馆 · 堪培拉", en: "National Gallery of Australia · Canberra" },
        note: { zh: "由 60 块画布拼成的大峡谷，让观众像转动头部一样看风景。", en: "Sixty canvases joined into one Grand Canyon, asking the viewer to turn their head like a tourist." },
        link: "https://searchthecollection.nga.gov.au/object/20923" },
      { id: "ho-garrowby", plate: "garrowby", title: { zh: "加罗比山", en: "Garrowby Hill" }, year: "1998", medium: { zh: "布面丙烯", en: "Acrylic on canvas" }, museum: { zh: "波士顿美术馆 · 波士顿", en: "Museum of Fine Arts · Boston" },
        note: { zh: "约克郡的丘陵被画成一条通往天际的路，田野像拼布一样铺开。", en: "The Yorkshire Wolds painted as a road leading straight to the sky, fields spread like a patchwork quilt." },
        link: "https://collections.mfa.org/search/garrowby%20hill/objects" },
      { id: "ho-trees", plate: "trees", title: { zh: "沃特附近的大树", en: "Bigger Trees Near Warter" }, year: "2007", medium: { zh: "布面油画 · 50 块画布", en: "Oil on 50 canvases" }, museum: { zh: "泰特不列颠 · 伦敦", en: "Tate Britain · London" },
        note: { zh: "50 块画布拼接的约克郡早春。他把它挂满一面墙，又在屋顶上架起画架。", en: "Fifty joined canvases of an early Yorkshire spring — painted from a scaffold on the roof and hung as one wall." },
        link: "https://www.tate.org.uk/art/artworks/hockney-bigger-trees-near-warter-or-ou-peinture-sur-le-motif-pour-le-nouvel-age-post-t12887" },
      { id: "ho-spring", plate: "spring", title: { zh: "2011 年沃德盖特东约克郡的春天到来", en: "The Arrival of Spring in Woldgate, East Yorkshire in 2011" }, year: "2011", medium: { zh: "iPad 绘画", en: "iPad drawings" }, museum: { zh: "多处及私人收藏", en: "Various collections" },
        note: { zh: "每天一张 iPad 画，记录同一段路的春天。他喜欢那种可以立刻放大、再画一笔的感觉。", en: "An iPad drawing a day, recording spring along one lane. He loved that he could zoom, draw again, start over." },
        link: "https://www.thedavidhockneyfoundation.org/chronology/2011" }
    ],
    museums: [
      { name: { zh: "泰特不列颠", en: "Tate Britain" }, city: { zh: "伦敦", en: "London" }, text: { zh: "《大水花》《克拉克夫妇与珀西》《沃特附近的大树》——从波普到约克郡的一条线。", en: "A Bigger Splash, Mr and Mrs Clark and Percy and Bigger Trees Near Warter — Pop to Yorkshire in one line." }, link: "https://www.tate.org.uk/visit/tate-britain" },
      { name: { zh: "大都会艺术博物馆", en: "The Metropolitan Museum of Art" }, city: { zh: "纽约", en: "New York" }, text: { zh: "大量版画、素描与摄影拼贴收藏。", en: "A deep holding of prints, drawings and photo collages." }, link: "https://www.metmuseum.org/" },
      { name: { zh: "澳大利亚国家美术馆", en: "National Gallery of Australia" }, city: { zh: "堪培拉", en: "Canberra" }, text: { zh: "《更大的大峡谷》。", en: "A Bigger Grand Canyon." }, link: "https://nga.gov.au/" },
      { name: { zh: "波士顿美术馆", en: "Museum of Fine Arts" }, city: { zh: "波士顿", en: "Boston" }, text: { zh: "《加罗比山》。", en: "Garrowby Hill." }, link: "https://www.mfa.org/" },
      { name: { zh: "洛杉矶郡立艺术博物馆", en: "LACMA" }, city: { zh: "洛杉矶", en: "Los Angeles" }, text: { zh: "《穆赫兰道：通往画室的路》——他画的那座城市。", en: "Mulholland Drive: The Road to the Studio — the city he painted." }, link: "https://www.lacma.org/" }
    ],
    books: [
      { title: { zh: "大卫·霍克尼：更大的画面（David Hockney: A Bigger Picture）", en: "David Hockney: A Bigger Picture" }, author: "Marco Livingstone 等", year: "2012", publisher: "Royal Academy of Arts / Thames & Hudson", note: { zh: "2012 年皇家艺术学院大展图录，约克郡时期的集大成。", en: "The 2012 Royal Academy exhibition catalogue — the Yorkshire years in full." } },
      { title: { zh: "春天不能被取消：霍克尼在诺曼底（Spring Cannot Be Cancelled: David Hockney in Normandy）", en: "Spring Cannot Be Cancelled: David Hockney in Normandy" }, author: "Martin Gayford & David Hockney", year: "2021", publisher: "Thames & Hudson", note: { zh: "与老友的对谈书信集：关于春天、光与一辈子画画这件事。", en: "Letters with an old friend on spring, light and a lifetime of painting." } },
      { title: { zh: "隐秘的知识：重新发现古代大师的失传技法（Secret Knowledge）", en: "Secret Knowledge: Rediscovering the Lost Techniques of the Old Masters" }, author: "David Hockney", year: "2001", publisher: "Thames & Hudson", note: { zh: "他自己写的书：大师们是不是用了光学器械？“看”本身就是技术。", en: "His own book: did the old masters use lenses? Seeing is itself a technique." } },
      { title: { zh: "大卫·霍克尼传（David Hockney: The Biography）", en: "David Hockney: The Biography" }, author: "Christopher Simon Sykes", year: "2011–2014", publisher: "Century / Doubleday", note: { zh: "两卷本传记，把那个永远好奇的约克郡男孩写活了。", en: "A two-volume life that brings the ever-curious Yorkshire boy alive." } }
    ],
    note: {
      zh: "霍克尼让我意识到，明亮本身就是一种勇气。他七八十岁了，还在用 iPad 画春天、在诺曼底画四季——好像时间只是换了一种光。收藏他，其实是收藏一种“明天还可以更鲜亮”的信心。",
      en: "Hockney makes me feel that brightness is itself a kind of courage. In his eighties he was still drawing spring on an iPad, painting Normandy through the seasons — as if time were only another kind of light. Collecting him means collecting the faith that tomorrow can be brighter."
    }
  }
];

/* =====================================================================
   Travel map venues — where a collected work can actually be seen.
   One entry per museum / church / square, with coordinates for the
   watercolour map on the «如果我在旅行» page.
   ===================================================================== */
const PLACES = [
  {
    id: "vatican-museums",
    name: { zh: "梵蒂冈博物馆 · 西斯廷礼拜堂", en: "Vatican Museums · Sistine Chapel" },
    city: { zh: "梵蒂冈城", en: "Vatican City" },
    cityKey: "vatican-city",
    address: { zh: "Viale Vaticano，00165 梵蒂冈城", en: "Viale Vaticano, 00165 Vatican City" },
    lat: 41.9064, lng: 12.4544,
    link: "https://www.museivaticani.va/content/museivaticani/en.html"
  },
  {
    id: "st-peters",
    name: { zh: "圣彼得大教堂", en: "St Peter’s Basilica" },
    city: { zh: "梵蒂冈城", en: "Vatican City" },
    cityKey: "vatican-city",
    address: { zh: "圣彼得广场，00120 梵蒂冈城", en: "Piazza San Pietro, 00120 Vatican City" },
    lat: 41.90222, lng: 12.45333,
    link: "https://www.vatican.va/various/basiliche/san_pietro/index_en.htm"
  },
  {
    id: "accademia",
    name: { zh: "佛罗伦萨学院美术馆", en: "Galleria dell’Accademia" },
    city: { zh: "佛罗伦萨", en: "Florence" },
    cityKey: "florence",
    address: { zh: "Via Ricasoli 58/60，50129 佛罗伦萨", en: "Via Ricasoli 58/60, 50129 Florence, Italy" },
    lat: 43.7769, lng: 11.2589,
    link: "https://www.galleriaaccademiafirenze.it/en/"
  },
  {
    id: "uffizi",
    name: { zh: "乌菲齐美术馆", en: "Uffizi Galleries" },
    city: { zh: "佛罗伦萨", en: "Florence" },
    cityKey: "florence",
    address: { zh: "Piazzale degli Uffizi 6，50122 佛罗伦萨", en: "Piazzale degli Uffizi 6, 50122 Florence, Italy" },
    lat: 43.7683, lng: 11.2553,
    link: "https://www.uffizi.it/en/the-uffizi"
  },
  {
    id: "bargello",
    name: { zh: "巴杰罗美术馆", en: "Museo Nazionale del Bargello" },
    city: { zh: "佛罗伦萨", en: "Florence" },
    cityKey: "florence",
    address: { zh: "Via del Proconsolo 4，50122 佛罗伦萨", en: "Via del Proconsolo 4, 50122 Florence, Italy" },
    lat: 43.77037, lng: 11.25835,
    link: "https://www.bargellonazionalefirenze.it/"
  },
  {
    id: "san-pietro-vincoli",
    name: { zh: "圣伯多禄锁链堂", en: "San Pietro in Vincoli" },
    city: { zh: "罗马", en: "Rome" },
    cityKey: "rome",
    address: { zh: "Piazza di San Pietro in Vincoli 4/A，00184 罗马", en: "Piazza di San Pietro in Vincoli 4/A, 00184 Rome, Italy" },
    lat: 41.89389, lng: 12.49306
  },
  {
    id: "sforzesco",
    name: { zh: "斯福尔扎城堡", en: "Castello Sforzesco" },
    city: { zh: "米兰", en: "Milan" },
    cityKey: "milan",
    address: { zh: "Piazza Castello，20121 米兰", en: "Piazza Castello, 20121 Milan, Italy" },
    lat: 45.47, lng: 9.178611,
    link: "https://www.milanocastello.it/en"
  },
  {
    id: "borghese",
    name: { zh: "博尔盖塞美术馆", en: "Galleria Borghese" },
    city: { zh: "罗马", en: "Rome" },
    cityKey: "rome",
    address: { zh: "Piazzale Scipione Borghese 5，00197 罗马", en: "Piazzale Scipione Borghese 5, 00197 Rome, Italy" },
    lat: 41.9142, lng: 12.4922,
    link: "https://galleriaborghese.beniculturali.it/en/"
  },
  {
    id: "santa-maria-vittoria",
    name: { zh: "胜利圣母堂", en: "Santa Maria della Vittoria" },
    city: { zh: "罗马", en: "Rome" },
    cityKey: "rome",
    address: { zh: "Via XX Settembre 17，00187 罗马", en: "Via XX Settembre 17, 00187 Rome, Italy" },
    lat: 41.9047, lng: 12.4944
  },
  {
    id: "piazza-navona",
    name: { zh: "纳沃纳广场", en: "Piazza Navona" },
    city: { zh: "罗马", en: "Rome" },
    cityKey: "rome",
    address: { zh: "Piazza Navona，00186 罗马", en: "Piazza Navona, 00186 Rome, Italy" },
    lat: 41.8992, lng: 12.473
  },
  {
    id: "san-francesco-ripa",
    name: { zh: "里帕的圣方济各堂", en: "San Francesco a Ripa" },
    city: { zh: "罗马", en: "Rome" },
    cityKey: "rome",
    address: { zh: "Piazza di San Francesco a Ripa 88，00153 罗马", en: "Piazza di San Francesco a Ripa 88, 00153 Rome, Italy" },
    lat: 41.885166, lng: 12.473147
  },
  {
    id: "louvre",
    name: { zh: "卢浮宫", en: "Musée du Louvre" },
    city: { zh: "巴黎", en: "Paris" },
    cityKey: "paris",
    address: { zh: "Rue de Rivoli，75001 巴黎", en: "Rue de Rivoli, 75001 Paris, France" },
    lat: 48.8611, lng: 2.3358,
    link: "https://www.louvre.fr/en"
  },
  {
    id: "tate-britain",
    name: { zh: "泰特不列颠", en: "Tate Britain" },
    city: { zh: "伦敦", en: "London" },
    cityKey: "london",
    address: { zh: "Millbank，伦敦 SW1P 4RG", en: "Millbank, London SW1P 4RG, United Kingdom" },
    lat: 51.4911, lng: -0.1275,
    link: "https://www.tate.org.uk/visit/tate-britain"
  },
  {
    id: "national-gallery",
    name: { zh: "英国国家美术馆", en: "The National Gallery" },
    city: { zh: "伦敦", en: "London" },
    cityKey: "london",
    address: { zh: "特拉法加广场，伦敦 WC2N 5DN", en: "Trafalgar Square, London WC2N 5DN, United Kingdom" },
    lat: 51.5089, lng: -0.1283,
    link: "https://www.nationalgallery.org.uk/"
  },
  {
    id: "mfa-boston",
    name: { zh: "波士顿美术馆", en: "Museum of Fine Arts, Boston" },
    city: { zh: "波士顿", en: "Boston" },
    cityKey: "boston",
    address: { zh: "465 Huntington Avenue，波士顿 MA 02115", en: "465 Huntington Avenue, Boston, MA 02115, USA" },
    lat: 42.3394, lng: -71.0942,
    link: "https://www.mfa.org/"
  },
  {
    id: "cleveland",
    name: { zh: "克利夫兰艺术博物馆", en: "Cleveland Museum of Art" },
    city: { zh: "克利夫兰", en: "Cleveland" },
    cityKey: "cleveland",
    address: { zh: "11150 East Boulevard，克利夫兰 OH 44106", en: "11150 East Boulevard, Cleveland, OH 44106, USA" },
    lat: 41.50889, lng: -81.61167,
    link: "https://www.clevelandart.org/"
  },
  {
    id: "orsay",
    name: { zh: "奥赛博物馆", en: "Musée d’Orsay" },
    city: { zh: "巴黎", en: "Paris" },
    cityKey: "paris",
    address: { zh: "Esplanade Valéry Giscard d’Estaing，75007 巴黎", en: "Esplanade Valéry Giscard d’Estaing, 75007 Paris, France" },
    lat: 48.859972, lng: 2.326527,
    link: "https://www.musee-orsay.fr/en"
  },
  {
    id: "marmottan",
    name: { zh: "玛摩丹莫奈美术馆", en: "Musée Marmottan Monet" },
    city: { zh: "巴黎", en: "Paris" },
    cityKey: "paris",
    address: { zh: "2 Rue Louis Boilly，75016 巴黎", en: "2 Rue Louis Boilly, 75016 Paris, France" },
    lat: 48.8595, lng: 2.2677,
    link: "https://www.marmottan.fr/"
  },
  {
    id: "orangerie",
    name: { zh: "橘园美术馆", en: "Musée de l’Orangerie" },
    city: { zh: "巴黎", en: "Paris" },
    cityKey: "paris",
    address: { zh: "Jardin des Tuileries，75001 巴黎", en: "Jardin des Tuileries, 75001 Paris, France" },
    lat: 48.8638, lng: 2.3227,
    link: "https://www.musee-orangerie.fr/en"
  },
  {
    id: "artic",
    name: { zh: "芝加哥艺术博物馆", en: "Art Institute of Chicago" },
    city: { zh: "芝加哥", en: "Chicago" },
    cityKey: "chicago",
    address: { zh: "111 South Michigan Avenue，芝加哥 IL 60603", en: "111 South Michigan Avenue, Chicago, IL 60603, USA" },
    lat: 41.879444, lng: -87.623889,
    link: "https://www.artic.edu/"
  },
  {
    id: "nga-washington",
    name: { zh: "美国国家美术馆", en: "National Gallery of Art" },
    city: { zh: "华盛顿", en: "Washington, DC" },
    cityKey: "washington-dc",
    address: { zh: "Constitution Avenue NW，华盛顿 DC 20565", en: "Constitution Avenue NW, Washington, DC 20565, USA" },
    lat: 38.8914, lng: -77.02,
    link: "https://www.nga.gov/"
  },
  {
    id: "kunsthaus",
    name: { zh: "苏黎世美术馆", en: "Kunsthaus Zürich" },
    city: { zh: "苏黎世", en: "Zürich" },
    cityKey: "zurich",
    address: { zh: "Heimplatz 1，8001 苏黎世", en: "Heimplatz 1, 8001 Zürich, Switzerland" },
    lat: 47.3701, lng: 8.5481,
    link: "https://www.kunsthaus.ch/en/"
  },
  {
    id: "mbam",
    name: { zh: "蒙特利尔美术博物馆", en: "Montreal Museum of Fine Arts" },
    city: { zh: "蒙特利尔", en: "Montréal" },
    cityKey: "montreal",
    address: { zh: "1380 Rue Sherbrooke O，蒙特利尔 QC H3G 1J5", en: "1380 Rue Sherbrooke O, Montréal, QC H3G 1J5, Canada" },
    lat: 45.4987, lng: -73.5801,
    link: "https://www.mbam.qc.ca/en/"
  },
  {
    id: "national-gallery-canada",
    name: { zh: "加拿大国家美术馆", en: "National Gallery of Canada" },
    city: { zh: "渥太华", en: "Ottawa" },
    cityKey: "ottawa",
    address: { zh: "380 Sussex Drive，渥太华 ON K1N 9N4", en: "380 Sussex Drive, Ottawa, ON K1N 9N4, Canada" },
    lat: 45.429535, lng: -75.698906,
    link: "https://www.gallery.ca/"
  },
  {
    id: "mnbaq",
    name: { zh: "魁北克国立美术博物馆", en: "Musée national des beaux-arts du Québec" },
    city: { zh: "魁北克市", en: "Québec City" },
    cityKey: "quebec-city",
    address: { zh: "179 Grande Allée O，魁北克市 QC G1R 2H1", en: "179 Grande Allée O, Québec City, QC G1R 2H1, Canada" },
    lat: 46.8005, lng: -71.2247,
    link: "https://www.mnbaq.org/"
  },
  {
    id: "lacma",
    name: { zh: "洛杉矶郡立艺术博物馆", en: "LACMA" },
    city: { zh: "洛杉矶", en: "Los Angeles" },
    cityKey: "los-angeles",
    address: { zh: "5905 Wilshire Boulevard，洛杉矶 CA 90036", en: "5905 Wilshire Boulevard, Los Angeles, CA 90036, USA" },
    lat: 34.0633, lng: -118.3592,
    link: "https://www.lacma.org/"
  },
  {
    id: "nga-australia",
    name: { zh: "澳大利亚国家美术馆", en: "National Gallery of Australia" },
    city: { zh: "堪培拉", en: "Canberra" },
    cityKey: "canberra",
    address: { zh: "Parkes Place East，堪培拉 ACT 2600", en: "Parkes Place East, Parkes ACT 2600, Australia" },
    lat: -35.3003, lng: 149.1364,
    link: "https://nga.gov.au/"
  }
];

/* Every work maps to the place(s) where it can be seen. An empty list is
   deliberate: the work is in private hands or its location is not public. */
const WORK_PLACES = {
  /* Michelangelo */
  "mi-bacchus": ["bargello"],
  "mi-pieta": ["st-peters"],
  "mi-david": ["accademia"],
  "mi-doni": ["uffizi"],
  "mi-adam": ["vatican-museums"],
  "mi-moses": ["san-pietro-vincoli"],
  "mi-judgment": ["vatican-museums"],
  "mi-rondanini": ["sforzesco"],
  /* Bernini */
  "be-aeneas": ["borghese"],
  "be-proserpina": ["borghese"],
  "be-apollo": ["borghese"],
  "be-david": ["borghese"],
  "be-baldachin": ["st-peters"],
  "be-teresa": ["santa-maria-vittoria"],
  "be-fiumi": ["piazza-navona"],
  "be-louis": ["louvre"],
  "be-ludovica": ["san-francesco-ripa"],
  /* Turner */
  "tu-fishermen": ["tate-britain"],
  "tu-hannibal": ["tate-britain"],
  "tu-burning": ["cleveland"],
  "tu-temeraire": ["national-gallery"],
  "tu-slave": ["mfa-boston"],
  "tu-snowstorm": ["tate-britain"],
  "tu-rigi": ["tate-britain"],
  "tu-light": ["tate-britain"],
  "tu-rainsteam": ["national-gallery"],
  "tu-norham": ["tate-britain"],
  /* Monet */
  "mo-magpie": ["orsay"],
  "mo-impression": ["marmottan"],
  "mo-poppies": ["orsay"],
  "mo-parasol": ["nga-washington"],
  "mo-gare": ["artic"],
  "mo-haystacks": ["artic"],
  "mo-rouen": ["orsay", "marmottan"],
  "mo-lilies": ["orangerie", "orsay"],
  "mo-garden": ["orsay"],
  "mo-parliament": ["nga-washington", "kunsthaus"],
  /* Gagnon */
  "ga-ole": [],
  "ga-dinard": ["mbam"],
  "ga-winter": ["national-gallery-canada"],
  "ga-birch": [],
  "ga-train": [],
  "ga-icebridge": [],
  "ga-homestead": ["national-gallery-canada"],
  "ga-carriole": ["mnbaq"],
  "ga-iceharvest": [],
  /* Hockney */
  "ho-splash": ["tate-britain"],
  "ho-clarks": ["tate-britain"],
  "ho-portrait": [],
  "ho-drive": ["lacma"],
  "ho-canyon": ["nga-australia"],
  "ho-garrowby": ["mfa-boston"],
  "ho-trees": ["tate-britain"],
  "ho-spring": []
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = { UI, ARTISTS, PLACES, WORK_PLACES };
}
