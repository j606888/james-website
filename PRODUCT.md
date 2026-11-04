# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

想找人做網站、App、後台系統或 LINE 機器人的潛在客戶，看完網站後決定要不要聯絡丁丁。四類都是目標客戶，沒有主次：

- **在地店家、傳產**：例如十二街影像生活館（照相館）、晉弘實業（果糖製造）。需要形象網站、線上下單、LINE 官方帳號整合，通常不懂技術，在意「做出來能不能用、會不會被坑」。
- **有點子的個人、新創**：想做 App 或 MVP，預算不多，想從小功能開始。
- **企業後台、B2B 系統**：例如 EagleTrade（客戶：馬太網路）。長期合作、持續開發。
- **舞蹈社群、教室**：例如 GOOGOOCARD、SD Event、Baila'more／Hustle Hustle KHS 官網。丁丁本身跳社交舞，很多作品來自這個圈子的真實需求。

另一群讀者是想學 AI 寫程式的人（AI 顧問和教學服務）。

## Product Purpose

丁丁的個人接案網站。目的是讓想找人接案的客戶看完更放心、願意聯絡。重點是信任感：真實作品、清楚的服務與價格、容易聯絡。成功＝訪客送出需求表單或從 IG／LINE 聯絡。

## Positioning

「用 AI 加速，用一人工作室的預算做出 App 等級的品質。」

- 明講會用 AI（Claude Code、Grok Bot）；大部分程式由 AI 產生。
- 但丁丁在 AI 流行前就手寫過完整系統（GOOGOOCARD），懂架構、資料庫和部署，負責做決定、把關品質；AI 負責加速。
- 一個人從需求討論、設計、開發到上線一手包辦。
- 很多作品來自自己的真實需求（練舞筆記、GOOGOOCARD、SD Event），重視對使用者的理解。

## Operating Context

- 訪客多半從 IG、LINE、朋友轉介或 AI 搜尋進來（曾有學生問 AI「台南要跳社交舞找誰」被推薦到 Baila'more）；手機瀏覽比例高。
- 丁丁住台南，可遠端合作，也可以約台南見面。
- 合作流程：免費諮詢 → 需求討論 → 報價 → 設計 → 開發 → 驗收上線 → 保固（3 個月到 1 年）。

## Capabilities and Constraints

- 服務三塊：
  1. 開發接案：App、網站、後台系統、LINE 機器人。NT$2 萬起，依需求報價，可以從小的合作開始，報價和諮詢免費。
  2. AI 顧問和教學：時薪 NT$1,200–2,000，條件可談。
  3. 用 AI 做好用的介面：以練舞筆記為例，不自稱設計師。
- 路由：`/`、`/projects`、`/projects/[slug]`、`/about`、`/#contact`。
- 聯絡：需求表單（Resend 寄到 j606888@gmail.com）、公開 Email j606888@gmail.com、IG（j606888）、LINE。不放手機號碼。
- 表單送出後的確認訊息：「收到了！我通常會在 1–2 個工作天內回覆你。」
- 技術：Next.js 15 App Router、TypeScript、Tailwind v4，部署在 Vercel，網址 hello-world.j606888.com。
- 作品資料在 `src/data/projects.ts`（8 件），規格快照在 `docs/superpowers/specs/2026-11-04-cursor-implementation-spec.md`。
- 數字原則：所有數字都必須來自作品資料，不自行補數字或寫「XX+ 客戶」之類的估計。

## Brand Commitments

- 名字：口語叫「丁丁」（例：「嗨，我是丁丁」），正式場合用「李彥增」（例：關於我「我是李彥增（丁丁）」、網頁標題）。不再使用「Lee」、「James Lee」。
- 語氣：輕鬆、有點好笑，但要讓客戶信任；「關於我」較正式。
- Hero 文案已定案：標題「有點子嗎？我幫你把它做出來。」；副標「從需求討論、設計到上線一手包辦，小預算也能從小功能開始。」；主按鈕「免費聊聊你的需求」；次按鈕「看看我做過什麼」。
- 其他文案初稿見規格第 4 節，待丁丁整體審閱。
- 不自稱設計師。
- 視覺：現有深色風格不是承諾；字型 Roboto 可以換掉（使用者已同意）。

## Evidence on Hand

- 8 件真實作品與成果數字（`src/data/projects.ts`），例如 EagleTrade 462 家企業客戶使用中、SD Event 單場 174 人報名、練舞筆記兩週上架。
- 練舞筆記兩則真實使用者評價（匿名「練舞筆記使用者」）。
- 圖片：只有兩張舊作品圖（`public/projects/eagletrade/cover.jpg`、`public/projects/jinnhorng/cover.jpg`）；其他作品截圖待收集，部分需假資料重截。
- 丁丁本人照片：會提供，尚未到位。
- 沒有：其他客戶評價、十二街具體成效數字、EagleTrade 客戶回饋。不得杜撰。

## Product Principles

1. 信任先於炫技：每個主張都要有作品或數字撐腰。
2. 誠實講 AI：不隱藏用 AI，同時讓人看見人在把關。
3. 降低聯絡門檻：預算不多、想法還不清楚也歡迎，聯絡方式隨處可見。
4. 用真實需求說故事：作品從「誰遇到什麼問題」講起。
