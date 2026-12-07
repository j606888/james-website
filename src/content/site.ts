// 首頁文案。結構與文字以 design/dingding-homepage.html 為準；
// 服務卡片的「例：」改用舊網站的真實案名。

export const LINE_ID = "b10015040";

export const CONTACT = {
  line: { id: LINE_ID, url: `https://line.me/ti/p/~${LINE_ID}` },
  instagram: { handle: "damn.dingding", url: "https://www.instagram.com/damn.dingding/" },
  email: "j606888@gmail.com",
} as const;

export const HERO = {
  hi: "我是丁丁｜接案工程師",
  title: "一起做點沒看過的東西。",
  sub: "網站、後台系統、iOS App、AI 導入，從設計到上線一個人包辦。",
} as const;

export const MARQUEE_WORDS = ["WEBSITE", "BACKEND", "iOS APP", "AI CONSULTING", "DESIGN", "FRONTEND"];

export type Service = { title: string; body: string; example: string };

export const SERVICES: Service[] = [
  { title: "網站設計與開發", body: "官方網站、品牌首頁、一頁式網站，從畫面設計做到上線。", example: "例：製糖工廠的形象網站" },
  { title: "後台系統與 Web App", body: "會員、預約、點名、媒合平台，前端後端一手包。", example: "例：地圖找客戶的開發工具、上課點名簽到、SD Event" },
  { title: "iOS App", body: "從想法、介面到上架 App Store 都能處理。", example: "例：自己的 App「練舞筆記」" },
  { title: "AI 導入顧問", body: "幫傳統公司找出哪些流程能交給 AI，規劃之後實際做出工具。", example: "適合：想用 AI 但不知道從哪開始的團隊" },
  { title: "設計與雜項", body: "名片、信封袋、海報，加上簡單的影片剪輯。", example: "例：品牌印刷品、宣傳短片" },
];

export const PLANS = {
  title: "合作方式",
  lead: "先聊不收費。需求聊清楚、你決定要做，開始執行才計費。依案子的性質，挑一種比較適合的方式。",
  items: [
    {
      name: "固定報價",
      fit: "適合：網站、後台系統、App",
      body: "範圍清楚的案子，先寫清楚要做什麼、多少錢，不會事後加價。做完你驗收沒問題才算完成。",
    },
    {
      name: "時數計費",
      fit: "適合：零碎的修改、需要持續開發的案子",
      body: "依實際工作時數計算，不用一開始就把需求全部想清楚，做到哪、改到哪都可以隨時調整。",
    },
  ],
  steps: ["免費討論需求", "選擇計費方式", "開始執行"],
} as const;

export const NUMBERS: { n: number; suffix: string; label: string }[] = [
  { n: 8, suffix: "", label: "年工程經驗（2018 年起）" },
  { n: 462, suffix: "", label: "家企業在用我做的系統" },
  { n: 10, suffix: "+", label: "個自己做到上線的產品" },
  { n: 4, suffix: "", label: "間公司經歷" },
];

export const ABOUT = {
  title: "關於丁丁",
  lead: "後端出身，做過前端、自學設計，現在把大量時間花在研究 AI 怎麼真的幫人把事情做完。",
  timeline: [
    ["台灣科技大學 資訊工程系", "資工本科出身，從程式基礎一路學上來"],
    ["四間公司，最後在外商 Arc（arc.dev）", "工作上需要大量使用英文"],
    ["2018 年開始寫程式：6 年後端、2 年前端，再自學設計", "從資料庫到畫面都摸過"],
    ["現在：自由接案 + AI 研究", "把 AI 真正用進產品與公司流程"],
  ] as [string, string][],
  chips: ["中文", "English", "台南", "可遠端合作"],
  /** 個人照（4:5），由 assets/me.jpg 經 yarn images 產生。 */
  photo: "/me.webp" as string | null,
};
