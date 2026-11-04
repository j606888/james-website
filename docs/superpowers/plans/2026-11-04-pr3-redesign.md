# PR 3：視覺改版、首頁新區塊、關於我、聯絡表單 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 用「捷運導視」視覺世界重做全站，補上首頁新區塊（信任數字、服務、我怎麼用 AI、合作流程、FAQ、聯絡表單）、`/about`，表單經 Resend 寄到 j606888@gmail.com。

**Architecture:** 設計 token 放 `globals.css` 的 `@theme`；字型用 `next/font/google`（Noto Sans TC + Overpass）。首頁拆成 `src/features/Home/*` 各區塊元件，文案集中在 `src/content/home.ts`（逐字取自規格第 4 節）。招牌互動是 `RouteLine`：一條路線元件同時用在 Hero 與合作流程，捲動時一筆畫到目前站。表單是 client component + server action；寄信邏輯在 `src/lib/inquiry/`，用 Resend REST API（`fetch`，不裝 SDK），可用環境變數切成 `log` 模式給測試用。

**Tech Stack:** Next.js 15.5.29 App Router、React 19.1、TypeScript strict、Tailwind v4、vitest、Resend（Vercel Marketplace `resend/resend-email`）。

**Spec / authority:**
- 產品事實：`PRODUCT.md`
- 視覺合約：`.impeccable/surfaces/src-app-page-tsx.md` 的 `## Direction contract`（THESIS / OWN-WORLD / STORY / FIRST VIEWPORT / FORM / FINISH）
- 文案與功能：`docs/superpowers/specs/2026-11-04-cursor-implementation-spec.md` 第 2、4、5、7 節
- impeccable 品質底線：`.claude/skills/impeccable/reference/craft-floor.md`（每次動 UI 前讀）

## Global Constraints

- 名字：口語「丁丁」、正式「李彥增」；全站不得出現「James Lee」「Lee 李彥增」「（Lee）」。metadata：`default: "李彥增（丁丁）｜台南接案工程師"`、`template: "%s｜李彥增（丁丁）"`。
- 公司名一律「晉弘實業」（取代 PR 1、PR 2 的「晉宏」）。
- 文案逐字取自規格第 4 節，唯一變更：關於我「李彥增（Lee）」→「李彥增（丁丁）」；信任數字第 4 條見 Task 4 的 Ruling。
- 數字原則：所有數字都必須來自作品資料，不自行補數字。
- 聯絡：公開 Email `j606888@gmail.com`、IG `https://www.instagram.com/j606888/`、LINE `https://line.me/ti/p/jlUfHWWDkF`；不放手機號碼。
- 表單送出成功訊息：「收到了！我通常會在 1–2 個工作天內回覆你。」
- 視覺 token（合約 OWN-WORLD）：底 `#F3F5F4`、站牌板 `#15181B`、白字 `#FFFFFF`；路線色 網站 `#E3002C`、App `#0070BD`、系統 `#008659`、Side project `#F8B61C`。路線色只用在路線、站點、類型標示；主按鈕用黃底黑字。不用陰影、漸層、玻璃、卡片盒子。
- 字型：中文 Noto Sans TC（700／900），英文與數字 Overpass（600／800）。移除 Roboto。
- 唯一動態：路線一筆畫（RouteLine）。`prefers-reduced-motion: reduce` 時直接顯示完成狀態。
- PR 1／PR 2 的 build 測試（`data-placeholder`、`data-notice`、`data-adjacent`、`id="portfolio"`、`id="contact"`、`id="services"`）要繼續通過；必要時改測試選擇器並記 Ruling。
- 驗收（規格第 7 節 PR 3）：文案與第 4 節逐字一致；表單必填驗證、成功／失敗訊息、防垃圾；手機版排版正常。外加 impeccable 的 FINISH：finish review、verdict、DESIGN.md。
- 分支：`pr3-redesign`。

## Review Focus

1. **表單在各種輸入下的行為**：只填空白、超長描述（> 5000 字）、Email 格式錯、重複快速點送出、honeypot 被填 → 對應錯誤訊息或靜默成功（honeypot），不會送出兩封信 → Task 6 單元測試涵蓋驗證與 honeypot；送出鈕在 pending 時 disabled。
2. **Resend 失敗或沒設 API key**：顯示失敗訊息並提供 Email／LINE 備援，不顯示成功，不洩漏錯誤細節 → Task 6 `sendInquiry` 單元測試（fetch 回 4xx／拋錯／缺 key）。
3. **手機 320–390px**：Hero 路線改直向、導覽改選單、FAQ 與表單不水平捲動、按鈕文字不換行 → Task 2、4、5、6 的 CDP 檢查（Range 行數＋scrollWidth）。
4. **鍵盤與螢幕報讀器**：手機選單可用鍵盤開關、Esc 關閉、焦點回到按鈕；FAQ 用 `<details>`；表單錯誤用 `aria-describedby` 連到欄位 → Task 2、5、6 的 CDP 檢查。
5. **prefers-reduced-motion 與 JS 未載入**：路線直接顯示完整狀態、內容不被動畫藏起來 → Task 3 的 CDP 檢查（emulate reduce、停用 JS 讀 HTML）。

---

## Task 1：設計基礎、字型、名字與晉弘

**Files:**
- Modify: `src/app/globals.css`（`@theme` token：`--color-ground`、`--color-board`、`--color-line-website`、`--color-line-app`、`--color-line-system`、`--color-line-side`、`--color-cta`(#F8B61C)、`--font-sans`、`--font-latin`；移除舊 `--font-roboto` 與 `font-family: Roboto`）
- Modify: `src/app/layout.tsx`（Noto_Sans_TC weight 700/900、Overpass weight 600/800 via `next/font/google`，`display: "swap"`；metadata 依 Global Constraints；`<html lang="zh-Hant-TW">`）
- Modify: `src/data/projects.ts`（`晉宏` → `晉弘`，所有出現處）、`src/data/projects.test.ts`
- Modify: `tests/build/helpers.ts`（`startServer` 等不到 server 時 throw；child 提早結束時 throw）——PR 2 deferred minor
- Create: `tests/build/identity.test.ts`

- [ ] **Step 1: 寫失敗測試**
  - `projects.test.ts`：`jinnhorng.title === "晉弘實業"`、資料中不含「晉宏」。
  - `identity.test.ts`：首頁、`/projects`、`/projects/jinnhorng` 的 HTML：`<title>` 首頁為 `李彥增（丁丁）｜台南接案工程師`、`/projects` 為 `作品集｜李彥增（丁丁）`；`markup()` 中不含 `James Lee`、`Lee 李彥增`、`晉宏`；`<html lang="zh-Hant-TW"`。
- [ ] **Step 2:** `yarn test && yarn build && yarn test:build` → 新測試 FAIL。
- [ ] **Step 3:** 依 Files 實作。Navbar 的 logo 先換成文字「丁丁」（Task 2 再做站牌外觀），刪 `public/logo.svg`。
- [ ] **Step 4:** 全套測試通過；PR 2 測試中寫死的 `| Lee 李彥增` 標題改成新 template（記 Ruling）。
- [ ] **Step 5:** Commit：`feat: new type, tokens, and names`

## Task 2：站體外殼——導覽板、手機選單、頁尾

**Files:**
- Rewrite: `src/features/Navbar/index.tsx`（server）＋ Create `src/features/Navbar/MobileMenu.tsx`（client）
- Rewrite: `src/components/SiteFooter.tsx`
- Create: `tests/build/shell-v2.test.ts`；Modify: `tests/build/shell.test.ts`（PR 2 的 Navbar 斷言改成新連結）

**Interfaces:**
- Produces: `NAV_LINKS = [{href:"/projects",label:"作品"},{href:"/#services",label:"服務"},{href:"/about",label:"關於我"}]`（export 自 `src/features/Navbar/links.ts`，Footer 共用）。

外觀（合約 FIRST VIEWPORT）：深色站牌板 `#15181B` 全寬，高 64px（md 72px）；左「丁丁」站名（中文 900 + 小號 Overpass `DINGDING`）；中間連結；右黃底黑字「免費聊聊你的需求」→ `/#contact`。手機：站名＋CTA＋「選單」按鈕；選單展開為全寬深色板，連結大字列出。頁尾：深色板，Email（`mailto:`）、IG、LINE（外部連結規則）、`© 2026 李彥增（丁丁）`。

- [ ] **Step 1: 寫失敗測試**：首頁 HTML 含三個 NAV_LINKS、`mailto:j606888@gmail.com`、IG 與 LINE 連結帶 `rel="noopener noreferrer"`、頁尾含 `李彥增（丁丁）`；不含 `Copyright © 2025 James Lees`；選單按鈕有 `aria-expanded="false"` 與 `aria-controls`。
- [ ] **Step 2:** build → FAIL。**Step 3:** 實作（讀 craft-floor.md 後）。
- [ ] **Step 4:** 全套測試通過。CDP（320/375/1280）：無水平捲動、CTA 單行；手機按「選單」→ `aria-expanded="true"`、連結可見；Esc 關閉且焦點回到按鈕；點連結後選單關閉。
- [ ] **Step 5:** Commit：`feat: station-board navbar, mobile menu, footer`

## Task 3：RouteLine 路線元件（招牌互動）

**Files:**
- Create: `src/components/RouteLine/stations.ts`、`stations.test.ts`、`RouteLine.tsx`（client）

**Interfaces:**
- Produces:
  - `type StationState = "done" | "current" | "upcoming"`
  - `stationState(index: number, activeIndex: number): StationState`（`index < active` done、`=== active` current、其餘 upcoming；`activeIndex` 超出範圍時夾到 `[-1, n-1]`）
  - `RouteLine({ stations, orientation, progress, color, children? }: { stations: { id: string; label: string; sub?: string; href?: string }[]; orientation: "horizontal" | "vertical" | "responsive"; progress: "static-complete" | "scroll"; color?: string })`
    - 線是 SVG `<path>`，`stroke-dasharray` 繪製；`progress="scroll"` 用 IntersectionObserver 追蹤每站 `data-station` 進入視窗中線，更新 activeIndex，線畫到該站。
    - 站點記號（合約 raise）：done 實心圓、current 轉乘環（雙圈）、upcoming 空心圈；用 `data-state` 屬性。
    - `responsive`：`md` 以上橫向、以下直向。
    - reduced motion 或 JS 未載入：伺服器輸出即為完成狀態（全部 done、線完整），client 掛載後只有在允許動態時才重設為逐步畫。
- [ ] **Step 1: 寫失敗測試** `stations.test.ts`：`stationState(0,2)="done"`、`(2,2)="current"`、`(3,2)="upcoming"`、`(0,-1)="upcoming"`、`(5, 99)` 在 n=7 時夾成 current 於 6。
- [ ] **Step 2:** `yarn test` → FAIL。**Step 3:** 實作 `stationState` 與元件。
- [ ] **Step 4:** `yarn test` 通過。元件的行為在 Task 4／5 接上頁面後用 CDP 驗：載入時（reduce）全部 `data-state="done"`；no-preference 時捲動到第 4 站 → 前 3 站 done、第 4 站 current；停用 JS 的靜態 HTML 中所有站點 `data-state="done"`。
- [ ] **Step 5:** Commit：`feat: route line component`

## Task 4：首頁上半——Hero、信任數字、服務、精選作品

**Files:**
- Create: `src/content/home.ts`（規格第 4 節文案：hero、trust、services、process、ai、faq；型別化）、`src/features/Home/Hero.tsx`、`TrustBoard.tsx`、`Services.tsx`、`FeaturedProjects.tsx`
- Modify: `src/app/page.tsx`（改用 `src/features/Home/*`）
- Create: `tests/build/home-copy.test.ts`；Modify: `tests/build/home-portfolio.test.ts`（選擇器跟著新結構，`id="portfolio"` 保留）

**Interfaces:**
- Produces（`src/content/home.ts`）：`HERO`, `TRUST_ITEMS: { value: string; label: string; projectSlug: string }[]`, `SERVICES: { id: string; title: string; price?: string; body: string }[]`, `PROCESS_STEPS: { title: string; body: string }[]`, `AI_SECTION: { title: string; body: string }`, `FAQS: { q: string; a: string }[]`（Task 5、6 共用）。

區塊外觀（合約）：
- Hero：大站牌（FIRST VIEWPORT 全文）；路線用 `RouteLine` `static-complete`，起站「你的點子」、7 個流程站名、終點「上線」；起站旁是主按鈕。手機（< 768px）的 Hero 路線只畫三站：「你的點子」→「合作流程 7 站」（連到 `#process`）→「上線」；完整 7 站在合作流程區。不要寫「約幾週」之類的時程，因為沒有出處。照片位：沒照片時顯示「丁」字站名縮寫牌。
- 信任數字：月台資訊板——深色板上大號 Overpass 數字＋說明，每條下方小字「出處：<作品名>」連到 `/projects/<slug>`（合約 raise：數字標出處）。
- 服務：三個「出口」站牌（出口 1／2／3），標題、價格、內文；不用卡片陰影。`id="services"`。
- 精選作品：沿用 `getFeaturedProjects()`，每件是一塊站名牌，左側路線色條標類型；`id="portfolio"`；「看全部作品 →」。

**Ruling（寫進 ledger）：** 規格信任數字第 4 條「2 間舞蹈教室每天用 GOOGOOCARD 點名」與作品資料「每月點名十幾堂課」不一致，違反數字原則；改為「2 間舞蹈教室用 GOOGOOCARD 點名」，並在完成回報中請丁丁確認。

- [ ] **Step 1: 寫失敗測試** `home-copy.test.ts`：首頁 `markup()` 逐字包含 Hero 標題、副標、兩個按鈕文字（各自的 href：`/#contact`、`/projects`）；四條信任數字的 `value+label`，以及各自連到正確 `/projects/<slug>`；三個服務標題與內文全文、價格「NT$2 萬起」「時薪 NT$1,200–2,000」；`id="services"`。
- [ ] **Step 2:** build → FAIL。**Step 3:** 實作（先讀 craft-floor.md）。
- [ ] **Step 4:** 全套測試通過。CDP 320/375/390/1280：無水平捲動；Hero 兩個按鈕單行；路線在 <768px 為直向。截圖 1280 與 390（CDP `Page.captureScreenshot`，不用 `--window-size`）自我檢查一輪。
- [ ] **Step 5:** Commit：`feat: home hero, trust board, services, featured`

## Task 5：首頁下半——我怎麼用 AI、合作流程、FAQ

**Files:**
- Create: `src/features/Home/HowIUseAI.tsx`、`Process.tsx`、`Faq.tsx`；Modify: `src/app/page.tsx`、`tests/build/home-copy.test.ts`

區塊：
- 我怎麼用 AI：規格全文；下方嵌入 Claude Office 站牌（`getProjectBySlug("claude-office")`，連到詳情頁）。
- 合作流程：`RouteLine` `progress="scroll"` `orientation="responsive"`（手機直向），7 站，每站標題＋說明；`id="process"`。這是合約的 Memorable moment。
- FAQ：5 題 `<details>`／`<summary>`，答案逐字。

- [ ] **Step 1: 寫失敗測試**：AI 段落全文、Claude Office 連結；7 個流程標題與說明全文且順序正確；5 題 FAQ 問與答全文，各在 `<details>` 內。
- [ ] **Step 2:** build → FAIL。**Step 3:** 實作。
- [ ] **Step 4:** 全套測試通過。CDP：Task 3 的三項 RouteLine 行為檢查（reduce／捲動／無 JS）；FAQ 用鍵盤 Enter 可展開；320–1280 無水平捲動。
- [ ] **Step 5:** Commit：`feat: how I use AI, process route, FAQ`

## Task 6：聯絡區與需求表單（Resend）

> 前置：丁丁已完成 `vercel link` 與 `vercel integration add resend/resend-email`，且 `vercel env pull --yes` 拿到 `RESEND_API_KEY`。若尚未完成，先做完 Step 1–4（`INQUIRY_TRANSPORT=log` 可以完整測試），Step 5 的真寄信驗證等開通後補。

**Files:**
- Create: `src/lib/inquiry/schema.ts`、`schema.test.ts`、`send.ts`、`send.test.ts`、`src/app/actions/inquiry.ts`（`"use server"`）、`src/features/Home/Contact.tsx`（server 區塊）、`src/features/Home/InquiryForm.tsx`（client）
- Delete: `src/features/LandingPage/*`、`src/components/Marquee.tsx`（全部被新首頁取代）
- Modify: `.gitignore`（`.env*` 之後加 `!.env.example`，否則範例檔進不了 git）
- Create: `.env.example`（內容：`RESEND_API_KEY=`、`INQUIRY_TO=j606888@gmail.com`、`INQUIRY_FROM=丁丁接案網站 <onboarding@resend.dev>`、`INQUIRY_TRANSPORT=resend`）

**Interfaces:**
- `type Inquiry = { name: string; email: string; projectType?: string; budget?: string; timeline?: string; message: string }`
- `validateInquiry(form: Record<string, string | undefined>): { ok: true; data: Inquiry } | { ok: false; errors: Partial<Record<keyof Inquiry, string>> }` — trim；必填 `name`、`email`、`message`；`email` 簡單格式檢查；`message` ≤ 5000 字；`name` ≤ 100；select 值必須在規格選項內，否則丟棄。錯誤訊息：`請填寫稱呼`、`請填寫 Email`、`Email 格式看起來不對`、`請簡單描述你的需求`、`需求描述太長了，請精簡到 5000 字以內`。
- `isSpam(form): boolean` — honeypot 欄位 `company_website` 有值即為 spam。
- `sendInquiry(inquiry: Inquiry, env = process.env, fetchImpl = fetch): Promise<{ ok: boolean }>` — `INQUIRY_TRANSPORT=log` 時 `console.info` 並回 ok；否則 POST `https://api.resend.com/emails`，`Authorization: Bearer ${RESEND_API_KEY}`，`to: INQUIRY_TO`、`from: INQUIRY_FROM`、`reply_to: inquiry.email`、主旨 `新需求：<name>（<projectType ?? "未指定">）`、純文字內文列出所有欄位。缺 key、非 2xx、拋錯 → `{ ok: false }`（`console.error` 狀態碼，不記錄內容）。
- `submitInquiry(prev: FormState, formData: FormData): Promise<FormState>`，`type FormState = { status: "idle" | "success" | "error" | "invalid"; errors?: ...; values?: ... }`；spam → `success`（不寄）；invalid → 回傳錯誤與原值；send 失敗 → `error`。
- 表單欄位與選項逐字取自規格第 4 節需求表單欄位表。成功訊息見 Global Constraints；失敗訊息「送出失敗了，可以直接寄信到 j606888@gmail.com 或用 LINE 找我。」

外觀：聯絡區是「終點站」站牌——標題、表單（欄位像站務表單，標籤在上、粗線框、焦點黃色外框）、右側（手機在下）Email／IG／LINE 站牌。`id="contact"`。

- [ ] **Step 1: 寫失敗測試**：
  - `schema.test.ts`：全空 → 三個必填錯誤；只填空白 → 同上；`email="a@"` → 格式錯；5001 字 → 太長；`budget="100萬"` 被丟棄；正確資料 → ok 且已 trim；honeypot 有值 → `isSpam` true。
  - `send.test.ts`（注入 `fetchImpl`）：log 模式不呼叫 fetch 回 ok；resend 模式送出的 body 含 `to`、`reply_to`、主旨格式；缺 key 回 false 且不呼叫 fetch；fetch 回 500 → false；fetch 拋錯 → false。
- [ ] **Step 2:** `yarn test` → FAIL。
- [ ] **Step 3:** 實作 schema、send、action、表單元件（`useActionState`；pending 時按鈕 disabled 並顯示「送出中…」；錯誤用 `aria-describedby` 與 `aria-invalid`；成功後表單換成成功訊息）。
- [ ] **Step 4:** 全套測試通過。CDP（`INQUIRY_TRANSPORT=log next start`）：空白送出 → 三個錯誤且焦點移到第一個錯誤欄位；正確填寫 → 顯示成功訊息全文；honeypot 被填 → 成功訊息且 server log 無寄信；320/375 無水平捲動。
- [ ] **Step 5:** 開通 Resend 後：`vercel env pull --yes`，`INQUIRY_TRANSPORT=resend` 本機送一筆測試，請丁丁確認 j606888@gmail.com 有收到（這是對外寄信，送前先問）。
- [ ] **Step 6:** Commit：`feat: inquiry form via Resend`

## Task 7：`/about` 關於我

**Files:**
- Create: `src/app/about/page.tsx`、`src/features/About/index.tsx`；Modify: `tests/build/identity.test.ts`

內容：規格「關於我」兩段（「李彥增（Lee）」→「李彥增（丁丁）」），語氣較正式；照片位（沒照片時「丁」字站名縮寫牌，`data-photo-placeholder`）；下方連到 `/projects` 與 `/#contact`。metadata `title: "關於我"`、description 用第一段首句。

- [ ] **Step 1: 寫失敗測試**：`/about` 存在、`<title>關於我｜李彥增（丁丁）</title>`、兩段全文（含「李彥增（丁丁）」）、`data-photo-placeholder`、連到 `/#contact`。
- [ ] **Step 2:** build → FAIL。**Step 3:** 實作。**Step 4:** 全套通過；CDP 320/1280 無水平捲動。
- [ ] **Step 5:** Commit：`feat: about page`

## Task 8：作品列表與詳情頁換上新世界

**Files:**
- Modify: `src/components/ProjectCard.tsx`、`ProjectCover.tsx`、`src/features/Projects/*`、`src/features/ProjectDetail/index.tsx`、`src/app/projects/page.tsx`
- Modify: `tests/build/project-detail.test.ts`、`projects-list.test.ts`

變更：
- 篩選分頁 = 路線圖圖例（每個類型一個路線色圓點＋名稱；選取中為轉乘環記號），「全部」為深色站牌。
- 卡片 = 站名牌：左側路線色條（多類型時並排細條）、標題用 Noto Sans TC 900、無陰影無漸層；占位圖改為深色站牌上的作品名（`aria-hidden="true"`，PR 2 minor）。
- `/projects` 卡片標題改 `h2`（PR 2 minor）；`ProjectCard` 圖片 `sizes` 改 `(min-width: 1280px) 620px, (min-width: 768px) 50vw, 100vw`（PR 2 minor）。
- 詳情頁：頂部站牌（類型路線色、標題、副標）、notice 用黃底黑字警示牌、區塊間固定節奏；底部 CTA 區加 `data-cta`，測試改斷言 `data-cta` 內的連結（PR 2 minor）；`client.public === false` 時不顯示客戶（PR 2 minor）。
- [ ] **Step 1: 寫失敗測試**：`data-cta` 斷言；占位圖 `aria-hidden="true"`；`/projects` 卡片標題為 `<h2`；資料測試加一筆 `client.public=false` 的渲染單元測試不可行時，改在 `ProjectDetail` 抽出 `visibleClient(project)` 純函式並單元測試。
- [ ] **Step 2:** FAIL。**Step 3:** 實作。**Step 4:** 全套通過（含 PR 2 全部 build 測試）；CDP 320/375 無水平捲動、分頁單行。
- [ ] **Step 5:** Commit：`feat: projects pages in the station world`

## Task 9：收尾——impeccable finish 與 code review

- [ ] **Step 1:** `yarn tsc --noEmit && yarn lint && yarn test && yarn build && yarn test:build` 全過。
- [ ] **Step 2:** `.claude/skills/impeccable/scripts/impeccable detect --json src` 一次；修機械性問題，其他交給 reviewer。
- [ ] **Step 3:** 擷取 `.impeccable/review/desktop.png`（1440 寬全頁）、`mobile.png`（390 寬全頁），用 CDP `Emulation.setDeviceMetricsOverride` + `Page.captureScreenshot`，先等 RouteLine 畫完或 emulate reduce；開檔確認內容正確。另擷 `/projects`、`/projects/sd-event`、`/about` 的桌機與手機。
- [ ] **Step 4:** 派 `impeccable-finish-reviewer`（全新 context），輸入：原始需求、使用者的回答、artifact 路徑、截圖路徑、direction contract、hook findings、craft-floor 路徑、code-led（無 comp）。依 disposition 處理（fix 一批 → 重擷 → verdict）。
- [ ] **Step 5:** 派 `impeccable-documenter` 產出 `DESIGN.md` 與 `.impeccable/design.json`。
- [ ] **Step 6:** superpowers 的整支分支 code review（executing-plans Final Review）；Critical／Important 用 TDD 修。
- [ ] **Step 7:** 依使用者指示合併。
