<!-- Snapshot of Notion page 「給 Cursor 的實作說明」 (https://app.notion.com/p/j606888/Cursor-40e8e87d516b81418c93eb0eb98ba85e), fetched 2026-11-04. Notion is the source of truth. -->
<!-- 2026-11-04 丁丁確認公司名稱為「晉弘實業」；本快照中的「晉宏」以此為準。 -->
TITLE: 給 Cursor 的實作說明
> 這份是交給 Cursor（或任何工程師）的實作說明。內容以上層頁面「個人接案網站改版規劃」為準；遇到衝突以上層頁面為主。標記 🟡 的是需要 Lee 決定的事，實作時先用預設值、不要自行拍板。
## 1. 目標與限制
- 目標：讓想找人接案的客戶看完網站更放心，願意聯絡 Lee。重點是信任感：真實作品、清楚的服務與價格、容易聯絡。
- Repo：GitHub j606888/james-website（最後一次 commit 2025-09-22）
- 網址：維持 hello-world.j606888.com，不換子網域
- 部署：維持 Vercel；保留 @vercel/analytics
- 語氣：輕鬆、有點好笑，但要讓客戶信任；「關於我」較正式
- 數字原則：所有數字都必須來自本頁的作品資料，不要自行補數字或寫「XX+ 客戶」之類的估計
- 現況摘要（2025-09-22 版本）
  - Next.js 15.5.3 App Router、React 19.1、JavaScript（jsconfig.json）、Tailwind v4、motion、react-icons
  - 只有一頁：src/app/page.js → src/features/LandingPage/（Hero、Marquee 技術跑馬燈、Service、Portfolio、Contact）+ src/features/Navbar
  - 作品寫死在 Portfolio.js 的 CONTENT 陣列（3 筆：馬太、晉弘實業、Danceloop），圖片 public/port-1~3.jpg，用 <img>
  - Contact.js 有 LINE（https://line.me/ti/p/jlUfHWWDkF）、IG（https://www.instagram.com/j606888/）和手機號碼（tel: 連結）
  - layout.js metadata 只有 title「James Lee | 全端工程師」和舊描述「擁有6年開發經驗…」；沒有 OG、sitemap、robots、JSON-LD
  - Navbar 沒有 CTA；Hero 按鈕沒有連結
## 2. 資訊架構與路由
  <table>
    <table_row>
    <table_row>
    <table_row>
    <table_row>
    <table_row>
    <table_row>
- Navbar：作品（/projects）、服務（/#services）、關於我（/about）、主 CTA 按鈕「免費聊聊你的需求」→ /#contact
- 每頁 footer：Email、IG、LINE、版權
## 3. 資料結構
### 儲存方式（建議）
- 建議：src/data/projects.ts（型別化的 TS 陣列）。理由：8 件作品、內容結構固定，用 TS 有型別檢查、好維護；不需要額外的 MDX 管線。
- 備案：若之後想寫長篇案例故事，再改為 content/projects/*.mdx + frontmatter，schema 不變。
- 圖片放 public/projects/<slug>/，檔名 cover.png、01.png…
### Schema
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
}  <code>
### 8 件作品資料（可直接放入）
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
    images: [],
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
    images: [], // 可沿用現有 public/port-2.jpg 當暫時封面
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
];  <code>
## 4. 文案（定案與初稿）
> ✅ = Lee 已定案，照抄。其餘為初稿，可直接使用，但 Lee 會整體審閱。
### Hero ✅
- 標題：有點子嗎？我幫你把它做出來。
- 副標：從需求討論、設計到上線一手包辦，小預算也能從小功能開始。
- 主按鈕：免費聊聊你的需求 → /#contact
- 次按鈕：看看我做過什麼 → /projects
### 信任數字列
- 462 家企業在用 EagleTrade
- 174 人：SD Event 單場報名人數（台南軍艦趴）
- 2 週：練舞筆記從開工到上架 App Store
- 2 間舞蹈教室每天用 GOOGOOCARD 點名
### 服務
- 開發接案｜NT$2 萬起：App、網站、後台系統、LINE 機器人都能做。依需求報價，預算不多就先做最重要的那一塊，之後再慢慢長大。報價和諮詢都免費，問問看不會少塊肉。
- AI 顧問和教學｜時薪 NT$1,200–2,000：想學怎麼跟 Claude、Grok Bot 這類工具溝通，或想用 AI 寫程式卻一直卡關？我可以一對一陪你弄懂。時數和內容都可以談。
- 用 AI 做好用的介面：我不自稱設計師，但我很在意使用者實際怎麼用。練舞筆記的介面就是用 AI 一路反覆調出來的，使用者說「UX 做得真的很讚」。
### 合作流程
1. 免費諮詢：先聊聊你想做什麼，還沒想清楚也沒關係。
1. 需求討論：一起把「想要」整理成「真的需要」。
1. 報價：寫清楚範圍和價格，不會事後加價嚇你。
1. 設計：先看到畫面，確認方向再動工。
1. 開發：過程中定期給你看進度。
1. 驗收上線：你確認沒問題才算完成。
1. 保固：依專案提供 3 個月到 1 年保固，上線後有 bug 我負責修。
### 我怎麼用 AI
坦白說：我現在大部分的程式都是 AI 幫我寫的。但 AI 就像一個手很快、偶爾會亂來的實習生，需要有人知道該怎麼蓋、哪裡不對。我在 AI 流行前就自己手寫過完整系統（例如 GOOGOOCARD），懂架構、資料庫和部署，所以我負責做決定、把關品質，AI 負責加速。結果就是：你用一人工作室的預算，拿到更快、更完整的產品。我甚至做了自己的 AI 管理面板 Claude Office，同時指揮好幾個 AI 工作。
（此區塊下方嵌入 Claude Office 卡片與截圖）
### 關於我（較正式）
我是李彥增（Lee），住在台南的全端工程師，擁有 7 年以上開發經驗。從網站、iOS App 到後台系統，從需求討論、設計、開發到上線都能獨立完成。
工作之外，我也跳社交舞。我的很多作品都來自自己的真實需求：為了整理課後影片做了練舞筆記，為了教室點名做了 GOOGOOCARD，為了舞會售票做了 SD Event。我相信好的產品來自對使用者的理解，這也是我跟每位客戶合作時最重視的事。
### FAQ
- 預算不多可以做嗎？ 可以。開發案 NT$2 萬起，我們可以先挑最重要的功能做，之後再擴充。先來免費諮詢，我幫你估算。
- 用 AI 開發會不會品質不好？ AI 負責加速，我負責把關。架構、資料庫和安全性都由我決定並檢查；EagleTrade 有 462 家企業在用，可以當參考。
- 做一個案子要多久？ 看規模。參考過去的作品：教室官網一個月內、照相館下單系統 3–4 週、練舞筆記 App 約兩週上架。報價時會一起給時程。
- 上線後有沒有保固？ 有。依專案提供 3 個月到 1 年保固，期間內的 bug 我負責修，之後想加功能也可以繼續合作。
- 可以遠端合作嗎？ 可以，全程都能線上進行。人在台南的話，也可以約出來當面聊。
### 需求表單欄位
  <table>
    <table_row>
    <table_row>
    <table_row>
    <table_row>
    <table_row>
    <table_row>
    <table_row>
- 送出成功訊息（初稿）：「收到了！我通常會在 1–2 個工作天內回覆你。」🟡 回覆時效待 Lee 確認，未確認前改用「收到了！我會盡快回覆你。」
- 表單旁放 IG、LINE 連結（沿用現有網址）；不放手機號碼。
## 5. 技術調整
- TypeScript：建議遷移。 專案很小（約 10 個元件），遷移成本低；作品資料有 schema，TS 能避免欄位打錯。做法：加 tsconfig.json、.js → .tsx/.ts，移除 jsconfig.json，保留 @/* 路徑別名。
- 圖片：全部 <img> 改 next/image（含 Navbar logo），提供 width/height 或 fill + sizes；作品圖放 public/projects/<slug>/。
- Metadata / SEO
  - layout 的 metadata 更新：title template %s | Lee 李彥增、description 改用新定位（移除「6年」）、metadataBase: https://hello-world.j606888.com
  - Open Graph / Twitter card：全站預設 OG 圖（app/opengraph-image.tsx 動態產生或靜態圖）；每個 /projects/[slug] 用 generateMetadata 帶作品標題、摘要、封面
  - app/sitemap.ts：首頁、/projects、每個作品、/about
  - app/robots.ts：允許全部，指向 sitemap
  - JSON-LD：首頁 Person + ProfessionalService（服務、價格起點、地區台南）；作品頁 CreativeWork
  - /projects/[slug] 用 generateStaticParams 靜態產生
- Navbar：加作品／服務／關於我連結，以及主 CTA 按鈕「免費聊聊你的需求」→ /#contact；手機版要有選單
- Hero 按鈕：改成真正的 <Link>（見文案）
- 聯絡：Contact.js 移除手機號碼與 tel: 邏輯；新增 Email 與需求表單
- 表單寄送方式 🟡 由 Lee 決定（未決定前先把表單 UI 和驗證做好，送出邏輯包成一個函式方便替換）
  - Resend + Next.js Route Handler / Server Action：寄到 Lee 的信箱，可自訂信件格式；需要驗證網域、在 Vercel 設 RESEND_API_KEY。彈性最高。
  - Formspree：前端直接 POST，免後端；免費方案有每月上限，品牌較明顯。最快。
  - Web3Forms / Getform：類似 Formspree，免費額度不同。
  - Google 表單 / Tally 嵌入：零開發，但體驗和品牌一致性較差。
  - 不論哪種：加 honeypot 欄位防垃圾訊息；成功/失敗都要有提示。
- 移除：Portfolio.js 的 Danceloop 和 public/port-3.jpg；確認 public/sit-down.png、public/vercel.svg 沒被引用後刪除。現有 CONTENT 陣列改由 src/data/projects.ts 取代。
- 舊作品名「晉弘實業」一律改為「晉宏實業」（見待確認事項）。
## 6. 素材清單
  <table>
    <table_row>
    <table_row>
    <table_row>
    <table_row>
    <table_row>
    <table_row>
    <table_row>
    <table_row>
    <table_row>
- 全站：OG 預設圖、Lee 本人照片（關於我、Hero 可用）
- 素材到位前，作品頁顯示占位圖，images: [] 時不要壞版
## 7. 實作分階段與驗收標準
### PR 1：基礎整理
- 遷移 TypeScript；next/image；移除 Danceloop、未使用圖片與手機號碼；Navbar CTA；Hero 按鈕連結；更新 metadata 描述
- 驗收：yarn build 與 yarn lint 通過；首頁視覺與現在一致（除上述修改）；頁面上找不到手機號碼與 Danceloop；Hero、Navbar 按鈕都能點到正確位置
### PR 2：作品資料與頁面
- 新增 src/data/projects.ts（第 3 節資料）；/projects 列表 + 類型篩選；/projects/[slug] 詳情頁；首頁精選作品改讀資料檔
- 驗收：8 件作品都有詳情頁；篩選正確；images 為空時顯示占位圖不破版；notice 有正確顯示（十二街、SD Event）；所有數字與本頁一致
### PR 3：首頁新區塊、關於我、聯絡表單
- 信任數字列、服務、我怎麼用 AI（含 Claude Office）、合作流程、FAQ、/about、需求表單（送出方式依 Lee 決定）
- 驗收：文案與第 4 節逐字一致；表單必填驗證、成功／失敗訊息、防垃圾；手機版排版正常
### PR 4：SEO 與收尾
- OG 圖、generateMetadata、sitemap、robots、JSON-LD；Lighthouse 檢查
- 驗收：/sitemap.xml、/robots.txt 可存取；分享連結到 LINE/FB 有正確預覽；JSON-LD 通過 Google Rich Results Test；Lighthouse SEO ≥ 90
## 8. 待 Lee 確認事項
[ ] 練舞筆記 App Store 連結、App 截圖、操作影片
[ ] 表單寄送方式（Resend / Formspree / 其他），以及要收信的 Email 地址
[ ] 網站上公開的 Email 地址
[ ] 表單送出後的回覆時效說法（例如「1–2 個工作天」）
[ ] 聯絡要不要另開 /contact 獨立頁，或只放首頁區塊
[ ] 公司名稱：舊網站寫「晉弘實業」，規劃頁寫「晉宏實業」，請確認正確寫法
[ ] EagleTrade 合作開始年份（目前 year: null）
[ ] Claude Office 製作年份，以及截圖能否公開
[ ] 精選作品要放哪幾件（預設：練舞筆記、EagleTrade、十二街、GOOGOOCARD、SD Event）
[ ] 十二街成效數字或店家回饋、EagleTrade 客戶回饋（有的話）
[ ] 各需假資料重截的截圖（EagleTrade、GOOGOOCARD、SD Event）
[ ] Lee 的個人照片、OG 預設圖風格
[ ] 文案整體審閱
---
## 附錄：上文中 <table> 的內容

### 第 2 節 路由表
| 路由 | 內容 |
|---|---|
| / | Hero → 信任數字列 → 服務（三塊）→ 精選作品（featured: true，3–4 件）→ 我怎麼用 AI（含 Claude Office）→ 合作流程 → FAQ → 聯絡（表單 + IG/LINE） |
| /projects | 作品列表，可依類型篩選：全部 / 網站 / App / 系統 / Side project（用 query string ?type=，篩選在 client 端即可） |
| /projects/[slug] | 作品詳情：標題、客戶、類型、年份、時程、我負責什麼、問題、解法、功能、技術、成果、評價、連結、圖片；底部放 CTA「免費聊聊你的需求」與上一件/下一件 |
| /about | 較正式的「關於我」 |
| /#contact | 聯絡區塊（首頁錨點）。🟡 是否另開 /contact 獨立頁由 Lee 決定；預設先做首頁區塊，Navbar CTA 連到 /#contact |

### 第 4 節 需求表單欄位
| 欄位 | 類型 | 必填 | 選項 |
|---|---|---|---|
| 稱呼 | text | ✓ | |
| Email | email | ✓ | |
| 專案類型 | select | | 網站 / App / 後台系統 / LINE 機器人 / AI 顧問或教學 / 還不確定 |
| 預算區間 | select | | NT$2–5 萬 / 5–10 萬 / 10 萬以上 / 還不確定 |
| 希望時程 | select | | 1 個月內 / 1–3 個月 / 不急 |
| 需求描述 | textarea | ✓ | 提示：想做什麼、給誰用、有沒有參考的網站或 App |

### 第 6 節 素材清單
| 作品 | 現有素材 | 待收集 | 需假資料重截 |
|---|---|---|---|
| 練舞筆記 | 使用者回饋截圖 | App 截圖、操作影片、App Store 連結 | 否 |
| EagleTrade | 5 張截圖（聊天附件） | 封面圖 | 是：台積電聯絡人姓名、信箱為真實個資，模糊處理或假資料重截 |
| 十二街 | 1 張截圖（聊天附件） | 下單頁、後台、LINE Rich Menu 截圖 | 後台若有客人資料需處理 |
| GOOGOOCARD | 4 張截圖（聊天附件） | — | 是：真實學生姓名與收入，建議建示範教室、放假資料重截 |
| 晉宏實業 | 舊站 public/port-2.jpg | 新的首頁與內頁截圖 | 否 |
| SD Event | 9 張截圖（手機報名頁和後台，聊天附件） | — | 是：真實姓名和電話，假資料重截 |
| 教室官網 | — | 兩站首頁、課表、Baila'more 回顧時間軸截圖 | 否 |
| Claude Office | 5 張截圖（聊天附件） | 像素辦公室第一版圖（若要放演進） | 確認截圖上沒有客戶專案的敏感資訊 |
