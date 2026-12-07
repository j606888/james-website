// 作品資料。文字取自舊網站（src/data/projects.ts，git 歷史可查），不寫使用的工具。
// 「成果」只放有來源的真實資訊；沒有就留空陣列，頁面會顯示「待補」。不要自己補數字。
// 圖片由 scripts/images.mjs 從 assets/work/<slug>.* 產生到 public/work/<slug>/。

export type Work = {
  slug: string;
  tag: string;
  title: string;
  /** 卡片與內頁標題下的一句話 */
  one: string;
  problem: string;
  how: string[];
  results: string[];
  testimonials?: string[];
  links: { label: string; url: string }[];
  images: {
    /** 4:3 卡片圖 */
    card?: string;
    /** 16:9 內頁主圖 */
    hero?: string;
    /** 4:3 細節圖，最多兩張 */
    details: string[];
    alt: string;
  };
};

export const WORKS: Work[] = [
  {
    slug: "dance-note",
    tag: "iOS App",
    title: "練舞筆記 Dance Notes",
    one: "幫舞者整理課後 recap 影片：標記重點、變速播放、一鍵分享。",
    problem: "學雙人舞時錄了一堆課後 recap 影片，每支 3–10 分鐘以上，事後找不到老師講的重點，影片又很佔手機容量。",
    how: [
      "在影片上標記時間點和筆記，點一下就跳到那個動作",
      "0.5 / 0.75 / 1.5 倍速播放：整理筆記時快轉，練動作時放慢",
      "公開影片會產生分享連結，朋友不用下載 App 就能線上看",
      "會員登入與雲端同步",
    ],
    results: ["上架兩週下載 30 多次", "IG 介紹貼文近 100 個讚", "使用者主動寫信稱讚，提出的建議隨即改進"],
    testimonials: [
      "不得不說你們的 UX 做得真的很讚，完全是我理想中的練舞筆記軟體。",
      "可以匯入影片省空間超需要，還能標影片秒數範圍不斷重播……簡直我夢寐以求。",
    ],
    links: [{ label: "官網", url: "http://dance-notes.com/" }],
    images: { details: [], alt: "練舞筆記 App 畫面" },
  },
  {
    slug: "eagletrade",
    tag: "後台系統",
    title: "EagleTrade",
    one: "幫企業找陌生開發對象：地圖搜公司、找聯絡人、管理名單、自動排程。",
    problem: "做陌生開發時，找目標公司和窗口很花時間，資料也很分散。",
    how: [
      "地圖搜尋：用關鍵字在地圖上找出特定地區的公司並存成清單",
      "公司搜尋：輸入網址找出聯絡人、職稱、信箱，附 AI 摘要",
      "客戶管理：資料夾、批量搜尋、驗證信箱、匯出 Excel",
      "自動排程：撈出特定地區、特定類別的公司並整理聯絡人",
    ],
    results: ["462 家企業客戶使用中", "從零打造，合作兩三年"],
    links: [{ label: "馬太網路", url: "https://matthewpi.com/" }],
    images: {
      card: "/work/eagletrade/card.webp",
      hero: "/work/eagletrade/hero.webp",
      details: [],
      alt: "EagleTrade 的地圖搜尋與公司清單畫面",
    },
  },
  {
    slug: "12-street",
    tag: "網站與後台系統",
    title: "十二街影像生活館",
    one: "實體照相館的線上沖印下單、訂單查詢、店家後台與 LINE 官方帳號整合。",
    problem: "以前客人用訊息傳照片、討論尺寸和加工方式，店家要花很多時間來回溝通、整理檔案。",
    how: [
      "線上沖印下單：上傳照片，選尺寸、護貝、客製商品",
      "訂單查詢：查處理進度、確認能否取件",
      "店家後台：即時看新訂單，打包成格式化檔案下載",
      "LINE Rich Menu：下單、查詢與店家需要的功能",
    ],
    results: [],
    links: [{ label: "網站", url: "https://12-street.com/" }],
    images: { details: [], alt: "十二街影像生活館線上下單畫面" },
  },
  {
    slug: "googoocard",
    tag: "後台系統",
    title: "GOOGOOCARD",
    one: "把紙本課卡換成網頁 + LINE，台南和高雄兩間教室在用。",
    problem: "原本用紙本課卡，小幫手每堂課要花 10–15 分鐘翻卡、手寫日期和課程，還要追學生補買課卡。",
    how: [
      "今日課程點名，點完即顯示剩餘堂數、是否需補錢",
      "沒卡也能先記、之後再補，不卡流程",
      "學生狀態篩選",
      "收入報表（依舞種、課程）",
      "學生在官方 LINE 綁定身份後查自己的課卡與上課紀錄",
      "開發中：學生掃 QR code 自助點名",
    ],
    results: [
      "Baila'more（台南）與 Hustle Hustle KHS（高雄）使用中",
      "每間教室 50–60 位學生在用，每月點名十幾堂課",
      "小幫手不用再管紙本課卡",
    ],
    links: [{ label: "網站", url: "https://googoocard.vercel.app/" }],
    images: { details: [], alt: "GOOGOOCARD 點名畫面" },
  },
  {
    slug: "jinnhorng",
    tag: "網站設計",
    title: "晉弘實業",
    one: "幫傳產公司做一個業務拿得出手的形象網站。",
    problem: "業務拜訪客戶時需要專業的形象網站介紹產品、製程和證照；舊網站是外包做的，很陽春。",
    how: [
      "頁面：關於我們、產品系列、物流與品質、常見問題、聯絡我們",
      "每頁都有按鈕直接連到官方 LINE 詢問",
      "純靜態網站",
    ],
    results: ["客戶驗收很滿意"],
    links: [{ label: "網站", url: "https://www.jinnhorng.com/" }],
    images: {
      card: "/work/jinnhorng/card.webp",
      hero: "/work/jinnhorng/hero.webp",
      details: [],
      alt: "晉弘實業形象網站的電腦版與手機版首頁",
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
      "台南軍艦趴 174 人報名（Leader 67、Follower 98、還不確定 9），150 人入場，入場率 86%",
      "單場收款 NT$80,900，收款進度 100%",
      "之後台南多場舞會、台中老師週年慶、教室二週年、王菱節、外師工作坊都在用",
    ],
    links: [{ label: "網站", url: "https://sd-event.vercel.app" }],
    images: { details: [], alt: "SD Event 報名與報到畫面" },
  },
  {
    slug: "dance-studio-websites",
    tag: "網站設計",
    title: "教室官網：Baila'more、Hustle Hustle KHS",
    one: "教室介紹、課表、價格、師資、活動報名入口，一站看完。",
    problem: "教室需要一個能介紹自己、放課表和報名資訊的正式網站。",
    how: [
      "教室介紹、每月課表和行事曆、課程價格、師資",
      "活動報名入口、週邊商品連結",
      "Baila'more 二週年回顧時間軸，可按年份看影片和故事",
    ],
    results: ["報名人數變多", "有學生在 AI 上問「台南要跳社交舞找誰」，AI 推薦了 Baila'more，他就來報名了"],
    links: [
      { label: "Baila'more", url: "https://www.bailamore-studio.com/" },
      { label: "Hustle Hustle KHS", url: "https://www.hustlehustlekhs.com/" },
    ],
    images: { details: [], alt: "舞蹈教室官網首頁" },
  },
];

export function workIndex(slug: string): number {
  return WORKS.findIndex((w) => w.slug === slug);
}
