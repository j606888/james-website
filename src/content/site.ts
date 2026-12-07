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
  { title: "網站設計與開發", body: "官方網站、品牌首頁、一頁式網站，從畫面設計做到上線。", example: "例：晉弘實業官網、Baila'more 教室官網" },
  { title: "後台系統與 Web App", body: "會員、預約、點名、媒合平台，前端後端一手包。", example: "例：EagleTrade、GOOGOOCARD、SD Event" },
  { title: "iOS App", body: "從想法、介面到上架 App Store 都能處理。", example: "例：自己的 App「練舞筆記」" },
  { title: "AI 導入顧問", body: "幫傳統公司找出哪些流程能交給 AI，規劃之後實際做出工具。", example: "適合：想用 AI 但不知道從哪開始的團隊" },
  { title: "設計與雜項", body: "名片、信封袋、海報，加上簡單的影片剪輯。", example: "例：品牌印刷品、宣傳短片" },
];

export const NUMBERS: { n: number; suffix: string; label: string }[] = [
  { n: 5, suffix: "+", label: "年後端開發" },
  { n: 2, suffix: "", label: "年前端開發" },
  { n: 1, suffix: "", label: "年自學設計" },
  { n: 4, suffix: "", label: "間公司經歷" },
];

export const ABOUT = {
  title: "關於丁丁",
  lead: "後端出身，做過前端、自學設計，現在把大量時間花在研究 AI 怎麼真的幫人把事情做完。",
  timeline: [
    ["台灣科技大學 資訊工程系", "本科資工畢業"],
    ["四間公司，最後在外商 Arc（arc.dev）", "全英文工作環境，同事可提供推薦"],
    ["5–6 年後端、2 年前端、1 年自學設計", "從資料庫到畫面都摸過"],
    ["現在：自由接案 + AI 研究", "把 AI 真正用進產品與公司流程"],
  ] as [string, string][],
  chips: ["中文", "English", "台南", "可遠端合作"],
  /** 個人照（4:5）。待補：放好 assets/me.jpg 後跑 yarn images，再填 "/me.webp"。 */
  photo: null as string | null,
};
