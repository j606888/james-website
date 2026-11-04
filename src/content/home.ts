// 文案逐字取自 docs/superpowers/specs/2026-11-04-cursor-implementation-spec.md 第 4 節。
// 例外（見 PR3 ledger 的 Ruling）：信任數字第 4 條拿掉「每天」；關於我「（Lee）」改「（丁丁）」。

export const HERO = {
  title: "有點子嗎？我幫你把它做出來。",
  sub: "從需求討論、設計到上線一手包辦，小預算也能從小功能開始。",
  primary: { label: "免費聊聊你的需求", href: "/#contact" },
  secondary: { label: "看看我做過什麼", href: "/projects" },
} as const;

export type TrustItem = { value: string; label: string; projectSlug: string };

export const TRUST_ITEMS: TrustItem[] = [
  { value: "462", label: "家企業在用 EagleTrade", projectSlug: "eagletrade" },
  {
    value: "174 人",
    label: "SD Event 單場報名人數（台南軍艦趴）",
    projectSlug: "sd-event",
  },
  {
    value: "2 週",
    label: "練舞筆記從開工到上架 App Store",
    projectSlug: "dance-notes",
  },
  {
    value: "2 間",
    label: "舞蹈教室用 GOOGOOCARD 點名",
    projectSlug: "googoocard",
  },
];

export type Service = {
  id: string;
  title: string;
  price: string | null;
  body: string;
};

export const SERVICES: Service[] = [
  {
    id: "dev",
    title: "開發接案",
    price: "NT$2 萬起",
    body: "App、網站、後台系統、LINE 機器人都能做。依需求報價，預算不多就先做最重要的那一塊，之後再慢慢長大。報價和諮詢都免費，問問看不會少塊肉。",
  },
  {
    id: "ai-coaching",
    title: "AI 顧問和教學",
    price: "時薪 NT$1,200–2,000",
    body: "想學怎麼跟 Claude、Grok Bot 這類工具溝通，或想用 AI 寫程式卻一直卡關？我可以一對一陪你弄懂。時數和內容都可以談。",
  },
  {
    id: "ui",
    title: "用 AI 做好用的介面",
    price: null,
    body: "我不自稱設計師，但我很在意使用者實際怎麼用。練舞筆記的介面就是用 AI 一路反覆調出來的，使用者說「UX 做得真的很讚」。",
  },
];

export type ProcessStep = { title: string; body: string };

export const PROCESS_STEPS: ProcessStep[] = [
  {
    title: "免費諮詢",
    body: "先聊聊你想做什麼，還沒想清楚也沒關係。",
  },
  {
    title: "需求討論",
    body: "一起把「想要」整理成「真的需要」。",
  },
  {
    title: "報價",
    body: "寫清楚範圍和價格，不會事後加價嚇你。",
  },
  {
    title: "設計",
    body: "先看到畫面，確認方向再動工。",
  },
  {
    title: "開發",
    body: "過程中定期給你看進度。",
  },
  {
    title: "驗收上線",
    body: "你確認沒問題才算完成。",
  },
  {
    title: "保固",
    body: "依專案提供 3 個月到 1 年保固，上線後有 bug 我負責修。",
  },
];

export const AI_SECTION = {
  title: "我怎麼用 AI",
  body: "坦白說：我現在大部分的程式都是 AI 幫我寫的。但 AI 就像一個手很快、偶爾會亂來的實習生，需要有人知道該怎麼蓋、哪裡不對。我在 AI 流行前就自己手寫過完整系統（例如 GOOGOOCARD），懂架構、資料庫和部署，所以我負責做決定、把關品質，AI 負責加速。結果就是：你用一人工作室的預算，拿到更快、更完整的產品。我甚至做了自己的 AI 管理面板 Claude Office，同時指揮好幾個 AI 工作。",
} as const;

export type Faq = { q: string; a: string };

export const FAQS: Faq[] = [
  {
    q: "預算不多可以做嗎？",
    a: "可以。開發案 NT$2 萬起，我們可以先挑最重要的功能做，之後再擴充。先來免費諮詢，我幫你估算。",
  },
  {
    q: "用 AI 開發會不會品質不好？",
    a: "AI 負責加速，我負責把關。架構、資料庫和安全性都由我決定並檢查；EagleTrade 有 462 家企業在用，可以當參考。",
  },
  {
    q: "做一個案子要多久？",
    a: "看規模。參考過去的作品：教室官網一個月內、照相館下單系統 3–4 週、練舞筆記 App 約兩週上架。報價時會一起給時程。",
  },
  {
    q: "上線後有沒有保固？",
    a: "有。依專案提供 3 個月到 1 年保固，期間內的 bug 我負責修，之後想加功能也可以繼續合作。",
  },
  {
    q: "可以遠端合作嗎？",
    a: "可以，全程都能線上進行。人在台南的話，也可以約出來當面聊。",
  },
];

export const ABOUT_PARAGRAPHS: string[] = [
  "我是李彥增（丁丁），住在台南的全端工程師，擁有 7 年以上開發經驗。從網站、iOS App 到後台系統，從需求討論、設計、開發到上線都能獨立完成。",
  "工作之外，我也跳社交舞。我的很多作品都來自自己的真實需求：為了整理課後影片做了練舞筆記，為了教室點名做了 GOOGOOCARD，為了舞會售票做了 SD Event。我相信好的產品來自對使用者的理解，這也是我跟每位客戶合作時最重視的事。",
];
