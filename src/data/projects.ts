// 作品資料：逐字取自 docs/superpowers/specs/2026-11-04-cursor-implementation-spec.md 第 3 節。
// 數字只能來自規格，不要自行補充。

export type ProjectType = 'website' | 'app' | 'system' | 'side-project';

export interface Project {
  slug: string;
  title: string;           // 顯示名稱
  subtitle: string;        // 一句話定位
  client?: { name: string; url?: string; public: boolean };
  types: ProjectType[];    // 可多選，用於篩選
  year: string | null;     // 例如 '2026'；未知填 null，不要猜
  duration?: string;       // 例如 '約兩週'
  role: string;            // 我負責什麼
  summary: string;         // 列表卡片用
  problem: string;
  solution: string[];      // 功能 / 解法條列
  tech: string[];
  results: string[];       // 只放有來源的成果
  testimonials?: { quote: string; author: string }[];
  links: { label: string; url: string }[];
  images: { src: string; alt: string }[]; // 素材到位前可為空陣列，顯示占位圖
  notice?: string;         // 例如「正式營運中的店家，不是測試站」
  featured: boolean;
  section?: 'projects' | 'how-i-use-ai'; // Claude Office 放在 AI 區塊
  needsDemoData: boolean;  // 截圖含真實個資，需假資料重截
  order: number;
}

export const PROJECT_TYPES: ProjectType[] = ["website", "app", "system", "side-project"];

export const PROJECT_TYPE_LABELS: Record<ProjectType, string> = {
  website: "網站",
  app: "App",
  system: "系統",
  "side-project": "Side project",
};

export const projects: Project[] = [
  {
    slug: 'dance-notes',
    title: '練舞筆記 Dance Notes',
    subtitle: 'iOS App + 網站，兩週從零做到上架 App Store',
    types: ['app', 'side-project'],
    year: '2026',
    duration: '約兩週（2026 年 10 月初開工，10 月中上架）',
    role: '產品構思、架構、功能規劃、介面反覆調整（參考多款影音剪輯軟體）；Apple 上架審核、介紹影片和行銷。程式主要由 Claude Code 產生。',
    summary: '幫舞者整理課後 recap 影片：標記重點、變速播放、一鍵分享。',
    problem: '學雙人舞時錄了一堆課後 recap 影片，每支 3–10 分鐘以上，事後找不到老師講的重點，影片又很佔手機容量。',
    solution: [
      '在影片上標記時間點和筆記，點一下就跳到那個動作',
      '0.5 / 0.75 / 1.5 倍速播放：整理筆記時快轉，練動作時放慢',
      '公開影片會產生分享連結，朋友不用下載 App 就能線上看',
      '會員登入與雲端同步',
    ],
    tech: ['iOS', 'Next.js', 'AWS RDS PostgreSQL'], // 細節待查程式碼補充
    results: [
      '上架兩週下載 30 多次',
      'IG 介紹貼文近 100 個讚',
      '使用者主動寫信稱讚，提出的建議隨即改進',
    ],
    testimonials: [
      { quote: '不得不說你們的 UX 做得真的很讚，完全是我理想中的練舞筆記軟體。', author: '練舞筆記使用者' },
      { quote: '可以匯入影片省空間超需要，還能標影片秒數範圍不斷重播……簡直我夢寐以求。', author: '練舞筆記使用者' },
    ],
    links: [{ label: '官網', url: 'http://dance-notes.com/' }], // App Store 連結待補
    images: [],
    featured: true,
    needsDemoData: false,
    order: 1,
  },
  {
    slug: 'eagletrade',
    title: 'EagleTrade',
    subtitle: 'B2B 客戶開發平台，462 家企業在用',
    client: { name: '馬太網路', url: 'https://matthewpi.com/', public: true },
    types: ['system'],
    year: null, // 合作兩三年，起始年份待 Lee 確認
    duration: '合作兩三年，持續開發新功能',
    role: '從零開始的系統架構、前後端開發與部署，之後持續開發新功能。',
    summary: '幫企業找陌生開發對象：地圖搜公司、找聯絡人、管理名單、自動排程。',
    problem: '做陌生開發時，找目標公司和窗口很花時間，資料也很分散。',
    solution: [
      '地圖搜尋：用關鍵字在地圖上找出特定地區的公司並存成清單',
      '公司搜尋：輸入網址找出聯絡人、職稱、信箱，附 AI 摘要',
      '客戶管理：資料夾、批量搜尋、驗證信箱、匯出 Excel',
      '自動排程：撈出特定地區、特定類別的公司並整理聯絡人',
    ],
    tech: ['Ruby on Rails', 'Next.js', 'AWS EC2', 'Nginx', 'Sidekiq', 'Redis', 'Google Maps API'],
    results: ['462 家企業客戶使用中', '從零打造，合作兩三年'],
    links: [{ label: '馬太網路', url: 'https://matthewpi.com/' }],
    images: [{ src: '/projects/eagletrade/cover.jpg', alt: 'EagleTrade 後台畫面' }],
    featured: true,
    needsDemoData: true,
    order: 2,
  },
  {
    slug: '12-street',
    title: '十二街影像生活館',
    subtitle: '線上沖印下單系統 + LINE 整合',
    client: { name: '十二街影像生活館（台南永康）', url: 'https://12-street.com/', public: true },
    types: ['website', 'system'],
    year: '2026',
    duration: '3–4 週（2026 年 10 月底上線）',
    role: '一人完成，包含網站設計與開發。',
    summary: '實體照相館的線上沖印下單、訂單查詢、店家後台與 LINE 官方帳號整合。',
    problem: '以前客人用訊息傳照片、討論尺寸和加工方式，店家要花很多時間來回溝通、整理檔案。',
    solution: [
      '線上沖印下單：上傳照片，選尺寸、護貝、客製商品',
      '訂單查詢：查處理進度、確認能否取件',
      '店家後台：即時看新訂單，打包成格式化檔案下載',
      'LINE Rich Menu：下單、查詢與店家需要的功能，串接 Webhook',
    ],
    tech: ['Next.js', 'AWS RDS PostgreSQL', 'LINE Messaging API', 'LINE Webhook', 'Cloudflare R2'],
    results: ['減少店家和客人來回溝通的時間（具體成效待補）'],
    links: [
      { label: '網站', url: 'https://12-street.com/' },
      { label: 'Facebook', url: 'https://www.facebook.com/12Street' },
      // LINE ID：@832zpene
    ],
    images: [],
    notice: '這是正式營運中的店家網站，不是測試站，請勿送出測試訂單。',
    featured: true,
    needsDemoData: false,
    order: 3,
  },
  {
    slug: 'googoocard',
    title: 'GOOGOOCARD',
    subtitle: '舞蹈教室課卡與點名系統',
    types: ['system', 'side-project'],
    year: '2025',
    duration: '3 個多月（2025 年 5 月開始），之後持續用 AI 優化',
    role: '介面和程式全部手寫（AI 普及前），之後持續用 AI 加新功能。',
    summary: '把紙本課卡換成網頁 + LINE，台南和高雄兩間教室在用。',
    problem: '原本用紙本課卡，小幫手每堂課要花 10–15 分鐘翻卡、手寫日期和課程，還要追學生補買課卡。',
    solution: [
      '今日課程點名，點完即顯示剩餘堂數、是否需補錢',
      '沒卡也能先記、之後再補，不卡流程',
      '學生狀態篩選',
      '收入報表（依舞種、課程）',
      '學生在官方 LINE 綁定身份後查自己的課卡與上課紀錄',
      '開發中：學生掃 QR code 自助點名',
    ],
    tech: ['Next.js', 'Vercel', 'AWS RDS PostgreSQL', 'LINE Developers'],
    results: [
      "Baila'more（台南）與 Hustle Hustle KHS（高雄）使用中",
      '每間教室 50–60 位學生在用，每月點名十幾堂課',
      '小幫手不用再管紙本課卡',
    ],
    links: [{ label: '網站', url: 'https://googoocard.vercel.app/' }],
    images: [],
    featured: true,
    needsDemoData: true,
    order: 4,
  },
  {
    slug: 'jinnhorng',
    title: '晉宏實業',
    subtitle: '果糖製造商的企業形象網站',
    client: { name: '晉宏實業', url: 'https://www.jinnhorng.com/', public: true },
    types: ['website'],
    year: '2025',
    duration: '約 2–3 個月',
    role: '與設計師合作：設計師談需求、在 Figma 出稿；我把設計稿實作成前端網站，並負責驗收與上線。（網站上不提設計師名字）',
    summary: '幫傳產公司做一個業務拿得出手的形象網站。',
    problem: '業務拜訪客戶時需要專業的形象網站介紹產品、製程和證照；舊網站是外包做的，很陽春。',
    solution: [
      '頁面：關於我們、產品系列、物流與品質、常見問題、聯絡我們',
      '每頁都有按鈕直接連到官方 LINE 詢問',
      '純靜態網站',
    ],
    tech: ['Next.js', 'Figma'],
    results: ['客戶驗收很滿意'],
    links: [{ label: '網站', url: 'https://www.jinnhorng.com/' }],
    images: [{ src: '/projects/jinnhorng/cover.jpg', alt: '晉宏實業形象網站首頁' }], // 暫用舊站 port-2.jpg
    featured: false,
    needsDemoData: false,
    order: 5,
  },
  {
    slug: 'sd-event',
    title: 'SD Event',
    subtitle: '社交舞活動售票與報到系統（SD = Social Dance）',
    types: ['system', 'side-project'],
    year: '2026',
    duration: '約一個月（2026 年 3 月開始）',
    role: '一人完成。',
    summary: '取代 Google 表單 + 匯款末五碼，報名、收款、驗票一次搞定。',
    problem: '舞蹈活動常用 Google 表單報名，要填匯款末五碼、先匯款再報名，查帳和驗票都很麻煩。為了台南軍艦趴（會破百人），老師請我做的。',
    solution: [
      '手機報名頁：活動時間、地點、報名須知，支援中英文切換',
      '報名時選 Leader、Follower 或還不確定',
      '一次幫多人報名',
      '主辦方後台：早鳥／晚鳥／現場價、折扣碼、收款確認、付款證明、掃 QR code 報到、匯出名單',
      '統計：報名人數、入場率、收款進度、各票種收入',
    ],
    tech: ['Next.js', 'Vercel', 'AWS RDS PostgreSQL'],
    results: [
      '台南軍艦趴 174 人報名（Leader 67、Follower 98、還不確定 9），150 人入場，入場率 86%',
      '單場收款 NT$80,900，收款進度 100%',
      '之後台南多場舞會、台中老師週年慶、教室二週年、王菱節、外師工作坊都在用',
    ],
    links: [
      { label: '網站', url: 'https://sd-event.vercel.app' },
      { label: '範例活動頁', url: 'https://sd-event.vercel.app/e/e6ir57lk' },
    ],
    images: [],
    notice: '目前沒有串金流，主辦方確認匯款。',
    featured: true,
    needsDemoData: true,
    order: 6,
  },
  {
    slug: 'dance-studio-websites',
    title: "教室官網：Baila'more、Hustle Hustle KHS",
    subtitle: '兩間舞蹈教室的官網，AI 搜尋也找得到',
    types: ['website'],
    year: '2025–2026',
    duration: "各一個月以內（Baila'more 2025 年中；Hustle Hustle KHS 2026 年 8–9 月）",
    role: '兩個都是一人從設計做到上線。',
    summary: '教室介紹、課表、價格、師資、活動報名入口，一站看完。',
    problem: '教室需要一個能介紹自己、放課表和報名資訊的正式網站。',
    solution: [
      '教室介紹、每月課表和行事曆、課程價格、師資',
      '活動報名入口、週邊商品連結',
      "Baila'more 二週年回顧時間軸，可按年份看影片和故事",
    ],
    tech: ['Next.js（靜態網站）', 'Vercel'],
    results: [
      '報名人數變多',
      "有學生在 AI 上問「台南要跳社交舞找誰」，AI 推薦了 Baila'more，他就來報名了",
    ],
    links: [
      { label: "Baila'more", url: 'https://www.bailamore-studio.com/' },
      { label: 'Hustle Hustle KHS', url: 'https://www.hustlehustlekhs.com/' },
    ],
    images: [],
    featured: false,
    needsDemoData: false,
    order: 7,
  },
  {
    slug: 'claude-office',
    title: 'Claude Office',
    subtitle: '我自己用的 AI 工作管理面板',
    types: ['side-project'],
    year: null,
    role: '自己的工具，用 Claude Code 開發。',
    summary: '同時指揮好幾個 Claude Code 工作階段的控制台。',
    problem: '同時開很多個 Claude Code，iTerm 分頁太多，管不過來。',
    solution: [
      '工作看板：每個工作階段的專案、狀態（工作中、休息、完成）和用量',
      '專案目錄：16 個專案，分成外包案、跳舞相關等群組',
      '開發伺服器：23 個專案可一鍵啟動、看 log',
      '公文櫃：集中存放 AI 產出的報告和設計稿，每份都有版本紀錄',
      'Terminal：用 Claude 的 mod 改造成自己最需要的工具面板',
      '用 Safari「加入主畫面」，點開就像一個 App',
    ],
    tech: ['Claude Code'],
    results: ['第一版是可愛的像素辦公室，後來因為資訊不夠清楚改版成看板'],
    links: [],
    images: [],
    featured: false,
    section: 'how-i-use-ai',
    needsDemoData: false,
    order: 8,
  },
];
