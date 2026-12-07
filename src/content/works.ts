// 作品資料。文字取自舊網站（src/data/projects.ts，git 歷史可查），不寫使用的工具。
// 「成果」只放有來源的真實資訊；還沒拿到就留空陣列，頁面會顯示「待補」；確定不寫成果就填 null（只留連結）。不要自己補數字。
// 圖片由 scripts/images.mjs 從 assets/work/<slug>.* 產生到 public/work/<slug>/。

export type Work = {
  slug: string;
  tag: string;
  title: string;
  /** 卡片與內頁標題下的一句話 */
  one: string;
  /** 內頁標題下的主要按鈕，例如 App Store 下載 */
  cta?: { label: string; url: string };
  problem: string;
  how: string[];
  /** null：這件不寫成果，區塊只放連結 */
  results: string[] | null;
  testimonials?: string[];
  links: { label: string; url: string }[];
  images: {
    /** 4:3 卡片圖 */
    card?: string;
    /** 16:9 內頁主圖 */
    hero?: string;
    /** 4:3 細節圖，最多兩張 */
    details: string[];
    detailAlts?: string[];
    alt: string;
  };
};

export const WORKS: Work[] = [
  {
    slug: "dance-note",
    tag: "iOS App",
    title: "練舞筆記 Dance Notes",
    one: "幫舞者整理上課影片：在重點那一秒加標記，慢速、鏡像、反覆練到會。",
    cta: { label: "到 App Store 下載", url: "https://apps.apple.com/tw/app/%E7%B7%B4%E8%88%9E%E7%AD%86%E8%A8%98/id6822622146" },
    problem: "上課錄了一堆影片，事後找不到老師講的重點。",
    how: ["在影片上標記重點，點一下就跳過去", "慢速、鏡像、重複播，卡住的地方練到會", "iPhone App 和電腦版網頁，同一個帳號"],
    results: ["已上架 App Store，搜尋「練舞筆記」就找得到", "有固定的使用者在用，持續回饋、持續改版"],
    testimonials: ["不得不說你們的 UX 做得真的很讚，完全是我理想中的練舞筆記軟體。"],
    links: [
      { label: "官網", url: "https://dance-notes.com/" },
      { label: "IG 介紹影片 1", url: "https://www.instagram.com/p/De-5t2AvK2X/" },
      { label: "IG 介紹影片 2", url: "https://www.instagram.com/p/DfFMu85v0bu/" },
    ],
    images: {
      card: "/work/dance-note/card.webp",
      hero: "/work/dance-note/hero.webp",
      details: ["/work/dance-note/detail-1.webp", "/work/dance-note/detail-2.webp"],
      detailAlts: ["練舞筆記電腦版：播放器與標記列表", "練舞筆記的提問功能：卡住的地方記下來問老師"],
      alt: "練舞筆記 iPhone App 的影片庫、標記與練習畫面",
    },
  },
  {
    slug: "ding-vegas",
    tag: "遊戲製作",
    title: "線上德州",
    one: "跟朋友線上開桌玩德州撲克、數字磚牌、大老二，人不夠就加電腦。",
    problem: "想跟朋友隨時開一桌打牌，現成的 App 廣告多、規則又不能照我們習慣的玩法調。",
    how: [
      "開桌時自己訂盲注、起始籌碼、補碼規則、每節時間，邀請連結丟到 LINE 群組",
      "人不夠就加電腦玩家，兩個人也能開",
      "同桌即時對戰，可以聊天、丟表情、開麥克風講話",
      "電腦和手機各有專屬版面，iPhone App 用 TestFlight 發給朋友",
    ],
    results: null,
    links: [{ label: "網站", url: "https://ding-vegas.vercel.app/" }],
    images: {
      card: "/work/ding-vegas/card.webp",
      hero: "/work/ding-vegas/hero.webp",
      details: ["/work/ding-vegas/detail-1.webp", "/work/ding-vegas/detail-2.webp"],
      detailAlts: ["手機版牌桌：輪到你時，下方直接出現棄牌、跟注、All-in", "首頁：選德州撲克、數字磚牌或大老二，一鍵開桌或輸入房號加入"],
      alt: "線上德州撲克牌桌，電腦版與手機版",
    },
  },
  {
    slug: "eagletrade",
    tag: "後台系統",
    title: "地圖找客戶的開發工具",
    one: "幫企業找陌生開發對象：地圖搜公司、找聯絡人、管理名單、自動排程。",
    problem: "做陌生開發時，找目標公司和窗口很花時間，資料也很分散。",
    how: [
      "輸入公司網址，找出聯絡人、職稱和信箱，附 AI 公司摘要",
      "在地圖上用關鍵字，找出特定地區的公司",
      "客戶管理、Excel 批量搜尋、信箱驗證，一個後台搞定",
    ],
    results: ["462 家企業客戶使用中", "從零打造，合作兩三年"],
    links: [{ label: "馬太網路", url: "https://matthewpi.com/" }],
    images: {
      card: "/work/eagletrade/card.webp",
      hero: "/work/eagletrade/hero.webp",
      details: ["/work/eagletrade/detail-1.webp", "/work/eagletrade/detail-2.webp"],
      detailAlts: ["搜尋聯絡人：輸入公司網址開始", "客戶管理的聯絡人清單（姓名與信箱已模糊處理）"],
      alt: "搜尋公司聯絡人的結果畫面，附 AI 公司摘要",
    },
  },
  {
    slug: "jinnhorng",
    tag: "網站設計",
    title: "製糖工廠的形象網站",
    one: "幫一間傳產製糖公司，做一個業務拿得出手的形象網站。",
    problem: "業務拜訪客戶時需要專業的形象網站介紹產品、製程和證照；舊網站是外包做的，很陽春。",
    how: [
      "頁面：關於我們、產品系列、物流服務、品質守護、常見問題、聯絡我們",
      "每項產品都有自己的介紹頁：規格表、包裝選擇、適用產業",
      "每頁都有按鈕直接連到官方 LINE 詢問",
      "電腦、平板、手機都有專屬版面，純靜態網站、載入快",
    ],
    results: null,
    links: [{ label: "看實際網站", url: "https://www.jinnhorng.com/" }],
    images: {
      card: "/work/jinnhorng/card.webp",
      hero: "/work/jinnhorng/hero.webp",
      details: ["/work/jinnhorng/detail-1.webp", "/work/jinnhorng/detail-2.webp"],
      detailAlts: ["果糖的產品頁：包裝選擇、製程與物流入口", "手機版的首頁與關於我們"],
      alt: "製糖工廠形象網站的首頁：專業製糖，用心為您",
    },
  },
  {
    slug: "photo-studio",
    tag: "網站與後台系統",
    title: "照相館的數位化",
    one: "幫一間實體照相館做線上沖印下單、訂單查詢、店家後台，並接上 LINE 官方帳號。",
    problem: "以前客人用訊息傳照片、討論尺寸和加工方式，店家要花很多時間來回溝通、整理檔案。",
    how: [
      "線上沖印下單：上傳照片，選尺寸、護貝、證件照、客製商品，價格即時算好",
      "付款：LINE MONEY、銀行轉帳或取件時付現，店家在後台核對",
      "訂單查詢：用訂單編號加手機，或 LINE 登入查處理進度、確認能否取件",
      "店家後台：新訂單、製作中、可取件一目了然，照片打包成 ZIP 下載",
      "照片保存期限到了自動提醒、刪除，不佔空間",
      "LINE Rich Menu：下單、查詢與店家需要的功能",
    ],
    results: [
      "2026 年 10 月中上線，兩個月內收到 86 筆線上訂單",
      "76 位客人用 LINE 登入成為會員",
    ],
    links: [],
    images: {
      card: "/work/photo-studio/card.webp",
      hero: "/work/photo-studio/hero.webp",
      details: ["/work/photo-studio/detail-1.webp", "/work/photo-studio/detail-2.webp"],
      detailAlts: ["店家後台總覽：付款待確認、新訂單、可取件與即將刪除的照片", "店家後台的訂單列表，依狀態分頁"],
      alt: "照相館線上沖印下單頁：選尺寸、看訂單金額",
    },
  },
  {
    slug: "googoocard",
    tag: "後台系統",
    title: "上課點名簽到",
    one: "把紙本課卡換成網頁 + LINE，台南和高雄兩間教室在用。",
    problem: "原本用紙本課卡，小幫手每堂課要花 10–15 分鐘翻卡、手寫日期和課程，還要追學生補買課卡。",
    how: [
      "手機點名，勾完就知道每個人剩幾堂、要不要補錢",
      "沒卡也能先記，之後再補",
      "學生用 LINE 掃門口的 QR code，自己簽到",
      "學生在 LINE 查自己的課卡和上課紀錄",
    ],
    results: [
      "Baila'more（台南）與 Hustle Hustle KHS（高雄）使用中",
      "每間教室 50–60 位學生在用，每月點名十幾堂課",
      "小幫手不用再管紙本課卡",
    ],
    links: [{ label: "網站", url: "https://googoocard.vercel.app/" }],
    images: {
      card: "/work/googoocard/card.webp",
      hero: "/work/googoocard/hero.webp",
      details: ["/work/googoocard/detail-1.webp", "/work/googoocard/detail-2.webp"],
      detailAlts: ["學生列表：剩幾堂、最近上課、近 8 週出席一眼看完", "課程的每一堂：來了誰、扣哪張卡、這堂收入"],
      alt: "手機上的點名畫面、學生的課卡，和學生自己看到的出席紀錄（姓名為示意）",
    },
  },
  {
    slug: "sd-event",
    tag: "後台系統",
    title: "SD Event",
    one: "取代 Google 表單 + 匯款末五碼，報名、收款、驗票一次搞定。",
    problem: "舞蹈活動常用 Google 表單報名，要填匯款末五碼、先匯款再報名，查帳和驗票都很麻煩。為了台南軍艦趴（會破百人），老師請我做的。",
    how: [
      "手機報名頁：活動時間、地點、報名須知，支援中英文切換",
      "報名時選 Leader、Follower 或還不確定",
      "一次幫多人報名",
      "主辦方後台：早鳥／晚鳥／現場價、折扣碼、收款確認、付款證明、掃 QR code 報到、匯出名單",
      "統計：報名人數、入場率、收款進度、各票種收入",
    ],
    results: [
      "台南軍艦趴 174 人報名（Leader 67、Follower 98、還不確定 9），151 人入場，入場率 87%",
      "單場收款 NT$80,900，收款進度 100%",
      "之後台南多場舞會、台中老師週年慶、教室二週年、王菱節、外師工作坊都在用",
    ],
    links: [{ label: "網站", url: "https://sd-event.vercel.app" }],
    images: {
      card: "/work/sd-event/card.webp",
      hero: "/work/sd-event/hero.webp",
      details: ["/work/sd-event/detail-1.webp", "/work/sd-event/detail-2.webp"],
      detailAlts: ["台南軍艦趴的統計：報名角色、入場率、收款進度、各票種收入", "手機報名頁：活動海報與資訊，選票種、填參加者和 Leader／Follower"],
      alt: "SD Event 主辦方後台的活動列表，旁邊是手機上的報名頁",
    },
  },
  {
    slug: "plush-shark",
    tag: "小專案",
    title: "毛絨鯊魚",
    one: "一隻會在網頁上游來游去的毛絨鯊魚，點哪裡就游過去。",
    cta: { label: "進去玩玩看", url: "/shark" },
    problem: "想試試看：不用任何 3D 模型和圖片，只靠程式，能不能在網頁上做出一隻看起來軟綿綿、有毛的鯊魚。",
    how: [
      "身體和鰭的形狀全部用程式算出來，沒有 3D 模型檔",
      "毛是一層一層疊上去的，擺尾時會跟著晃、慢半拍",
      "5 種鯊魚、9 種皮膚：素色、斑點、虎紋、乳牛、彩虹、星空",
      "點畫面任一處，牠會轉頭游過去；手機也能玩",
    ],
    results: null,
    links: [{ label: "打開鯊魚頁", url: "/shark" }],
    images: {
      card: "/work/plush-shark/card.webp",
      hero: "/work/plush-shark/hero.webp",
      details: ["/work/plush-shark/detail-1.webp", "/work/plush-shark/detail-2.webp"],
      detailAlts: ["虎紋皮膚的大白鯊", "星空皮膚的胖胖鯊"],
      alt: "粉紅色的毛絨鎚頭鯊在米色背景上游，旁邊是換鯊魚種類和皮膚的面板",
    },
  },
];

export function workIndex(slug: string): number {
  return WORKS.findIndex((w) => w.slug === slug);
}
