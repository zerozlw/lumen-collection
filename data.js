/* =====================================================================
   zooollery — 收藏图录内容数据 (bilingual zh / en)
   All artwork images live in assets/img/ (real reproductions for every work,
   including Hockney and Kaufmann; copyright remains with the respective holders).
   ===================================================================== */

const WORKS_MAX = 20; // Masterworks capacity per artist (room shows the full set, up to 20)

const UI = {
  readingList: { zh: "书单", en: "Reading List" },
  booksIndex: { zh: "书单索引", en: "Book Index" },
  booksIndexTitle: { zh: "书单索引", en: "Reading List Index" },
  booksIndexSub: { zh: "把收藏延伸成一张可以按作者、书名与年份翻查的书桌。", en: "The collection extended into a reading desk — searchable by artist, title and year." },
  booksStats: { zh: "{a} 位艺术家 · {n} 本书", en: "{a} artists · {n} books" },
  booksSearchPh: { zh: "搜索书名、作者、出版社或年份…", en: "Search title, author, publisher or year…" },
  booksSearchAria: { zh: "搜索书单索引", en: "Search the reading list index" },
  booksFilterAria: { zh: "按艺术家筛选", en: "Filter by artist" },
  booksFilterAll: { zh: "全部", en: "All" },
  booksShown: { zh: "显示 {n} / {total} 本", en: "Showing {n} of {total} books" },
  booksEmpty: { zh: "没有找到匹配的书，换个关键词试试。", en: "No matching books — try another word." },
  booksReset: { zh: "清除筛选", en: "Clear filters" },
  booksIndexJump: { zh: "本页索引", en: "On this page" },
  booksIndexBtn: { zh: "查看完整书单索引", en: "View the full book index" },
  booksCount: { zh: "{n} 本", en: "{n} books" },
  booksCoverAlt: { zh: "《{t}》书影", en: "Cover of {t}" },
  backTimeline: { zh: "作品回廊", en: "The Gallery" },
  timelineTitle: { zh: "时间轴", en: "Timeline" },
  enterArtist: { zh: "进入艺术家馆", en: "Enter the artist’s rooms" },
  enterArtistSub: { zh: "生平 · 阶段 · 代表作 · 馆藏 · 书单", en: "Life · Phases · Masterworks · Museums · Books" },
  homeViewAll: { zh: "进入 {name} 的展厅 · 查看全部 {n} 件作品", en: "Enter {name}’s room · all {n} works" },
  featuredWorks: { zh: "三件代表作", en: "Three representative works" },
  featuredWorksSub: { zh: "先看这三件，再进展厅慢慢逛", en: "Three to begin with — then wander the room" },
  roomSwitch: { zh: "切换艺术家展厅", en: "Switch room" },
  roomSwitchPrev: { zh: "上一位艺术家", en: "Previous artist" },
  roomSwitchNext: { zh: "下一位艺术家", en: "Next artist" },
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
  booksFoot: { zh: "外链为搜索页；书目以原版书名为准，中译名仅供参考。封面图来自出版社与书店公开资料，仅供辨识版本。", en: "Links are searches; titles follow the original editions. Cover images come from public publisher and bookseller listings, for edition reference only." },
  credits: {
    zh: "图像：Wikimedia Commons / Wikipedia（公有领域；部分为 CC BY-SA 4.0，摄影者 Pymouss、Wilfredor）· 霍克尼与考夫曼作品取自艺术家、美术馆与画廊公开资料，版权归各自权利人所有 · 本站为个人非商业收藏",
    en: "Images: Wikimedia Commons / Wikipedia (public domain; some CC BY-SA 4.0 by Pymouss and Wilfredor) · Hockney and Kaufmann works reproduced from official artist, museum and gallery sources; copyright remains with their respective holders · A personal, non-commercial collection"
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
  travelList: { zh: "清单", en: "List" },
  travelListAria: { zh: "打开收藏清单", en: "Open the collected list" },
  travelCardOpen: { zh: "展开", en: "Open" },
  travelCardCaption1: { zh: "《{t}》", en: "“{t}”" },
  travelCardCaptionN: { zh: "《{t}》等 {n} 件", en: "“{t}” and {n} works" },
  travelRemoveFirst: { zh: "移除首件", en: "Remove first" },
  travelDetailHint: { zh: "点作品可看大图", en: "Tap a work to view it large" },
  travelCityPlaces: { zh: "{n} 处地标", en: "{n} landmarks" },
  travelSameCityAria: { zh: "同城地标", en: "Landmarks in this city" },
  travelEmptyTitle: { zh: "地图还在等第一枚图钉", en: "The map is waiting for its first pin" },
  travelEmptyBody: { zh: "在作品回廊里点一下作品右上角的小心形，收藏你想亲眼看到的那一件。它会带着所在的城市、美术馆和街道，落在这张水彩地图上。", en: "Tap the little heart on a work in the gallery to collect the one you want to see in person. It will land on this watercolour map with its city, museum and street." },
  travelEmptyCta: { zh: "去作品回廊挑选", en: "Browse the gallery" },
  travelPrivateTitle: { zh: "没有落在公开地图上的收藏", en: "Not on any public map" },
  travelPrivateBody: { zh: "有些作品属于私人收藏，或馆藏地尚未公开——先在这里替你收着。", en: "Some works are in private hands, or their whereabouts are not publicly known — kept here for now." },
  travelPrivateTag: { zh: "馆藏地未公开 / 私人收藏", en: "Private collection / location not public" },
  travelMapFail: { zh: "水彩地图没有加载出来（可能离线）。你的收藏仍可在右上角的「清单」里按城市查看。", en: "The watercolour map could not load (perhaps offline). Your collection is still available by city in the List drawer." },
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
  authSub: { zh: "输入邮箱即可登录。首次登录需要填写一个昵称，之后用同一邮箱登录就能回到你的收藏与地图。", en: "Enter your email to sign in. The first time, pick a name for yourself — after that the same email brings back your name, collection and map." },
  authPending: { zh: "登录后会自动收藏《{t}》", en: "“{t}” will be added to your collection after sign-in" },
  authEyebrow: { zh: "zooollery · 私人地图", en: "zooollery · private map" },
  authEmailLabel: { zh: "个人邮箱", en: "Email address" },
  authEmailPh: { zh: "name@example.com", en: "name@example.com" },
  authNameLabel: { zh: "怎么称呼你", en: "What should we call you?" },
  authNameNew: { zh: "首次登录", en: "first sign-in" },
  authNamePh: { zh: "例如 Zoe", en: "e.g. Zoe" },
  authSubmit: { zh: "登录并继续", en: "Sign in and continue" },
  authErrNameRequired: { zh: "请先填写昵称。", en: "Please enter a name." },
  authWelcomeBack: { zh: "欢迎回来，{name} —— 这个邮箱会沿用已保存的昵称与收藏。", en: "Welcome back, {name} — this email keeps its saved name and collection." },
  authErrEmailRequired: { zh: "请先填写邮箱。", en: "Please enter your email address." },
  authErrEmailInvalid: { zh: "邮箱格式好像不太对，检查一下？", en: "That email doesn’t look quite right — please check it." },
  authErrStorage: { zh: "浏览器禁用了本地存储，暂时无法登录。", en: "This browser has local storage disabled, so sign-in is unavailable." },
  authNote: { zh: "这是静态收藏站：邮箱、昵称与收藏只记录在本机浏览器，不会上传服务器；换设备需要重新登录。", en: "This is a static collection site: your email, name and favourites stay in this browser on this device and are never uploaded. Sign in again on another device." },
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
        note: { zh: "生命的最后十年，他一遍遍凿改这组群像。两个身体几乎融成一道向上生长的线。", en: "In the last decade of his life he cut and recut this group. The two bodies almost merge into one upward-growing line." } },
      { id: "mi-libyan", img: "assets/img/mi-libyan.jpg", title: { zh: "利比亚女先知", en: "Libyan Sibyl" }, year: "c. 1511", medium: { zh: "湿壁画", en: "Fresco" },
        museum: { zh: "西斯廷礼拜堂 · 梵蒂冈博物馆", en: "Sistine Chapel · Vatican Museums" }, note: { zh: "天顶画中最富动感的女先知之一：她转身举起巨大的书卷，像要从画里站起来。", en: "One of the most animated sibyls on the ceiling: she turns, lifting a great book, as if about to step out of the plaster." }, link: "https://www.museivaticani.va/content/museivaticani/en/collezioni/musei/cappella-sistina.html" },
      { id: "mi-brutus", img: "assets/img/mi-brutus.jpg", title: { zh: "布鲁图斯", en: "Brutus" }, year: "1539–1540", medium: { zh: "大理石", en: "Marble" },
        museum: { zh: "巴杰罗美术馆 · 佛罗伦萨", en: "Bargello · Florence" }, note: { zh: "他受托为刺杀凯撒的布鲁图斯造像，却把那张脸刻成愤怒、犹疑、不肯笑的样子——像一幅共和派的肖像。", en: "Commissioned to honour Caesar’s assassin, he carved a face of fury and indecision that refuses to smile — a republican portrait in stone." } },
      { id: "mi-centaurs", img: "assets/img/mi-centaurs.jpg", title: { zh: "半人马之战", en: "Battle of the Centaurs" }, year: "c. 1492", medium: { zh: "大理石", en: "Marble" },
        museum: { zh: "米开朗琪罗故居博物馆 · 佛罗伦萨", en: "Casa Buonarroti · Florence" }, note: { zh: "十七岁时的浮雕，像一场刻在石上的风暴；他后来说这是自己最珍惜的早期作品之一。", en: "A relief carved at seventeen — a storm in marble; he later prized it among his earliest works." } },
      { id: "mi-stairs", img: "assets/img/mi-stairs.jpg", title: { zh: "阶梯圣母", en: "Madonna of the Stairs" }, year: "c. 1491", medium: { zh: "大理石", en: "Marble" },
        museum: { zh: "米开朗琪罗故居博物馆 · 佛罗伦萨", en: "Casa Buonarroti · Florence" }, note: { zh: "少年时代的浮雕：圣母坐着，圣婴在台阶上玩耍，帷幕与石阶像两条安静的河。", en: "A relief from his teens: the Virgin seated, the Child playing on the steps, veil and stair like two quiet rivers." } },
      { id: "mi-pitti", img: "assets/img/mi-pitti.jpg", title: { zh: "皮蒂圆图", en: "Pitti Tondo" }, year: "c. 1503–1504", medium: { zh: "大理石", en: "Marble" },
        museum: { zh: "巴杰罗美术馆 · 佛罗伦萨", en: "Bargello · Florence" }, note: { zh: "圣母低头侧坐，圣婴朝画外张望；圆形的构图像把她抱在一个完整的拥抱里。", en: "The Virgin bends her head in profile while the Child looks out to us; the circular frame surrounds her like an embrace." } },
      { id: "mi-awakening", img: "assets/img/mi-awakening.jpg", title: { zh: "觉醒的奴隶", en: "Awakening Slave" }, year: "c. 1525–1530", medium: { zh: "大理石", en: "Marble" },
        museum: { zh: "佛罗伦萨学院美术馆 · 佛罗伦萨", en: "Galleria dell’Accademia · Florence" }, note: { zh: "身体几乎扭成一团，像正要醒来——石头还一半留在里面。", en: "The body twists as if just waking — half the block still keeping it inside." } },
      { id: "mi-atlas", img: "assets/img/mi-atlas.jpg", title: { zh: "阿特拉斯奴隶", en: "Atlas Slave" }, year: "c. 1525–1530", medium: { zh: "大理石", en: "Marble" },
        museum: { zh: "佛罗伦萨学院美术馆 · 佛罗伦萨", en: "Galleria dell’Accademia · Florence" }, note: { zh: "没有头的巨人用肩背扛住看不见的穹顶，整个身体像一根绷紧的柱子。", en: "A headless giant bears an invisible load on his shoulders, his whole body a taut column." } },
      { id: "mi-victory", img: "assets/img/mi-victory.jpg", title: { zh: "胜利的天才", en: "The Genius of Victory" }, year: "c. 1532–1534", medium: { zh: "大理石", en: "Marble" },
        museum: { zh: "旧宫 · 佛罗伦萨", en: "Palazzo Vecchio · Florence" }, note: { zh: "年轻的胜利者踩在年老的俘虏身上，却低垂着头，像胜利本身也在迟疑。", en: "A youthful victor kneels on an old captive yet bows his head — as if victory too were unsure of itself." } },
      { id: "mi-bruges", img: "assets/img/mi-bruges.jpg", title: { zh: "布鲁日的圣母", en: "Madonna of Bruges" }, year: "1501–1504", medium: { zh: "大理石", en: "Marble" },
        museum: { zh: "圣母教堂 · 布鲁日", en: "Church of Our Lady · Bruges" }, note: { zh: "唯一一件离开意大利的米开朗琪罗大型雕塑。圣婴站着，圣母没有把他抱紧，而是让他自由地站在膝前。", en: "The only large Michelangelo sculpture to leave Italy. The Child stands; the Virgin does not hold him tight, but lets him stand freely before her." } },
      { id: "mi-youngslave", img: "assets/img/mi-youngslave.jpg", title: { zh: "年轻的奴隶", en: "Young Slave" }, year: "c. 1525–1530", medium: { zh: "大理石", en: "Marble" },
        museum: { zh: "佛罗伦萨学院美术馆 · 佛罗伦萨", en: "Galleria dell’Accademia · Florence" }, note: { zh: "他低着头，像睡着，又像在听自己身体里的声音；一只手举起，另一只手被身体的重量压住。", en: "Head bowed as if asleep or listening inward; one arm raised, the other pinned by the body’s own weight." } },
      { id: "mi-dyingslave", img: "assets/img/mi-dyingslave.jpg", title: { zh: "濒死的奴隶", en: "Dying Slave" }, year: "1513–1515", medium: { zh: "大理石", en: "Marble" },
        museum: { zh: "卢浮宫 · 巴黎", en: "Louvre · Paris" }, note: { zh: "他像在倒下，也像在缓缓睡去；身后的猴子与羊皮袋都没能叫醒他。", en: "He seems to fall and to fall asleep at once; the monkey and the pouch behind him cannot wake him." } },
      { id: "mi-rebellious", img: "assets/img/mi-rebellious.jpg", title: { zh: "反抗的奴隶", en: "Rebellious Slave" }, year: "1513–1515", medium: { zh: "大理石", en: "Marble" },
        museum: { zh: "卢浮宫 · 巴黎", en: "Louvre · Paris" }, note: { zh: "他扭过身，绷紧每一条肌肉，像在挣脱看不见的绳索——连石头都跟着紧张。", en: "He twists, every muscle straining against invisible ropes — even the marble looks tense." } },
    ],
    museums: [
      { name: { zh: "梵蒂冈博物馆", en: "Vatican Museums" }, city: { zh: "梵蒂冈", en: "Vatican City" }, text: { zh: "西斯廷礼拜堂的《创世纪》与《最后的审判》，以及圣彼得大教堂里的《圣殇》。", en: "The Sistine ceiling and Last Judgment, plus the Pietà in St Peter’s Basilica." }, link: "https://www.museivaticani.va/" },
      { name: { zh: "佛罗伦萨学院美术馆", en: "Galleria dell’Accademia" }, city: { zh: "佛罗伦萨", en: "Florence" }, text: { zh: "《大卫》真身所在；还有他为教宗陵墓所作的奴隶像。", en: "The original David, together with a group of his unfinished slaves." }, link: "https://www.galleriaaccademiafirenze.it/" },
      { name: { zh: "乌菲齐美术馆", en: "Uffizi Galleries" }, city: { zh: "佛罗伦萨", en: "Florence" }, text: { zh: "《多尼圆图》《圣家族》与素描与版画部的大量手稿。", en: "The Doni Tondo and the Sacra Famiglia, plus many sheets in the prints and drawings department." }, link: "https://www.uffizi.it/" },
      { name: { zh: "圣伯多禄锁链堂", en: "San Pietro in Vincoli" }, city: { zh: "罗马", en: "Rome" }, text: { zh: "《摩西》——教宗尤利乌斯二世陵墓未竟工程的残响。", en: "The Moses — the surviving note of an unfinished papal tomb." } },
      { name: { zh: "斯福尔扎城堡", en: "Castello Sforzesco" }, city: { zh: "米兰", en: "Milan" }, text: { zh: "《隆达尼尼圣殇》，他最后一凿留下的身体。", en: "The Rondanini Pietà, the last body his chisel touched." } }
    ],
    books: [
      { cover: "assets/img/books/michelangelo-1.jpg", title: { zh: "米开朗琪罗：史诗一生", en: "Michelangelo: His Epic Life" }, author: "Martin Gayford", year: "2013", publisher: "Fig Tree / Penguin", note: { zh: "最扎实的现代传记，把书信与账本里的米开朗琪罗还原成一个会疲惫、会算钱、会动笔写信的人。", en: "The most solid modern biography — Michelangelo restored to a man who tired, kept accounts and wrote letters." } },
      { cover: "assets/img/books/michelangelo-2.jpg", title: { zh: "米开朗琪罗：艺术家、人与他的时代", en: "Michelangelo: The Artist, the Man, and His Times" }, author: "William E. Wallace", year: "2010", publisher: "Cambridge University Press", note: { zh: "从委托人、朋友与对手的角度，看这位大师如何在人情里做事。", en: "The master seen through patrons, friends and rivals — art as a life among people." } },
      { cover: "assets/img/books/michelangelo-3.jpg", title: { zh: "米开朗琪罗", en: "Michelangelo" }, author: "Gilles Néret", publisher: "Taschen · Basic Art", note: { zh: "图版极佳的大开本入门，适合先看画，再读字。", en: "A generously illustrated entry point: look first, read after." } },
      { cover: "assets/img/books/michelangelo-4.jpg", title: { zh: "西斯廷礼拜堂：新的观看", en: "The Sistine Chapel: A New Vision" }, author: "Heinrich W. Pfeiffer", year: "2007", publisher: "Abbeville Press", note: { zh: "逐格解读天顶画，配合图版一起看最过瘾。", en: "A scene-by-scene reading of the ceiling — best enjoyed beside the plates." } },
      { cover: "assets/img/books/michelangelo-5.jpg", title: { zh: "名人传", en: "Heroes: Beethoven, Michelangelo, Tolstoy" }, author: { zh: "罗曼·罗兰", en: "Romain Rolland" }, year: "1906", publisher: "Cahiers de la Quinzaine", note: { zh: "罗曼·罗兰“巨人三传”的合集——《贝多芬传》《米开朗琪罗传》《托尔斯泰传》；傅雷的译本让它在中文世界几乎无人不晓，写米开朗琪罗的这一卷最沉稳。", en: "Romain Rolland’s trio of lives in one volume — Beethoven, Michelangelo and Tolstoy. The Michelangelo essay, written in 1906, is the quiet centre of the set." } }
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
        note: { zh: "八十岁前的最后一件大雕塑，他把“狂喜”变成了几乎听不见的叹息。", en: "His last great sculpture before eighty: ecstasy reduced to something close to a whisper." } },
      { id: "be-truth", img: "assets/img/be-truth.jpg", title: { zh: "时间揭示的真理", en: "Truth Unveiled by Time" }, year: "1645–1652", medium: { zh: "大理石", en: "Marble" },
        museum: { zh: "博尔盖塞美术馆 · 罗马", en: "Galleria Borghese · Rome" }, note: { zh: "他为自己而作：时间把覆盖真理的布掀开，露出她那几乎未加修饰的身体。", en: "A work he made for himself: Time draws back the veil and reveals Truth, her body all but unadorned." } },
      { id: "be-costanza", img: "assets/img/be-costanza.jpg", title: { zh: "科斯坦扎·博纳雷利半身像", en: "Bust of Costanza Bonarelli" }, year: "c. 1636–1638", medium: { zh: "大理石", en: "Marble" },
        museum: { zh: "巴杰罗美术馆 · 佛罗伦萨", en: "Bargello · Florence" }, note: { zh: "他爱过这个女人——项链还系到一半，嘴唇微张，头发乱得就像她刚转过身来。", en: "He loved her — necklace half fastened, lips parted, hair disordered as if she had just turned around." } },
      { id: "be-triton", img: "assets/img/be-triton.jpg", title: { zh: "特里同喷泉", en: "Fontana del Tritone" }, year: "1642–1643", medium: { zh: "洞石", en: "Travertine" },
        museum: { zh: "巴贝里尼广场 · 罗马", en: "Piazza Barberini · Rome" }, note: { zh: "半人半鱼的特里同吹响海螺，泉水在空中画出四道弧线——城市中心的喷泉剧场。", en: "Triton blows his conch and the water traces four arcs in the air — a fountain theatre at the centre of the city." } },
      { id: "be-moro", img: "assets/img/be-moro.jpg", title: { zh: "摩尔人喷泉", en: "Fontana del Moro" }, year: "1653–1655", medium: { zh: "大理石与洞石", en: "Marble and travertine" },
        museum: { zh: "纳沃纳广场 · 罗马", en: "Piazza Navona · Rome" }, note: { zh: "在博尔塔设计的池子上，贝尔尼尼加了一个吹海螺的摩尔人，让整片广场像海底。", en: "On Giacomo della Porta’s basin Bernini added a Moor blowing a conch, turning the piazza into a seabed." } },
      { id: "be-elephant", img: "assets/img/be-elephant.jpg", title: { zh: "象与方尖碑", en: "Elephant and Obelisk" }, year: "1667", medium: { zh: "大理石与花岗岩", en: "Marble and granite" },
        museum: { zh: "密涅瓦广场 · 罗马", en: "Piazza della Minerva · Rome" }, note: { zh: "一只温顺的石象驮起古埃及方尖碑——亚历山大七世的徽记，也是罗马最可爱的怪念头。", en: "A gentle stone elephant carries an Egyptian obelisk — a conceit for Pope Alexander VII and one of Rome’s most lovable whims." } },
      { id: "be-habakkuk", img: "assets/img/be-habakkuk.jpg", title: { zh: "哈巴谷与天使", en: "Habakkuk and the Angel" }, year: "1655–1661", medium: { zh: "大理石", en: "Marble" },
        museum: { zh: "人民圣母教堂 · 罗马", en: "Santa Maria del Popolo · Rome" }, note: { zh: "基吉礼拜堂里，先知被天使提着头发转过身去——他被打断、被强行改变了方向。", en: "In the Chigi Chapel an angel twists the prophet around by the hair — interrupted, redirected by force." } },
      { id: "be-cathedra", img: "assets/img/be-cathedra.jpg", title: { zh: "圣彼得宝座", en: "Chair of Saint Peter (Cathedra Petri)" }, year: "1657–1666", medium: { zh: "镀金铜、大理石与灰泥", en: "Gilt bronze, marble and stucco" },
        museum: { zh: "圣彼得大教堂 · 梵蒂冈", en: "St Peter’s Basilica · Vatican City" }, note: { zh: "全教堂的透视中心：青铜宝座悬在半空，金色光芒里飞出天使与圣灵。", en: "The perspective heart of the basilica: a bronze chair suspended in mid-air, angels and the Holy Spirit bursting out of gold light." } },
      { id: "be-square", img: "assets/img/be-square.jpg", title: { zh: "圣彼得广场柱廊", en: "St Peter’s Square Colonnade" }, year: "1656–1667", medium: { zh: "洞石", en: "Travertine" },
        museum: { zh: "圣彼得广场 · 梵蒂冈城", en: "St Peter’s Square · Vatican City" }, note: { zh: "他让两列柱廊像张开的双臂抱住朝圣者——广场本身就是一件雕塑。", en: "Two curving colonnades open like arms to embrace the pilgrims — the piazza itself is a sculpture." } },
      { id: "be-alexander", img: "assets/img/be-alexander.jpg", title: { zh: "亚历山大七世陵墓", en: "Tomb of Pope Alexander VII" }, year: "1671–1678", medium: { zh: "大理石与镀金铜", en: "Marble and gilt bronze" },
        museum: { zh: "圣彼得大教堂 · 梵蒂冈", en: "St Peter’s Basilica · Vatican City" }, note: { zh: "死亡在帷幕下露出骷髅，时间举着沙漏，真理与仁爱守在两侧——他最后的剧场。", en: "Death lifts a curtain to show the skeleton, Time holds the hourglass, Truth and Charity keep watch — his final theatre." } },
      { id: "be-longinus", img: "assets/img/be-longinus.jpg", title: { zh: "圣朗基努斯像", en: "Saint Longinus" }, year: "1629–1638", medium: { zh: "大理石", en: "Marble" },
        museum: { zh: "圣彼得大教堂 · 梵蒂冈", en: "St Peter’s Basilica · Vatican City" }, note: { zh: "手握长矛的百夫长在光里张开双臂——四个壁龛像中最早也最投入的一件。", en: "The centurion with the spear throws open his arms in the light — the earliest and most committed of the four niche statues." } },
      { id: "be-medusa", img: "assets/img/be-medusa.jpg", title: { zh: "美杜莎", en: "Medusa" }, year: "c. 1638–1648", medium: { zh: "大理石", en: "Marble" },
        museum: { zh: "卡比托利欧博物馆 · 罗马", en: "Capitoline Museums · Rome" }, note: { zh: "大理石上的蛇发与惊恐的嘴唇——像一颗被砍下、还在流动思想的头。", en: "Serpent hair and a mouth in terror, carved in marble — a severed head still in the middle of a thought." } },
    ],
    museums: [
      { name: { zh: "博尔盖塞美术馆", en: "Galleria Borghese" }, city: { zh: "罗马", en: "Rome" }, text: { zh: "《阿波罗与达芙妮》《劫掠普洛塞庇娜》《大卫》都在这里——一屋子最年轻的杰作。", en: "Apollo and Daphne, the Rape of Proserpina and David are all here — a room of his youngest masterpieces." }, link: "https://galleriaborghese.beniculturali.it/en/" },
      { name: { zh: "梵蒂冈圣彼得大教堂与广场", en: "St Peter’s Basilica & Square" }, city: { zh: "梵蒂冈", en: "Vatican City" }, text: { zh: "青铜华盖与环抱广场的柱廊，他让整座建筑像在呼吸。", en: "The bronze baldachin and the colonnade that seems to breathe around the square." }, link: "https://www.vatican.va/various/basiliche/san_pietro/index_en.htm" },
      { name: { zh: "胜利圣母堂", en: "Santa Maria della Vittoria" }, city: { zh: "罗马", en: "Rome" }, text: { zh: "科尔纳罗礼拜堂——《圣特蕾莎的狂喜》。", en: "The Cornaro Chapel — the Ecstasy of Saint Teresa." } },
      { name: { zh: "纳沃纳广场", en: "Piazza Navona" }, city: { zh: "罗马", en: "Rome" }, text: { zh: "四河喷泉，连同身后的圣依搦斯教堂立面都出自他手。", en: "The Fountain of the Four Rivers, with the façade of Sant’Agnese behind it, also his." } },
      { name: { zh: "卢浮宫", en: "Musée du Louvre" }, city: { zh: "巴黎", en: "Paris" }, text: { zh: "路易十四胸像——一次短暂会面的长久回响。", en: "The bust of Louis XIV — the long echo of a single meeting." }, link: "https://www.louvre.fr/en" }
    ],
    books: [
      { cover: "assets/img/books/bernini-1.jpg", title: { zh: "贝尼尼：他的生活与他的罗马", en: "Bernini: His Life and His Rome" }, author: "Franco Mormando", year: "2011", publisher: "University of Chicago Press", note: { zh: "把贝尼尼放回罗马的街道、宫廷与人情里，写得像一部时代剧。", en: "Bernini put back into the streets, court and gossip of Rome — it reads like a period drama." } },
      { cover: "assets/img/books/bernini-2.jpg", title: { zh: "贝尼尼：罗马巴洛克的雕塑家", en: "Bernini: The Sculptor of the Roman Baroque" }, author: "Rudolf Wittkower", year: "1955", publisher: "Phaidon", note: { zh: "艺术史家的经典研究，作品分析的标杆。", en: "The classic art-historical study; the benchmark for reading his sculptures." } },
      { cover: "assets/img/books/bernini-3.jpg", title: { zh: "贝尼尼：以泥塑形", en: "Bernini: Sculpting in Clay" }, author: "C. D. Dickerson III, Anthony Sigel, Ian Wardropper", year: "2012", publisher: "The Metropolitan Museum of Art / Yale", note: { zh: "看泥稿如何变成大理石——创作现场的“火候”。", en: "How clay sketches become marble — the heat of the workshop." } },
      { cover: "assets/img/books/bernini-4.jpg", title: { zh: "贝尼尼传", en: "The Life of Gian Lorenzo Bernini" }, author: { zh: "多梅尼科·贝尼尼（Franco Mormando 英译）", en: "Domenico Bernini, trans. Franco Mormando" }, year: "2011", publisher: "Penn State University Press", note: { zh: "儿子写父亲的传记，一份带着深情也带着距离的一手文献。", en: "The son’s life of the father — a primary source, tender and distant at once." } }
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
        note: { zh: "城堡几乎看不清了，只剩一片发着光的蓝。它像是莫奈《日出·印象》的远房祖先。", en: "The castle has almost dissolved into a glowing blue. It looks like a distant ancestor of Monet’s Impression, Sunrise." } },
      { id: "tu-calais", img: "assets/img/tu-calais.jpg", title: { zh: "加莱码头", en: "Calais Pier" }, year: "1803", medium: { zh: "布面油画", en: "Oil on canvas" },
        museum: { zh: "英国国家美术馆 · 伦敦", en: "National Gallery · London" }, note: { zh: "他第一次真正面对法国海岸的风浪：渔夫、乘客与倾斜的船挤成一团。", en: "His first real confrontation with the Channel: fishermen, passengers and a leaning boat all crowding into one." } },
      { id: "tu-shipwreck", img: "assets/img/tu-shipwreck.jpg", title: { zh: "海难", en: "The Shipwreck" }, year: "1805", medium: { zh: "布面油画", en: "Oil on canvas" },
        museum: { zh: "泰特不列颠 · 伦敦", en: "Tate Britain · London" }, note: { zh: "船在暴风里倾斜，人与货物一起被抛入浪中——他从此迷上了自然的失序。", en: "A ship heels over in the storm, people and cargo thrown into the waves — his lifelong love of nature’s disorder begins." } },
      { id: "tu-dido", img: "assets/img/tu-dido.jpg", title: { zh: "建造迦太基的狄多", en: "Dido Building Carthage" }, year: "1815", medium: { zh: "布面油画", en: "Oil on canvas" },
        museum: { zh: "英国国家美术馆 · 伦敦", en: "National Gallery · London" }, note: { zh: "他与克劳德·洛兰的古典风景较劲：金色晨光里，帝国正要建起。", en: "His contest with Claude: a golden morning in which an empire is about to rise." } },
      { id: "tu-baiae", img: "assets/img/tu-baiae.jpg", title: { zh: "巴埃湾：阿波罗与西比尔", en: "The Bay of Baiae, with Apollo and the Sibyl" }, year: "1823", medium: { zh: "布面油画", en: "Oil on canvas" },
        museum: { zh: "泰特不列颠 · 伦敦", en: "Tate Britain · London" }, note: { zh: "阿波罗捧着一把沙，许给西比尔永生却不给青春——风景里埋着时间的寓言。", en: "Apollo holds out sand to grant the Sibyl eternal life without youth — a landscape with time buried in it." } },
      { id: "tu-hero", img: "assets/img/tu-hero.jpg", title: { zh: "赫罗与利安得离别", en: "The Parting of Hero and Leander" }, year: "1837", medium: { zh: "布面油画", en: "Oil on canvas" },
        museum: { zh: "英国国家美术馆 · 伦敦", en: "National Gallery · London" }, note: { zh: "一整个神话在晨雾里展开：她举着火把，他游向对岸，风暴已在远处聚集。", en: "An entire myth unrolls in dawn mist: she raises the torch, he swims for the far shore, a storm gathering behind." } },
      { id: "tu-modernrome", img: "assets/img/tu-modernrome.jpg", title: { zh: "现代罗马——牛场", en: "Modern Rome – Campo Vaccino" }, year: "1839", medium: { zh: "布面油画", en: "Oil on canvas" },
        museum: { zh: "盖蒂博物馆 · 洛杉矶", en: "J. Paul Getty Museum · Los Angeles" }, note: { zh: "他在罗马的旧广场上把废墟画成金色——既怀旧，也像在看一个帝国的残影。", en: "The Forum painted in gold — nostalgic and also like watching the afterimage of an empire." } },
      { id: "tu-venice", img: "assets/img/tu-venice.jpg", title: { zh: "威尼斯：从圣母安康教堂门廊望去", en: "Venice, from the Porch of Madonna della Salute" }, year: "c. 1835", medium: { zh: "布面油画", en: "Oil on canvas" },
        museum: { zh: "大都会艺术博物馆 · 纽约", en: "Metropolitan Museum of Art · New York" }, note: { zh: "潟湖在光里浮起来，城市的轮廓像一段快要消散的记忆。", en: "The lagoon floats in light, the city’s outline like a memory about to dissolve." } },
      { id: "tu-peace", img: "assets/img/tu-peace.jpg", title: { zh: "和平——海葬", en: "Peace – Burial at Sea" }, year: "1842", medium: { zh: "布面油画", en: "Oil on canvas" },
        museum: { zh: "泰特不列颠 · 伦敦", en: "Tate Britain · London" }, note: { zh: "为画家朋友威尔基而作：船在黑夜里升起火焰，送葬的人把目光投向光。", en: "Painted for his friend Wilkie: flames rise from the ship at night while mourners fix their eyes on the light." } },
      { id: "tu-goldenbough", img: "assets/img/tu-goldenbough.jpg", title: { zh: "金枝", en: "The Golden Bough" }, year: "1834", medium: { zh: "布面油画", en: "Oil on canvas" },
        museum: { zh: "泰特不列颠 · 伦敦", en: "Tate Britain · London" }, note: { zh: "维吉尔笔下要折下金枝才能进入冥界的传说，被他画成一片金色与深蓝交织的湖光。", en: "Virgil’s golden bough that opens the underworld becomes a lake of gold and deep blue." } },
      { id: "tu-trafalgar", img: "assets/img/tu-trafalgar.jpg", title: { zh: "特拉法尔加海战", en: "The Battle of Trafalgar" }, year: "1822–1824", medium: { zh: "布面油画", en: "Oil on canvas" },
        museum: { zh: "国家海事博物馆 · 格林尼治", en: "National Maritime Museum · Greenwich" }, note: { zh: "纳尔逊陨落的那一刻被画进桅杆与硝烟之中——后被他献给了海军。", en: "Nelson’s fall is folded into masts and smoke — a picture he later gave to the Navy." } },
    ],
    museums: [
      { name: { zh: "泰特不列颠", en: "Tate Britain" }, city: { zh: "伦敦", en: "London" }, text: { zh: "“透纳遗赠”：约三万件作品，从速写到最后的雾。", en: "The Turner Bequest: some 30,000 works, from early sketches to the last mist." }, link: "https://www.tate.org.uk/visit/tate-britain" },
      { name: { zh: "英国国家美术馆", en: "The National Gallery" }, city: { zh: "伦敦", en: "London" }, text: { zh: "《无畏号》与《雨、蒸汽和速度》。", en: "The Fighting Temeraire and Rain, Steam and Speed." }, link: "https://www.nationalgallery.org.uk/" },
      { name: { zh: "波士顿美术馆", en: "Museum of Fine Arts" }, city: { zh: "波士顿", en: "Boston" }, text: { zh: "《奴隶船》。", en: "The Slave Ship." }, link: "https://www.mfa.org/" },
      { name: { zh: "克利夫兰艺术博物馆", en: "Cleveland Museum of Art" }, city: { zh: "克利夫兰", en: "Cleveland" }, text: { zh: "《上议院和下议院的火灾》。", en: "The Burning of the Houses of Lords and Commons." }, link: "https://www.clevelandart.org/" },
      { name: { zh: "大都会艺术博物馆", en: "The Metropolitan Museum of Art" }, city: { zh: "纽约", en: "New York" }, text: { zh: "威尼斯组画与大量水彩。", en: "Venice watercolours and works on paper." }, link: "https://www.metmuseum.org/" }
    ],
    books: [
      { cover: "assets/img/books/turner-1.jpg", title: { zh: "透纳", en: "Turner" }, author: "Michael Bockemühl", publisher: "Taschen · Basic Art", note: { zh: "一册轻巧的入口，把“光的世界”讲得清清楚楚。", en: "A light-footed entry point that makes his “world of light” clear." } },
      { cover: "assets/img/books/turner-2.jpg", title: { zh: "透纳：奇妙的心智", en: "J. M. W. Turner: “A Wonderful Range of Mind”" }, author: "John Gage", year: "1987", publisher: "Yale University Press", note: { zh: "关于色彩与观看的经典研究，读透纳绕不开的一本。", en: "The classic study of colour and seeing — unavoidable for reading Turner." } },
      { cover: "assets/img/books/turner-3.jpg", title: { zh: "透纳：非凡的一生与时代", en: "Turner: The Extraordinary Life and Momentous Times of J. M. W. Turner" }, author: "Franny Moyle", year: "2016", publisher: "Viking", note: { zh: "把画家的倔强、吝啬与深情一并写进时代里。", en: "The painter’s stubbornness, meanness and tenderness, all set in their times." } },
      { cover: "assets/img/books/turner-4.jpg", title: { zh: "现代画家", en: "Modern Painters" }, author: "John Ruskin", year: "1843", note: { zh: "为透纳辩护的那本书——从一位年轻批评家的笔下，透纳成为“现代”的开端。", en: "The defence of Turner — from a young critic’s pen, Turner becomes the beginning of the modern." } }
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
        note: { zh: "伦敦的雾变成了紫色和金色。他说：“没有雾，伦敦就不会这么美。”", en: "London fog turned purple and gold. Without the fog, he said, London would not be beautiful." } },
      { id: "mo-women", img: "assets/img/mo-women.jpg", title: { zh: "花园里的女人们", en: "Women in the Garden" }, year: "1866–1867", medium: { zh: "布面油画", en: "Oil on canvas" },
        museum: { zh: "奥赛博物馆 · 巴黎", en: "Musée d’Orsay · Paris" }, note: { zh: "他在自家花园里挖出整块画布来画，光从树叶间漏到白裙上，像他后来一生的重复。", en: "Painted on a huge canvas dug into his own garden; light leaks through leaves onto white dresses, a subject he would repeat for life." } },
      { id: "mo-sainte-adresse", img: "assets/img/mo-sainte-adresse.jpg", title: { zh: "圣阿德雷斯花园", en: "Garden at Sainte-Adresse" }, year: "1867", medium: { zh: "布面油画", en: "Oil on canvas" },
        museum: { zh: "大都会艺术博物馆 · 纽约", en: "Metropolitan Museum of Art · New York" }, note: { zh: "红白小旗被海风吹起，阳伞下的人像坐在世界的边缘。", en: "Red-and-white flags lift in the sea wind; under the parasols people sit at the edge of the world." } },
      { id: "mo-grenouillere", img: "assets/img/mo-grenouillere.jpg", title: { zh: "青蛙塘", en: "La Grenouillère" }, year: "1869", medium: { zh: "布面油画", en: "Oil on canvas" },
        museum: { zh: "大都会艺术博物馆 · 纽约", en: "Metropolitan Museum of Art · New York" }, note: { zh: "他和雷诺阿并肩坐在河边，把水面上的反光画成一笔一笔跳跃的颜色。", en: "He and Renoir sat side by side by the river, breaking reflections into restless touches of paint." } },
      { id: "mo-boulevard", img: "assets/img/mo-boulevard.jpg", title: { zh: "卡普西纳大道", en: "Boulevard des Capucines" }, year: "1873–1874", medium: { zh: "布面油画", en: "Oil on canvas" },
        museum: { zh: "纳尔逊-阿特金斯艺术博物馆 · 堪萨斯城", en: "Nelson-Atkins Museum of Art · Kansas City" }, note: { zh: "从阳台上俯看的林荫道，行人被简化为几笔——城市第一次像河流一样流动。", en: "A boulevard seen from a balcony, passers-by reduced to strokes — the city flowing like a river for the first time." } },
      { id: "mo-pourville", img: "assets/img/mo-pourville.jpg", title: { zh: "普维尔悬崖步道", en: "The Cliff Walk at Pourville" }, year: "1882", medium: { zh: "布面油画", en: "Oil on canvas" },
        museum: { zh: "芝加哥艺术博物馆", en: "Art Institute of Chicago" }, note: { zh: "两个人站在崖顶，风把裙子与海都吹得偏向一边。", en: "Two figures on the cliff top, wind bending dress and sea in the same direction." } },
      { id: "mo-poplars", img: "assets/img/mo-poplars.jpg", title: { zh: "白杨树（四棵树）", en: "Poplars (The Four Trees)" }, year: "1891", medium: { zh: "布面油画", en: "Oil on canvas" },
        museum: { zh: "大都会艺术博物馆 · 纽约", en: "Metropolitan Museum of Art · New York" }, note: { zh: "四棵白杨在河岸上排成一行，像一首分节诗——他画了整整一夏。", en: "Four poplars in a row along the bank like stanzas of a poem — he painted them all summer." } },
      { id: "mo-charing", img: "assets/img/mo-charing.jpg", title: { zh: "查令十字桥", en: "Charing Cross Bridge" }, year: "1903", medium: { zh: "布面油画", en: "Oil on canvas" },
        note: { zh: "泰晤士河上的雾把桥与议会大厦都融成粉紫色的一团呼吸。", en: "Fog on the Thames melts bridge and Parliament into a single pink-violet breath." } },
      { id: "mo-waterloo", img: "assets/img/mo-waterloo.jpg", title: { zh: "滑铁卢桥", en: "Waterloo Bridge" }, year: "1903", medium: { zh: "布面油画", en: "Oil on canvas" },
        note: { zh: "他从旅馆窗口一遍遍画这座桥，晨光把桥洞变成蓝色的剪影。", en: "From his hotel window he painted the bridge again and again, dawn turning its arches into blue silhouettes." } },
      { id: "mo-sangiorgio", img: "assets/img/mo-sangiorgio.jpg", title: { zh: "黄昏的圣乔治·马焦雷", en: "San Giorgio Maggiore at Dusk" }, year: "1908", medium: { zh: "布面油画", en: "Oil on canvas" },
        museum: { zh: "威尔士国家博物馆 · 卡迪夫", en: "National Museum Cardiff" }, note: { zh: "威尼斯的晚霞把教堂烧成深红，又让水把它摇碎。", en: "Venetian sunset burns the church crimson, then breaks it apart on the water." } },
      { id: "mo-regatta", img: "assets/img/mo-regatta.jpg", title: { zh: "阿让特伊的赛船", en: "Regatta at Argenteuil" }, year: "c. 1872–1874", medium: { zh: "布面油画", en: "Oil on canvas" },
        museum: { zh: "奥赛博物馆 · 巴黎", en: "Musée d’Orsay · Paris" }, note: { zh: "白帆在水面上像几块亮白的色斑，划手与水波都化成了速度。", en: "White sails flash on the water like patches of light; rowers and ripples dissolve into speed." } },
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
      { cover: "assets/img/books/monet-1.jpg", title: { zh: "莫奈：印象派的胜利", en: "Monet: The Triumph of Impressionism" }, author: "Daniel Wildenstein", publisher: "Taschen", note: { zh: "最全的作品年表与图版，一本可以当画册收藏的厚书。", en: "The fullest catalogue and plates — a book to own as an album." } },
      { cover: "assets/img/books/monet-2.jpg", title: { zh: "莫奈", en: "Monet" }, author: "Christoph Heinrich", publisher: "Taschen · Basic Art", note: { zh: "轻巧的入门，适合先认识他的颜色。", en: "A compact introduction to his colour." } },
      { cover: "assets/img/books/monet-3.jpg", title: { zh: "莫奈本人", en: "Monet by Himself" }, author: { zh: "理查德·肯德尔（编）", en: "Richard Kendall (ed.)" }, year: "1989", note: { zh: "他自己的书信与访谈——比任何传记都更直接。", en: "His own letters and interviews — more direct than any biography." } },
      { cover: "assets/img/books/monet-4.jpg", title: { zh: "不为人知的莫奈：色粉画与素描", en: "The Unknown Monet: Pastels and Drawings" }, author: "James A. Ganz & Richard Kendall", year: "2007", publisher: "Clark Art Institute / Yale", note: { zh: "在油画之外，补上他“手稿”的那一面。", en: "The draftsman beside the painter." } }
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
        note: { zh: "严寒里的劳作：锯冰、拖运、堆垛。2023 年以 98.4 万加元成交，创下他的拍卖纪录。", en: "Labour in deep cold: sawing ice, hauling, stacking. In 2023 it sold for C$984,000, his auction record." } },
      { id: "ga-goose", img: "assets/img/ga-goose.jpg", title: { zh: "布列塔尼牧鹅女", en: "Brittany Goose Girl" }, year: "1908", medium: { zh: "布面油画", en: "Oil on canvas" },
        note: { zh: "布列塔尼的少女赶着鹅群走过乡间，像一幅为故乡写的温柔速写。", en: "A Breton girl drives her geese through the fields — a tender sketch of a place he loved." } },
      { id: "ga-night", img: "assets/img/ga-night.jpg", title: { zh: "魁北克夜景", en: "Street Scene, Quebec at Night" }, year: "1917", medium: { zh: "布面油画", en: "Oil on canvas" },
        note: { zh: "路灯把石板路照成蜂蜜色，人影被拉长，像冬夜里的梦游者。", en: "Street lamps turn cobbles honey-coloured, figures stretched like sleepwalkers in a winter night." } },
    ],
    museums: [
      { name: { zh: "加拿大国家美术馆", en: "National Gallery of Canada" }, city: { zh: "渥太华", en: "Ottawa" }, text: { zh: "《劳伦琴之冬》《劳伦琴的农庄》等风景与版画。", en: "In the Laurentians, Winter, A Laurentian Homestead and works on paper." }, link: "https://www.gallery.ca/" },
      { name: { zh: "蒙特利尔美术博物馆", en: "Montreal Museum of Fine Arts" }, city: { zh: "蒙特利尔", en: "Montreal" }, text: { zh: "《迪纳尔海滩》与他的部分插图原稿。", en: "La plage de Dinard and illustration work." }, link: "https://www.mbam.qc.ca/en/" },
      { name: { zh: "魁北克国立美术博物馆", en: "Musée national des beaux-arts du Québec" }, city: { zh: "魁北克市", en: "Quebec City" }, text: { zh: "《红色雪橇》与 2006 年大型回顾展的核心馆藏。", en: "La Carriole rouge and core holdings from the 2006 retrospective." }, link: "https://www.mnbaq.org/" },
      { name: { zh: "安大略美术馆", en: "Art Gallery of Ontario" }, city: { zh: "多伦多", en: "Toronto" }, text: { zh: "加拿大风景画收藏中的加尼翁。", en: "Gagnon in the Canadian landscape collection." }, link: "https://ago.ca/" },
      { name: { zh: "麦克迈克尔加拿大艺术收藏馆", en: "McMichael Canadian Art Collection" }, city: { zh: "克莱因堡", en: "Kleinburg" }, text: { zh: "与七人画派同室陈列的冬景。", en: "His winters alongside the Group of Seven." }, link: "https://mcmichael.com/" }
    ],
    books: [
      { cover: "assets/img/books/gagnon-1.jpg", title: { zh: "克拉伦斯·加尼翁 1881–1942：梦一般的风景", en: "Clarence Gagnon, 1881–1942: Dreaming the Landscape" }, author: "Hélène Sicotte & Michèle Grandbois", year: "2006", publisher: "Musée national des beaux-arts du Québec", note: { zh: "最权威的回顾展图录，研究加尼翁的必读。", en: "The definitive retrospective catalogue — essential for studying Gagnon." } },
      { cover: "assets/img/books/gagnon-2.jpg", title: { zh: "玛丽亚·夏普德莱纳（加尼翁插图版）", en: "Maria Chapdelaine (illustrated by Clarence Gagnon)" }, author: "Louis Hémon", year: "1933", note: { zh: "他配插图的经典小说，插图本身已是艺术品。找带加尼翁插图的版本。", en: "The classic novel he illustrated; the illustrations are artworks in their own right. Look for the Gagnon edition." } },
      { cover: "assets/img/books/gagnon-3.jpg", title: { zh: "加拿大印象派：重新发现的旅程", en: "Impressionism in Canada: A Journey of Rediscovery" }, author: "A. K. Prakash", year: "2015", publisher: "Arnoldsche", note: { zh: "把加尼翁放回加拿大印象派的脉络里。", en: "Places Gagnon within the current of Canadian Impressionism." } },
      { cover: "assets/img/books/gagnon-4.jpg", title: { zh: "加拿大绘画简史", en: "A Concise History of Canadian Painting" }, author: "Dennis Reid", publisher: "Oxford University Press", note: { zh: "先读一遍大历史，再回头看他的雪。", en: "Read the larger history first, then return to his snow." } }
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
      { id: "ho-splash", img: "assets/img/ho-splash.jpg", title: { zh: "大水花", en: "A Bigger Splash" }, year: "1967", medium: { zh: "布面丙烯", en: "Acrylic on canvas" }, museum: { zh: "泰特不列颠 · 伦敦", en: "Tate Britain · London" },
        note: { zh: "画面里没有跳水的人，只有刚溅起的水花——那一瞬比任何人物都更在场。", en: "No diver in the picture — only the splash just raised. That instant is more present than any figure." },
        link: "https://www.tate.org.uk/art/artworks/hockney-a-bigger-splash-t03254" },
      { id: "ho-clarks", img: "assets/img/ho-clarks.jpg", title: { zh: "克拉克夫妇与珀西", en: "Mr and Mrs Clark and Percy" }, year: "1970–1971", medium: { zh: "布面丙烯", en: "Acrylic on canvas" }, museum: { zh: "泰特不列颠 · 伦敦", en: "Tate Britain · London" },
        note: { zh: "一对新婚夫妇、一只白猫。猫在丈夫这边，不在妻子这边——婚姻里的张力全在构图上。", en: "Newlyweds and a white cat. The cat is on his side, not hers — the tension of a marriage in one composition." },
        link: "https://www.tate.org.uk/art/artworks/hockney-mr-and-mrs-clark-and-percy-t01269" },
      { id: "ho-portrait", img: "assets/img/ho-portrait.jpg", title: { zh: "艺术家肖像（泳池与两个人像）", en: "Portrait of an Artist (Pool with Two Figures)" }, year: "1972", medium: { zh: "布面丙烯", en: "Acrylic on canvas" }, museum: { zh: "私人收藏", en: "Private collection" },
        note: { zh: "一个人在水里，一个人穿红衣站在岸上。2018 年以 9030 万美元售出，创下当时在世艺术家的拍卖纪录。", en: "One figure in the water, another in red on the bank. Sold in 2018 for $90.3 million — then a record for a living artist." },
        link: "https://www.christies.com/en/lot/lot-6171867" },
      { id: "ho-drive", img: "assets/img/ho-drive.jpg", title: { zh: "穆赫兰道：通往画室的路", en: "Mulholland Drive: The Road to the Studio" }, year: "1980", medium: { zh: "布面丙烯 · 多块拼贴", en: "Acrylic on canvas, multiple panels" }, museum: { zh: "洛杉矶郡立艺术博物馆 · 洛杉矶", en: "LACMA · Los Angeles" },
        note: { zh: "从空中俯瞰洛杉矶的蜿蜒道路，像把车窗外的一切摊平在画布上。", en: "Los Angeles from the air, the winding road spread flat like a windshield unfolded onto canvas." },
        link: "https://collections.lacma.org/object/45065" },
      { id: "ho-canyon", img: "assets/img/ho-canyon.jpg", title: { zh: "更大的大峡谷", en: "A Bigger Grand Canyon" }, year: "1998", medium: { zh: "布面丙烯 · 60 块画布", en: "Oil / acrylic on 60 canvases" }, museum: { zh: "澳大利亚国家美术馆 · 堪培拉", en: "National Gallery of Australia · Canberra" },
        note: { zh: "由 60 块画布拼成的大峡谷，让观众像转动头部一样看风景。", en: "Sixty canvases joined into one Grand Canyon, asking the viewer to turn their head like a tourist." },
        link: "https://searchthecollection.nga.gov.au/object/20923" },
      { id: "ho-garrowby", img: "assets/img/ho-garrowby.jpg", title: { zh: "加罗比山", en: "Garrowby Hill" }, year: "1998", medium: { zh: "布面丙烯", en: "Acrylic on canvas" }, museum: { zh: "波士顿美术馆 · 波士顿", en: "Museum of Fine Arts · Boston" },
        note: { zh: "约克郡的丘陵被画成一条通往天际的路，田野像拼布一样铺开。", en: "The Yorkshire Wolds painted as a road leading straight to the sky, fields spread like a patchwork quilt." },
        link: "https://collections.mfa.org/search/garrowby%20hill/objects" },
      { id: "ho-trees", img: "assets/img/ho-trees.jpg", title: { zh: "沃特附近的大树", en: "Bigger Trees Near Warter" }, year: "2007", medium: { zh: "布面油画 · 50 块画布", en: "Oil on 50 canvases" }, museum: { zh: "泰特不列颠 · 伦敦", en: "Tate Britain · London" },
        note: { zh: "50 块画布拼接的约克郡早春。他把它挂满一面墙，又在屋顶上架起画架。", en: "Fifty joined canvases of an early Yorkshire spring — painted from a scaffold on the roof and hung as one wall." },
        link: "https://www.tate.org.uk/art/artworks/hockney-bigger-trees-near-warter-or-ou-peinture-sur-le-motif-pour-le-nouvel-age-post-t12887" },
      { id: "ho-spring", img: "assets/img/ho-spring.jpg", title: { zh: "2011 年沃德盖特东约克郡的春天到来", en: "The Arrival of Spring in Woldgate, East Yorkshire in 2011" }, year: "2011", medium: { zh: "iPad 绘画", en: "iPad drawings" }, museum: { zh: "多处及私人收藏", en: "Various collections" },
        note: { zh: "每天一张 iPad 画，记录同一段路的春天。他喜欢那种可以立刻放大、再画一笔的感觉。", en: "An iPad drawing a day, recording spring along one lane. He loved that he could zoom, draw again, start over." },
        link: "https://www.thedavidhockneyfoundation.org/chronology/2011" },
      { id: "ho-boys", img: "assets/img/ho-boys.jpg", title: { zh: "两个男孩紧紧相拥", en: "We Two Boys Together Clinging" }, year: "1961", medium: { zh: "木板油画", en: "Oil on board" },
        note: { zh: "两个男人的身体纠缠在一起，标题取自惠特曼的诗句——他最早也最大胆的宣言之一。", en: "Two men’s bodies tangled together, the title taken from Whitman — one of his earliest and boldest declarations." } },
      { id: "ho-pool", img: "assets/img/ho-pool.jpg", title: { zh: "彼得从尼克的泳池里出来", en: "Peter Getting Out of Nick’s Pool" }, year: "1966", medium: { zh: "布面丙烯", en: "Acrylic on canvas" },
        museum: { zh: "沃克美术馆 · 利物浦", en: "Walker Art Gallery · Liverpool" }, note: { zh: "水波被画成一片整齐的蓝色花纹，彼得正从池边爬上来——泳池成为他往后四十年的舞台。", en: "The water is a neat pattern of blue ripples as Peter climbs out — the pool becomes his stage for the next forty years." } },
      { id: "ho-nickwilder", img: "assets/img/ho-nickwilder.jpg", title: { zh: "尼克·怀尔德肖像", en: "Portrait of Nick Wilder" }, year: "1966", medium: { zh: "布面丙烯", en: "Acrylic on canvas" },
        note: { zh: "画商穿着泳裤站在泳池边，身体被简化为几块干净的色面，像洛杉矶的阳光本身。", en: "The dealer in swim briefs beside the pool, his body reduced to clean planes of colour — Los Angeles sunlight itself." } },
      { id: "ho-lawn", img: "assets/img/ho-lawn.jpg", title: { zh: "正在喷水的草坪", en: "A Lawn Being Sprinkled" }, year: "1967", medium: { zh: "布面丙烯", en: "Acrylic on canvas" },
        note: { zh: "水管里的水喷成细密的弧线，草坪像一块被反复擦亮的绿色地毯。", en: "A hose throws fine arcs of water across a lawn scrubbed to a brilliant green." } },
      { id: "ho-collectors", img: "assets/img/ho-collectors.jpg", title: { zh: "美国收藏家（弗雷德与玛西娅·韦斯曼）", en: "American Collectors (Fred and Marcia Weisman)" }, year: "1968", medium: { zh: "布面丙烯", en: "Acrylic on canvas" },
        museum: { zh: "芝加哥艺术博物馆", en: "Art Institute of Chicago" }, note: { zh: "一对收藏家夫妇被画成两尊坚硬、沉默的像，连同花园里的图腾柱一起，成为“美国的财富”肖像。", en: "A collector couple painted like two hard, silent statues, with a garden totem — a portrait of American wealth." } },
      { id: "ho-ring", img: "assets/img/ho-ring.jpg", title: { zh: "漂浮在泳池里的橡皮圈", en: "Rubber Ring Floating in a Swimming Pool" }, year: "1971", medium: { zh: "布面丙烯", en: "Acrylic on canvas" },
        note: { zh: "空无一人的泳池里只漂着一个红色橡皮圈——比《大水花》更安静，也更悬。", en: "An empty pool with only a red rubber ring afloat — quieter than A Bigger Splash, and more suspended." } },
      { id: "ho-fuji", img: "assets/img/ho-fuji.jpg", title: { zh: "富士山与花", en: "Mt. Fuji and Flowers" }, year: "1972", medium: { zh: "布面丙烯", en: "Acrylic on canvas" },
        note: { zh: "富士山被缩小成一座安静的蓝色锥体，前景的花却靠近得几乎触到画框。", en: "Mount Fuji shrinks to a quiet blue cone while the flowers in front press right up against the frame." } },
      { id: "ho-parents", img: "assets/img/ho-parents.jpg", title: { zh: "我的父母", en: "My Parents" }, year: "1977", medium: { zh: "布面油画", en: "Oil on canvas" }, museum: { zh: "泰特不列颠 · 伦敦", en: "Tate Britain · London" },
        note: { zh: "父亲低头读报，母亲坐在镜前——他用了好几年才敢把两个人放进同一张画里，像把一句最普通的家常话说出声。", en: "His father reads, his mother sits before the mirror — it took years before he dared put them both in one picture, like saying the plainest family sentence aloud." } },
      { id: "ho-nichols", img: "assets/img/ho-nichols.jpg", title: { zh: "尼科尔斯峡谷", en: "Nichols Canyon" }, year: "1980", medium: { zh: "布面丙烯", en: "Acrylic on canvas" },
        note: { zh: "从好莱坞山俯瞰，蜿蜒的道路像一条反复折回的蓝色丝带——他每天开车经过的风景。", en: "The Hollywood Hills from above, the road folding back like a blue ribbon — the view of his daily drive." } },
      { id: "ho-acatlan", img: "assets/img/ho-acatlan.jpg", title: { zh: "绕行阿卡特兰酒店庭院一周", en: "A Walk Around the Hotel Courtyard, Acatlan" }, year: "1985", medium: { zh: "布面油画 · 两块画布", en: "Oil on canvas, two panels" },
        note: { zh: "两块巨大的画布拼成一段行走：屋檐、盆栽、雨伞与转角依次展开，像把脚步变成卷轴。", en: "Two huge canvases become a walk: eaves, pots, umbrellas and corners unfold in sequence, footstep turned into scroll." } },
      { id: "ho-woldgate", img: "assets/img/ho-woldgate.jpg", title: { zh: "沃德盖特树林，3月30日–4月21日", en: "Woldgate Woods, 30 March – 21 April" }, year: "2006", medium: { zh: "布面油画 · 六块画布", en: "Oil on 6 canvases" },
        note: { zh: "六块画布拼成一条林间路，树干交错上扬——他回到约克郡后最倔强、也最宽阔的一次凝视。", en: "Six canvases join into one woodland path, trunks crossing upward — his most stubborn and expansive gaze after returning to Yorkshire." } },
      { id: "ho-earlyspring", img: "assets/img/ho-earlyspring.jpg", title: { zh: "沃德盖特的早春", en: "Early Spring, Woldgate" }, year: "2010", medium: { zh: "布面油画", en: "Oil on canvas" },
        note: { zh: "树还没有长出叶子，颜色却已经不再是冬天的——他画的不是树，是季节刚刚转弯的那一刻。", en: "The trees are bare, yet the colour is no longer winter’s — he paints not the trees but the instant a season turns." } },
    ],
    museums: [
      { name: { zh: "泰特不列颠", en: "Tate Britain" }, city: { zh: "伦敦", en: "London" }, text: { zh: "《大水花》《克拉克夫妇与珀西》《沃特附近的大树》——从波普到约克郡的一条线。", en: "A Bigger Splash, Mr and Mrs Clark and Percy and Bigger Trees Near Warter — Pop to Yorkshire in one line." }, link: "https://www.tate.org.uk/visit/tate-britain" },
      { name: { zh: "大都会艺术博物馆", en: "The Metropolitan Museum of Art" }, city: { zh: "纽约", en: "New York" }, text: { zh: "大量版画、素描与摄影拼贴收藏。", en: "A deep holding of prints, drawings and photo collages." }, link: "https://www.metmuseum.org/" },
      { name: { zh: "澳大利亚国家美术馆", en: "National Gallery of Australia" }, city: { zh: "堪培拉", en: "Canberra" }, text: { zh: "《更大的大峡谷》。", en: "A Bigger Grand Canyon." }, link: "https://nga.gov.au/" },
      { name: { zh: "波士顿美术馆", en: "Museum of Fine Arts" }, city: { zh: "波士顿", en: "Boston" }, text: { zh: "《加罗比山》。", en: "Garrowby Hill." }, link: "https://www.mfa.org/" },
      { name: { zh: "洛杉矶郡立艺术博物馆", en: "LACMA" }, city: { zh: "洛杉矶", en: "Los Angeles" }, text: { zh: "《穆赫兰道：通往画室的路》——他画的那座城市。", en: "Mulholland Drive: The Road to the Studio — the city he painted." }, link: "https://www.lacma.org/" }
    ],
    books: [
      { cover: "assets/img/books/hockney-1.jpg", title: { zh: "大卫·霍克尼：更大的画面", en: "David Hockney: A Bigger Picture" }, author: { zh: "Marco Livingstone 等", en: "Marco Livingstone et al." }, year: "2012", publisher: "Royal Academy of Arts / Thames & Hudson", note: { zh: "2012 年皇家艺术学院大展图录，约克郡时期的集大成。", en: "The 2012 Royal Academy exhibition catalogue — the Yorkshire years in full." } },
      { cover: "assets/img/books/hockney-2.jpg", title: { zh: "春天不能被取消：霍克尼在诺曼底", en: "Spring Cannot Be Cancelled: David Hockney in Normandy" }, author: "Martin Gayford & David Hockney", year: "2021", publisher: "Thames & Hudson", note: { zh: "与老友的对谈书信集：关于春天、光与一辈子画画这件事。", en: "Letters with an old friend on spring, light and a lifetime of painting." } },
      { cover: "assets/img/books/hockney-3.jpg", title: { zh: "隐秘的知识：重新发现古代大师的失传技法", en: "Secret Knowledge: Rediscovering the Lost Techniques of the Old Masters" }, author: "David Hockney", year: "2001", publisher: "Thames & Hudson", note: { zh: "他自己写的书：大师们是不是用了光学器械？“看”本身就是技术。", en: "His own book: did the old masters use lenses? Seeing is itself a technique." } },
      { cover: "assets/img/books/hockney-4.jpg", title: { zh: "大卫·霍克尼传", en: "David Hockney: The Biography" }, author: "Christopher Simon Sykes", year: "2011–2014", publisher: "Century / Doubleday", note: { zh: "两卷本传记，把那个永远好奇的约克郡男孩写活了。", en: "A two-volume life that brings the ever-curious Yorkshire boy alive." } }
    ],
    note: {
      zh: "霍克尼让我意识到，明亮本身就是一种勇气。他七八十岁了，还在用 iPad 画春天、在诺曼底画四季——好像时间只是换了一种光。收藏他，其实是收藏一种“明天还可以更鲜亮”的信心。",
      en: "Hockney makes me feel that brightness is itself a kind of courage. In his eighties he was still drawing spring on an iPad, painting Normandy through the seasons — as if time were only another kind of light. Collecting him means collecting the faith that tomorrow can be brighter."
    }
  },

  /* =================================================================
     07 · RUPRECHT VON KAUFMANN
     ================================================================= */
  {
    id: "kaufmann",
    no: "07",
    birthYear: 1974,
    color: "#2f6a78",
    name: { zh: "鲁普雷希特·冯·考夫曼", en: "Ruprecht von Kaufmann" },
    full: { zh: "鲁普雷希特·冯·考夫曼", en: "Ruprecht von Kaufmann" },
    years: "1974 —",
    era: { zh: "当代", en: "Contemporary" },
    place: { zh: "德国 · 慕尼黑 / 柏林", en: "Munich & Berlin, Germany" },
    epithet: { zh: "在油毡上刻出梦境", en: "Carving dreams into linoleum" },
    quote: {
      text: { zh: "绘画能做到什么？", en: "What can painting achieve?" },
      by: { zh: "他反复回到的那个问题", en: "The question he keeps returning to" }
    },
    intro: {
      zh: "生于慕尼黑，在洛杉矶学会讲故事，在柏林把油画颜料刻进彩色亚麻油毡。他不用照片、不请模特，只凭想象起笔：风里被吹歪的人影、夜路上的狗、车站与酒吧、童话里的森林。2021 至 2023 年，他以《Hundert》回望一百年前的魏玛，把奥托·迪克斯的锋利带到今天。",
      en: "Born in Munich, taught to tell stories in Los Angeles, and in Berlin carving oil paint into coloured linoleum. He works from imagination — no photographs, no models: figures bent by the wind, a dog on a night road, stations and bars, fairy-tale woods. In Hundert (2021–23) he looked back a century to Weimar, carrying Otto Dix’s edge into the present."
    },
    portrait: "assets/img/p-kaufmann.jpg",
    portraitNote: { zh: "Kristin Hjellegjerde Gallery 提供", en: "Courtesy of Kristin Hjellegjerde Gallery" },
    cover: "hu-flamingo",
    wall: ["hu-flamingo", "hu-herbst", "hu-wal", "hu-eltern", "hu-fabel", "hu-entertainer"],
    timeline: [
      { y: "1974", t: { zh: "生于慕尼黑", en: "Born in Munich" }, d: { zh: "童年在巴伐利亚度过，后来随家人移居美国。", en: "Childhood in Bavaria, then the family moved to the United States." } },
      { y: "1997", t: { zh: "毕业于艺术中心设计学院", en: "Art Center College of Design" }, d: { zh: "在帕萨迪纳学习绘画与插画，以优异成绩毕业。漫画、小说与电影是更早的老师。", en: "Studied painting and illustration in Pasadena and graduated with distinction. Comics, novels and films were his first teachers." } },
      { y: "2003", t: { zh: "定居柏林", en: "Settles in Berlin" }, d: { zh: "在洛杉矶与纽约生活数年后搬到柏林，并一直工作、生活至今。", en: "After years in Los Angeles and New York he moves to Berlin, where he lives and works." } },
      { y: "2007", t: { zh: "康拉德·阿登纳基金会大奖", en: "Konrad-Adenauer-Stiftung award" }, d: { zh: "获评委会大奖，并在基金会举办大型个展，开始被更广泛地看见。", en: "Wins the foundation’s main grant and a large solo show, bringing wider attention." } },
      { y: "2012", t: { zh: "莱比锡美术学院教授", en: "Professorship in Leipzig" }, d: { zh: "2012 至 2014 年在莱比锡视觉艺术学院教授人体与素描，此前也曾在柏林艺术大学与汉堡应用科技大学任教。", en: "Teaches anatomy and drawing at the Academy of Fine Arts Leipzig from 2012 to 2014, after teaching in Berlin and Hamburg." } },
      { y: "2014", t: { zh: "《寓言》与《奥德赛》", en: "Fabel & Odyssee" }, d: { zh: "八米长的《寓言》在柏林乔治·科尔贝博物馆展出；同年开始以油毡与拼贴展开《漫长的归途》。", en: "The eight-metre Fabel at the Georg Kolbe Museum in Berlin; the same year he begins the long-way-home cycle." } },
      { y: "2018", t: { zh: "《天空的撤离》与《我的父母》", en: "Die Evakuierung des Himmels" }, d: { zh: "在埃尔福特美术馆举办大型个展；家庭组画《我的父母（当他们像我如今这般年纪）》在同一时期完成。", en: "A major solo show at Kunsthalle Erfurt; the family cycle Meine Eltern is painted around the same time." } },
      { y: "2021", t: { zh: "《Hundert》开始", en: "Hundert begins" }, d: { zh: "以“一百”为题，回望百年前的魏玛共和国与奥托·迪克斯：三十余幅大画，把历史与今天的街景叠在一起。", en: "Under the title Hundert (One Hundred), he looks back at the Weimar Republic and Otto Dix: more than thirty large paintings folding history into today’s streets." } },
      { y: "2023", t: { zh: "《Hundert》斯图加特个展", en: "Hundert in Stuttgart" }, d: { zh: "系列在斯图加特托马斯·富克斯画廊完整亮相；《火烈鸟革命》《宣言》等作成为这段时期的面孔。", en: "The series is shown at Galerie Thomas Fuchs, Stuttgart; Die Flamingo Revolution and Manifest become its faces." } },
      { y: "2024", t: { zh: "《白鲸》与《荒原》", en: "Der weiße Wal & Wasteland" }, d: { zh: "《白鲸》在上海蓝骑士艺术展出；个展《Wasteland》在贝恩斯海姆博物馆举行。", en: "Der weiße Wal shows at Bluerider ART Shanghai; the solo show Wasteland opens at Museum Bensheim." } },
      { y: "2025", t: { zh: "《HERBST》与《Hundert》画册", en: "HERBST & the Hundert monograph" }, d: { zh: "9 月起《HERBST》在柏林卢措广场之家（HaL）展出至 2026 年初；12 月 HIRMER 出版社推出《Hundert》大型画册。", en: "HERBST opens at Haus am Lützowplatz, Berlin in September and runs into early 2026; in December HIRMER publishes the Hundert monograph." } }
    ],
    phases: [
      {
        no: "I", name: { zh: "把颜料刻进油毡", en: "Carving the Surface" }, years: "2013–2016",
        text: { zh: "他放弃画布，改在彩色亚麻油毡上作画：油彩还未干，就被油毡刀、电钻、打磨机和锯子刻出划痕。形象从涂抹与刻痕里长出来，像记忆自己浮出表面。", en: "He leaves canvas for coloured linoleum: while the oil paint is wet, linoleum knives, drills, grinders and saws cut into it. Figures grow out of smears and incisions, as if memory were surfacing on its own." },
        works: ["hu-fabel", "hu-ogygia"]
      },
      {
        no: "II", name: { zh: "夜晚、街道与人群", en: "Nights, Streets, Crowds" }, years: "2017–2022",
        text: { zh: "酒吧、舞台、浴室、夜里的城市。人群靠得很近，却各自陷在自己的光里；他画的不是社交，而是现代生活里那种拥挤的孤独。", en: "Bars, stages, bathrooms, the city at night. Figures stand close yet each is caught in their own light; he paints not sociability but the crowded loneliness of modern life." },
        works: ["hu-entertainer", "hu-fake"]
      },
      {
        no: "III", name: { zh: "废墟上的家庭", en: "Family in the Ruins" }, years: "2018–2020",
        text: { zh: "《我的父母》与《椅子之间》把镜头对准最亲近的人：父母、旧家具、墙纸上的小鱼。家既温暖又正在坍塌，这是他对“遗产”最私人的一笔。", en: "Meine Eltern and Zwischen den Stühlen turn to those closest: parents, old furniture, small fish on the wallpaper. Home is warm and collapsing at once — his most personal account of inheritance." },
        works: ["hu-eltern"]
      },
      {
        no: "IV", name: { zh: "一百年之后：Hundert", en: "A Hundred Years On: Hundert" }, years: "2021–2025",
        text: { zh: "疫情、战争与街头的回声，让他想到一百年前的魏玛。三十多幅大画没有复刻奥托·迪克斯，而是把同一股尖锐带回此刻：历史没有过去，它只是换了衣服。", en: "Pandemic, war and the echo of the streets reminded him of Weimar a century ago. More than thirty large canvases do not copy Otto Dix; they bring the same edge to the present: history has not passed, it has only changed clothes." },
        works: ["hu-manifest", "hu-flamingo", "hu-wal", "hu-herbst"]
      }
    ],
    works: [
      { id: "hu-flamingo", img: "assets/img/hu-flamingo.jpg", title: { zh: "火烈鸟革命", en: "Die Flamingo Revolution" }, year: "2023", medium: { zh: "亚麻油毡上的油画", en: "Oil on linoleum" }, museum: { zh: "私人收藏（Hundert 系列）", en: "Private collection (Hundert)" },
        note: { zh: "暮色里一个提粉色袋子的老人、一只蓝灰色的狗、一个穿荧光绿外套奔跑的人。Hundert 系列中最早被认出的面孔之一：荒诞、温柔，又有点不安。", en: "At dusk an old man with a pink bag, a blue-grey dog, a runner in a lime jacket. One of the first faces of Hundert: absurd, tender and faintly unsettling." } },
      { id: "hu-manifest", img: "assets/img/hu-manifest.jpg", title: { zh: "宣言", en: "Manifest" }, year: "2023", medium: { zh: "亚麻油毡上的油画", en: "Oil on linoleum" }, museum: { zh: "私人收藏（Hundert 系列）", en: "Private collection (Hundert)" },
        note: { zh: "一张侧脸的近景：青蓝色的皮肤、金绿色的头发、亮得发光的眼睛。像一张一百年前的海报，也像今天的社交媒体头像。", en: "A close profile: turquoise skin, olive-gold hair, an eye lit like a lamp. It looks like a poster from a century ago, and like today’s profile picture." } },
      { id: "hu-herbst", img: "assets/img/hu-herbst.jpg", title: { zh: "秋日傍晚", en: "Herbstabend" }, year: "2025", medium: { zh: "亚麻油毡上的油画与聚酯薄膜拼贴", en: "Oil and Mylar collage on linoleum" }, museum: { zh: "Haus am Lützowplatz · 柏林（HERBST，2025–26）", en: "Haus am Lützowplatz · Berlin (HERBST, 2025–26)" },
        note: { zh: "从高处俯看一座庭院：斜窗、垃圾桶、黄色货车、几组低声说话的人。巨大的尺幅让日常变得像舞台布景。", en: "A courtyard seen from above: slanting windows, bins, a yellow van, groups of people murmuring. Its huge scale turns the everyday into stage scenery." } },
      { id: "hu-wal", img: "assets/img/hu-wal.jpg", title: { zh: "白鲸", en: "Der weiße Wal" }, year: "2024", medium: { zh: "亚麻油毡上的油画与聚酯薄膜拼贴", en: "Oil and Mylar collage on linoleum" }, museum: { zh: "蓝骑士艺术 · 上海（2024）", en: "Bluerider ART · Shanghai (2024)" },
        note: { zh: "绿松石色海面上，一条白鲸托起小船；水下，一个穿芥末黄裤子的人死死抓住船沿。梅尔维尔的巨大沉默，被他画成一场温柔的搏斗。", en: "On a turquoise sea a white whale lifts a small boat; underwater a figure in mustard trousers clings to its edge. Melville’s vast silence becomes a tender struggle." } },
      { id: "hu-eltern", img: "assets/img/hu-eltern.jpg", title: { zh: "我的父母（当他们像我如今这般年纪）", en: "Meine Eltern (als sie so alt waren wie ich jetzt)" }, year: "2018", medium: { zh: "亚麻油毡上的油画", en: "Oil on linoleum" }, museum: { zh: "私人收藏", en: "Private collection" },
        note: { zh: "母亲涂着蓝嘴唇，父亲穿着巴伐利亚皮裤，两人坐在黄色沙发上。白色的刮痕横贯画面，像时间从照片上擦过。", en: "Mother with blue lips, father in Bavarian leather breeches, both on a yellow sofa. White scrapes run across the picture like time dragged over a photograph." } },
      { id: "hu-ogygia", img: "assets/img/hu-ogygia.jpg", title: { zh: "逃离奥吉吉亚", en: "Die Flucht von Ogygia" }, year: "2014", medium: { zh: "亚麻油毡上的油画、丙烯与聚酯薄膜拼贴", en: "Oil, acrylic and Mylar collage on linoleum" }, museum: { zh: "私人收藏", en: "Private collection" },
        note: { zh: "奥吉吉亚是荷马笔下卡吕普索困住奥德修斯的岛。金黄的田地、幽灵般的白船、右侧伸来的巨大手臂——归途从来不是一条直线。", en: "Ogygia is the island where Calypso kept Odysseus. A yellow field, a ghostly white boat, a giant arm reaching in from the right — the way home is never a straight line." } },
      { id: "hu-fabel", img: "assets/img/hu-fabel.jpg", title: { zh: "寓言", en: "Fabel" }, year: "2014", medium: { zh: "布面油画与丙烯 · 四联", en: "Oil and acrylic on canvas, four panels" }, museum: { zh: "乔治·科尔贝博物馆 · 柏林（2014）", en: "Georg Kolbe Museum · Berlin (2014)" },
        note: { zh: "八米宽的环形剧场：马、粉象、条纹球、白色拱廊、从天上缓缓降下的人。他把寓言画成一座谁都可以走进去的游乐园。", en: "An eight-metre ring of theatre: a horse, pink elephants, a striped ball, white arcades, a figure descending from the sky. He paints a fable as an amusement park anyone can walk into." } },
      { id: "hu-entertainer", img: "assets/img/hu-entertainer.jpg", title: { zh: "表演者", en: "Der Entertainer" }, year: "2017", medium: { zh: "亚麻油毡上的油画", en: "Oil on linoleum" }, museum: { zh: "私人收藏", en: "Private collection" },
        note: { zh: "一个穿浅薄荷色西装的男人瘫在芥末黄扶手椅上，头顶升起一根白色的烟。表演结束之后的那几秒，才是最真实的表演。", en: "A man in a pale mint suit slumps in a mustard armchair, a white column of smoke rising above his head. The few seconds after the show are the truest performance." } },
      { id: "hu-fake", img: "assets/img/hu-fake.jpg", title: { zh: "塑料假树", en: "Fake Plastic Trees" }, year: "2021", medium: { zh: "亚麻油毡上的油画", en: "Oil on linoleum" }, museum: { zh: "私人收藏（In the Street）", en: "Private collection (In the Street)" },
        note: { zh: "青绿色瓷砖浴室：浴缸里躺着一个女人，前景一个男人蹲着，眼前蒙着一团白光。漂浮的灯泡像宗教画里的光晕——一个明亮却失神的现代场景。", en: "A teal-tiled bathroom: a woman lies in the tub while a man crouches in the foreground, a white glare blotting his eyes. Floating bulbs stand in for haloes — a bright, distracted modern scene." } },
      { id: "hu-nacht", img: "assets/img/hu-nacht.jpg", title: { zh: "夜里", en: "In der Nacht" }, year: "2013", medium: { zh: "布面油画", en: "Oil on canvas" },
        note: { zh: "四米多长的夜：几个人影从暗处走过，灯光像被谁拉成一条细线。", en: "A four-metre night: figures pass out of the dark, lamplight pulled into a thin thread." } },
      { id: "hu-elefant", img: "assets/img/hu-elefant.jpg", title: { zh: "大象", en: "Der Elefant" }, year: "2013", medium: { zh: "布面油画", en: "Oil on canvas" },
        note: { zh: "一头粉色的大象站在房间中央，旁边的人却照常做着自己的事——被忽视的庞然大物。", en: "A pink elephant stands in the middle of the room while people go about their business — the giant nobody mentions." } },
      { id: "hu-reinigung", img: "assets/img/hu-reinigung.jpg", title: { zh: "清洗", en: "Die Reinigung" }, year: "2013", medium: { zh: "布面油画与丙烯", en: "Oil and acrylic on canvas" },
        note: { zh: "擦洗、拖地、弯腰的身体像在做一个古老的仪式——清洁也带着某种暴力与庄严。", en: "Scrubbing, mopping, a bent body caught in an old ritual — cleaning carrying something violent and solemn." } },
      { id: "hu-raucherzimmer", img: "assets/img/hu-raucherzimmer.jpg", title: { zh: "吸烟室", en: "Raucherzimmer" }, year: "2013", medium: { zh: "布面油画与丙烯", en: "Oil and acrylic on canvas" },
        note: { zh: "昏暗的房间里烟雾缭绕，人物的面孔从烟里浮出来又沉下去。", en: "Smoke drifts through a dim room as faces surface from it and sink back." } },
      { id: "hu-passage", img: "assets/img/hu-passage.jpg", title: { zh: "通道", en: "Die Passage" }, year: "2013", medium: { zh: "布面油画与丙烯", en: "Oil and acrylic on canvas" },
        note: { zh: "一条狭窄的过道，两侧的墙面把视线挤向深处——像梦境里永远走不到头的路。", en: "A narrow passage whose walls squeeze the gaze toward the back — a road in a dream that never arrives." } },
      { id: "hu-leaves", img: "assets/img/hu-leaves.jpg", title: { zh: "所有的叶子", en: "All the Leaves" }, year: "2013", medium: { zh: "布面油画", en: "Oil on canvas" },
        note: { zh: "叶子密密地铺满画面，人物的脸藏在绿色里，像自然正缓慢收回自己的身体。", en: "Leaves fill the canvas edge to edge, a face hidden in green as nature slowly takes its body back." } },
      { id: "hu-koller", img: "assets/img/hu-koller.jpg", title: { zh: "暴怒", en: "Koller" }, year: "2013", medium: { zh: "布面油画与丙烯", en: "Oil and acrylic on canvas" },
        note: { zh: "“Koller”既指愤怒，也像一声喉咙里的叫喊——画面里的人正被自己的情绪掀翻。", en: "Koller means rage, and sounds like a shout in the throat — the figure is being overturned by his own feeling." } },
      { id: "hu-nightclubbing", img: "assets/img/hu-nightclubbing.jpg", title: { zh: "夜店", en: "Nightclubbing" }, year: "2023", medium: { zh: "亚麻油毡上的油画", en: "Oil on linoleum" },
        note: { zh: "舞池里的身体挤在一起，颜色像霓虹一样互相涂抹——夜色里的狂欢也带着孤独。", en: "Bodies crowd the dance floor, colours smeared like neon — the night’s revelry carrying loneliness inside it." } },
      { id: "hu-sommertand", img: "assets/img/hu-sommertand.jpg", title: { zh: "夏日之舞", en: "Sommertand" }, year: "2023", medium: { zh: "亚麻油毡上的油画与聚酯薄膜拼贴", en: "Oil and collage (Mylar) on linoleum" },
        note: { zh: "夏天、舞蹈与闪烁的拼贴碎片：光在人物身上跳动，像回忆里不肯停下的节奏。", en: "Summer, dancing and glinting collage: light jumps on the figures like a rhythm memory will not stop." } },
      { id: "hu-lateshow", img: "assets/img/hu-lateshow.jpg", title: { zh: "深夜秀", en: "The Late Show" }, year: "2023", medium: { zh: "亚麻油毡上的油画", en: "Oil on linoleum" },
        note: { zh: "深夜的客厅还亮着，屏幕的光照着一张疲惫的脸——只能在这个时刻看的东西。", en: "A living room still lit late at night, screen-light on a tired face — the kind of thing only watched at that hour." } },
      { id: "hu-punk", img: "assets/img/hu-punk.jpg", title: { zh: "朋克", en: "Punk" }, year: "2021", medium: { zh: "亚麻油毡上的油画与聚酯薄膜拼贴", en: "Oil and collage (Mylar) on linoleum" },
        note: { zh: "尖锐的发型、涂鸦式的颜色、从油毡上刻回来的线条——一种永远在反抗的姿态。", en: "Sharp hair, graffiti colours, lines carved back out of the linoleum — a posture that never stops resisting." } },
    ],
    museums: [
      { name: { zh: "卢措广场之家（HaL）", en: "Haus am Lützowplatz (HaL)" }, city: { zh: "柏林", en: "Berlin" }, text: { zh: "《HERBST》个展举办地（2025 年 9 月 – 2026 年 1 月），把秋日庭院与家庭记忆铺满展厅。", en: "Home of HERBST (Sep 2025 – Jan 2026), filling the rooms with autumn courtyards and family memory." }, link: "https://www.hal-berlin.de/" },
      { name: { zh: "埃尔福特美术馆", en: "Kunsthalle Erfurt" }, city: { zh: "埃尔福特", en: "Erfurt" }, text: { zh: "2018 年大型个展《天空的撤离》（Die Evakuierung des Himmels）。", en: "Venue of the 2018 solo show Die Evakuierung des Himmels." }, link: "https://www.kunsthalle-erfurt.de/" },
      { name: { zh: "布赫海姆博物馆", en: "Buchheim Museum" }, city: { zh: "贝尔恩里德", en: "Bernried" }, text: { zh: "《椅子之间》（Zwischen den Stühlen）个展（2025 年 11 月 – 2026 年 3 月）。", en: "Venue of Zwischen den Stühlen (Nov 2025 – Mar 2026)." }, link: "https://www.buchheimmuseum.de/" },
      { name: { zh: "斯图加特美术馆", en: "Kunstmuseum Stuttgart" }, city: { zh: "斯图加特", en: "Stuttgart" }, text: { zh: "收藏其作品；《Hundert》系列曾于托马斯·富克斯画廊在斯图加特首展。", en: "Holds his work; Hundert was first shown in Stuttgart at Galerie Thomas Fuchs." }, link: "https://www.kunstmuseum-stuttgart.de/" },
      { name: { zh: "乔治·科尔贝博物馆", en: "Georg Kolbe Museum" }, city: { zh: "柏林", en: "Berlin" }, text: { zh: "2014 年八米长《寓言》的展出地。", en: "Where the eight-metre Fabel was shown in 2014." }, link: "https://www.georg-kolbe-museum.de/" },
      { name: { zh: "德国联邦当代艺术收藏", en: "Sammlung zeitgenössischer Kunst der Bundesrepublik Deutschland" }, city: { zh: "波恩", en: "Bonn" }, text: { zh: "其作品被联邦收藏，并见于联邦银行、联邦议院等公共收藏；另有斯图加特美术馆、维琴察科波拉基金会、马德里 Colección Solo 等。", en: "In the federal collection and public holdings incl. the Bundesbank and Bundestag; also Kunstmuseum Stuttgart, Fondazione Coppola Vicenza and Colección Solo, Madrid." }, link: "https://www.bundeskunsthalle.de/" }
    ],
    books: [
      { cover: "assets/img/books/kaufmann-1.jpg", title: { zh: "一百", en: "Hundert" }, author: { zh: "Anna von Mandelsloh、Stefano Vastano、Marc Wellmann（编：Marc Wellmann）", en: "Anna von Mandelsloh, Stefano Vastano, Marc Wellmann (ed. Marc Wellmann)" }, year: "2025", publisher: "HIRMER Verlag", note: { zh: "《百年》系列画册：224 页、约 100 幅插图，收录 2021–2023 年的三十余幅大画。以“一百”为题回望魏玛与奥托·迪克斯，ISBN 978-3-7774-4749-0。", en: "The Hundert monograph: 224 pages, c. 100 illustrations, covering the thirty-plus large paintings of 2021–23. Titled after the century since Weimar, with Otto Dix as its sharp companion. ISBN 978-3-7774-4749-0." } },
      { cover: "assets/img/books/kaufmann-2.jpg", title: { zh: "最后一幕", en: "Der letzte Akt" }, author: { zh: "展览图录", en: "Exhibition catalogue" }, year: "2025", publisher: "Museum im Kleihues-Bau, Kornwestheim", note: { zh: "2025 年科恩韦斯特海姆个展图录：在展览空间里重新编排人物、动物与舞台。", en: "Catalogue for the 2025 Kornwestheim solo show — figures, animals and stages rearranged for the museum." } },
      { cover: "assets/img/books/kaufmann-3.jpg", title: { zh: "荒原", en: "Wasteland" }, author: { zh: "展览图录", en: "Exhibition catalogue" }, year: "2024", publisher: "Museum Bensheim", note: { zh: "2024 年贝恩斯海姆个展图录：废墟、荒地与仍然生长的人。", en: "Catalogue for the 2024 Museum Bensheim show: ruins, waste ground and people still growing." } },
      { cover: "assets/img/books/kaufmann-4.jpg", title: { zh: "椅子之间的生活", en: "Leben zwischen den Stühlen" }, author: "Ruprecht von Kaufmann", note: { zh: "围绕《椅子之间》与家庭系列的作品集，收入 2010 年代画作与创作手记。", en: "A monograph around Zwischen den Stühlen and the family cycles, with 2010s paintings and working notes." } },
      { cover: "assets/img/books/kaufmann-5.jpg", title: { zh: "内外之间", en: "Inside the Outside" }, author: "Ruprecht von Kaufmann", note: { zh: "“两个人之间的相遇”计划：肖像、难民与陌生人的面孔，文字与画并置。", en: "The Encounter Between Two People project: portraits of refugees and strangers, images set beside text." } },
      { cover: "assets/img/books/kaufmann-6.jpg", title: { zh: "图画书", en: "Bilderbuch" }, author: "Ruprecht von Kaufmann", note: { zh: "跨越十年的 260 余幅小尺幅画作，像一本真正能翻的睡前故事书。", en: "More than 260 small-format paintings from a decade, laid out like a real bedside storybook." } }
    ],
    note: {
      zh: "考夫曼让我重新相信“画”这件事：不用照片、不用模特，只凭想象，甚至把颜料从油毡上刻掉。那些歪斜的人影、夜路上的狗、一百年前的魏玛，都在说同一件事——绘画不是复制世界，而是追问它还能是什么。",
      en: "Kaufmann made me believe in painting again: no photographs, no models, only imagination — and even carving the paint back out of the linoleum. The leaning figures, the dog on the night road, Weimar a century ago all say one thing: painting is not copying the world, but asking what else it might be."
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
  },
  {
    id: "casa-buonarroti",
    name: { zh: "米开朗琪罗故居博物馆", en: "Casa Buonarroti" },
    city: { zh: "佛罗伦萨", en: "Florence" },
    cityKey: "florence",
    address: { zh: "Via Ghibellina 70，50122 佛罗伦萨", en: "Via Ghibellina 70, 50122 Florence, Italy" },
    lat: 43.7698, lng: 11.2586,
    link: "https://www.casabuonarroti.it/"
  },
  {
    id: "palazzo-vecchio",
    name: { zh: "旧宫", en: "Palazzo Vecchio" },
    city: { zh: "佛罗伦萨", en: "Florence" },
    cityKey: "florence",
    address: { zh: "Piazza della Signoria，50122 佛罗伦萨", en: "Piazza della Signoria, 50122 Florence, Italy" },
    lat: 43.7696, lng: 11.2558,
    link: "https://musefirenze.it/musei/palazzo-vecchio/"
  },
  {
    id: "piazza-barberini",
    name: { zh: "巴贝里尼广场 · 特里同喷泉", en: "Piazza Barberini · Fontana del Tritone" },
    city: { zh: "罗马", en: "Rome" },
    cityKey: "rome",
    address: { zh: "Piazza Barberini，00187 罗马", en: "Piazza Barberini, 00187 Rome, Italy" },
    lat: 41.9036, lng: 12.4886
  },
  {
    id: "piazza-della-minerva",
    name: { zh: "密涅瓦广场 · 象与方尖碑", en: "Piazza della Minerva · Elephant and Obelisk" },
    city: { zh: "罗马", en: "Rome" },
    cityKey: "rome",
    address: { zh: "Piazza della Minerva，00186 罗马", en: "Piazza della Minerva, 00186 Rome, Italy" },
    lat: 41.898, lng: 12.4775
  },
  {
    id: "santa-maria-del-popolo",
    name: { zh: "人民圣母教堂 · 基吉礼拜堂", en: "Santa Maria del Popolo · Chigi Chapel" },
    city: { zh: "罗马", en: "Rome" },
    cityKey: "rome",
    address: { zh: "Piazza del Popolo 12，00187 罗马", en: "Piazza del Popolo 12, 00187 Rome, Italy" },
    lat: 41.911, lng: 12.4763,
    link: "https://www.santamariadelpopolo.it/"
  },
  {
    id: "capitoline-museums",
    name: { zh: "卡比托利欧博物馆", en: "Musei Capitolini" },
    city: { zh: "罗马", en: "Rome" },
    cityKey: "rome",
    address: { zh: "Piazza del Campidoglio 1，00186 罗马", en: "Piazza del Campidoglio 1, 00186 Rome, Italy" },
    lat: 41.8931, lng: 12.4827,
    link: "https://www.museicapitolini.org/"
  },
  {
    id: "st-peters-square",
    name: { zh: "圣彼得广场", en: "St Peter’s Square" },
    city: { zh: "梵蒂冈城", en: "Vatican City" },
    cityKey: "vatican-city",
    address: { zh: "Piazza San Pietro，00120 梵蒂冈城", en: "Piazza San Pietro, 00120 Vatican City" },
    lat: 41.9022, lng: 12.4568
  },
  {
    id: "onze-lieve-vrouwekerk",
    name: { zh: "布鲁日圣母教堂", en: "Church of Our Lady, Bruges" },
    city: { zh: "布鲁日", en: "Bruges" },
    cityKey: "bruges",
    address: { zh: "Mariastraat 13，8000 布鲁日", en: "Mariastraat 13, 8000 Bruges, Belgium" },
    lat: 51.204, lng: 3.2244,
    link: "https://www.museabrugge.be/"
  },
  {
    id: "national-maritime-museum",
    name: { zh: "国家海事博物馆", en: "National Maritime Museum" },
    city: { zh: "伦敦", en: "London" },
    cityKey: "london",
    address: { zh: "Romney Road, Greenwich，伦敦 SE10 9NF", en: "Romney Road, Greenwich, London SE10 9NF, UK" },
    lat: 51.4811, lng: -0.0055,
    link: "https://www.rmg.co.uk/national-maritime-museum"
  },
  {
    id: "getty-center",
    name: { zh: "盖蒂博物馆", en: "J. Paul Getty Museum" },
    city: { zh: "洛杉矶", en: "Los Angeles" },
    cityKey: "los-angeles",
    address: { zh: "1200 Getty Center Drive，洛杉矶 CA 90049", en: "1200 Getty Center Drive, Los Angeles, CA 90049, USA" },
    lat: 34.078, lng: -118.474,
    link: "https://www.getty.edu/museum/"
  },
  {
    id: "met-museum",
    name: { zh: "大都会艺术博物馆", en: "The Metropolitan Museum of Art" },
    city: { zh: "纽约", en: "New York" },
    cityKey: "new-york",
    address: { zh: "1000 Fifth Avenue，纽约 NY 10028", en: "1000 Fifth Avenue, New York, NY 10028, USA" },
    lat: 40.7794, lng: -73.9632,
    link: "https://www.metmuseum.org/"
  },
  {
    id: "nelson-atkins",
    name: { zh: "纳尔逊-阿特金斯艺术博物馆", en: "The Nelson-Atkins Museum of Art" },
    city: { zh: "堪萨斯城", en: "Kansas City" },
    cityKey: "kansas-city",
    address: { zh: "4525 Oak Street，堪萨斯城 MO 64111", en: "4525 Oak Street, Kansas City, MO 64111, USA" },
    lat: 39.045, lng: -94.581,
    link: "https://www.nelson-atkins.org/"
  },
  {
    id: "national-museum-cardiff",
    name: { zh: "威尔士国家博物馆", en: "National Museum Cardiff" },
    city: { zh: "卡迪夫", en: "Cardiff" },
    cityKey: "cardiff",
    address: { zh: "Cathays Park，卡迪夫 CF10 3NP", en: "Cathays Park, Cardiff CF10 3NP, UK" },
    lat: 51.486, lng: -3.177,
    link: "https://museum.wales/cardiff/"
  },
  {
    id: "walker-art-gallery",
    name: { zh: "沃克美术馆", en: "Walker Art Gallery" },
    city: { zh: "利物浦", en: "Liverpool" },
    cityKey: "liverpool",
    address: { zh: "William Brown Street，利物浦 L3 8EL", en: "William Brown Street, Liverpool L3 8EL, UK" },
    lat: 53.4101, lng: -2.9803,
    link: "https://www.liverpoolmuseums.org.uk/walker-art-gallery"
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
  "mi-libyan": ["vatican-museums"],
  "mi-brutus": ["bargello"],
  "mi-centaurs": ["casa-buonarroti"],
  "mi-stairs": ["casa-buonarroti"],
  "mi-pitti": ["bargello"],
  "mi-awakening": ["accademia"],
  "mi-atlas": ["accademia"],
  "mi-victory": ["palazzo-vecchio"],
  "mi-bruges": ["onze-lieve-vrouwekerk"],
  "mi-youngslave": ["accademia"],
  "mi-dyingslave": ["louvre"],
  "mi-rebellious": ["louvre"],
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
  "be-truth": ["borghese"],
  "be-costanza": ["bargello"],
  "be-triton": ["piazza-barberini"],
  "be-moro": ["piazza-navona"],
  "be-elephant": ["piazza-della-minerva"],
  "be-habakkuk": ["santa-maria-del-popolo"],
  "be-cathedra": ["st-peters"],
  "be-square": ["st-peters-square"],
  "be-alexander": ["st-peters"],
  "be-longinus": ["st-peters"],
  "be-medusa": ["capitoline-museums"],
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
  "tu-calais": ["national-gallery"],
  "tu-shipwreck": ["tate-britain"],
  "tu-dido": ["national-gallery"],
  "tu-baiae": ["tate-britain"],
  "tu-hero": ["national-gallery"],
  "tu-modernrome": ["getty-center"],
  "tu-venice": ["met-museum"],
  "tu-peace": ["tate-britain"],
  "tu-goldenbough": ["tate-britain"],
  "tu-trafalgar": ["national-maritime-museum"],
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
  "mo-women": ["orsay"],
  "mo-sainte-adresse": ["met-museum"],
  "mo-grenouillere": ["met-museum"],
  "mo-boulevard": ["nelson-atkins"],
  "mo-pourville": ["artic"],
  "mo-poplars": ["met-museum"],
  "mo-charing": [],
  "mo-waterloo": [],
  "mo-sangiorgio": ["national-museum-cardiff"],
  "mo-regatta": ["orsay"],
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
  "ga-goose": [],
  "ga-night": [],
  /* Hockney */
  "ho-splash": ["tate-britain"],
  "ho-clarks": ["tate-britain"],
  "ho-portrait": [],
  "ho-drive": ["lacma"],
  "ho-canyon": ["nga-australia"],
  "ho-garrowby": ["mfa-boston"],
  "ho-trees": ["tate-britain"],
  "ho-spring": [],
  "ho-boys": [],
  "ho-pool": ["walker-art-gallery"],
  "ho-nickwilder": [],
  "ho-lawn": [],
  "ho-collectors": ["artic"],
  "ho-ring": [],
  "ho-fuji": [],
  "ho-parents": ["tate-britain"],
  "ho-nichols": [],
  "ho-acatlan": [],
  "ho-woldgate": [],
  "ho-earlyspring": [],
  /* Kaufmann */
  "hu-flamingo": [],
  "hu-manifest": [],
  "hu-herbst": [],
  "hu-wal": [],
  "hu-eltern": [],
  "hu-ogygia": [],
  "hu-fabel": [],
  "hu-entertainer": [],
  "hu-fake": [],
  "hu-nacht": [],
  "hu-elefant": [],
  "hu-reinigung": [],
  "hu-raucherzimmer": [],
  "hu-passage": [],
  "hu-leaves": [],
  "hu-koller": [],
  "hu-nightclubbing": [],
  "hu-sommertand": [],
  "hu-lateshow": [],
  "hu-punk": []

};

if (typeof module !== "undefined" && module.exports) {
  module.exports = { UI, ARTISTS, PLACES, WORK_PLACES };
}
