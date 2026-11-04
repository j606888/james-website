# PR 1：基礎整理 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 把現有單頁網站整理成可以繼續擴充的基礎：TypeScript、`next/image`、移除過時內容與手機號碼、Navbar CTA、Hero 按鈕真連結、新的 metadata 描述；視覺除這些修改外與現在一致。

**Architecture:** 不新增路由、不改版面。逐檔 `.js → .tsx` 遷移，在既有元件內原地修改。專案沒有測試框架，PR 1 也不引入；每個 task 的「測試」是對 `yarn build` 產出的靜態 HTML（`.next/server/app/index.html`）做斷言，加上 `tsc` / `lint`。

**Tech Stack:** Next.js 15.5.3 App Router、React 19.1、Tailwind v4、motion、react-icons、yarn 1.22、Node 24。

**Spec:** Notion「給 Cursor 的實作說明」第 1、5、7 節（PR 1）；上層頁面「個人接案網站改版規劃」。本地副本：`/private/tmp/claude-501/-Users-dingding-projects-james-website/f01a7945-e3c9-4711-bfb2-60d9fb9cb268/scratchpad/notion-cursor.md`

## Global Constraints

- 網址維持 `https://hello-world.j606888.com`；部署維持 Vercel；保留 `@vercel/analytics`（`layout` 裡的 `<Analytics />` 不能動）。
- 數字原則：所有數字都必須來自作品資料，不自行補數字。
- 頁面上不能出現手機號碼 `0968313044`、`tel:` 連結、`Danceloop`。
- 舊作品名「晉弘實業」一律改為「晉宏實業」（🟡 待 Lee 確認，先用此預設）。
- 保留 `@/*` → `./src/*` 路徑別名。
- 驗收：`yarn build` 與 `yarn lint` 通過；首頁視覺與現在一致（除本 PR 的修改）；Hero、Navbar 按鈕都能點到正確位置。
- 不在 PR 1 做：Hero 標題/副標文案、`/projects`、`/about`、Email、表單、OG/sitemap/robots/JSON-LD（屬 PR 2–4）。
- 工作分支：`pr1-foundation`（從 `main` 開）。

## Review Focus

1. **Sticky Navbar 蓋住錨點標題**：點 `/#contact` 後「與我聯絡」標題不能被 72px 的 Navbar 擋住 → Task 4 給 `#contact` 加 `scroll-mt-[80px]`，並在手動檢查中確認。
2. **手機寬度 375px**：Navbar 的 logo + CTA、Hero 兩顆變長的按鈕，都不能產生水平捲動或文字溢出 → Task 4 的手動檢查用 375px 視窗。
3. **`prefers-reduced-motion`**：使用者關閉動態時錨點跳轉不可平滑捲動 → Task 4 的 CSS 用 media query 包住，並斷言 CSS 內容。
4. **外部連結可用鍵盤操作、開新分頁且安全**：Contact 從 `div onClick` 改為 `<a target="_blank" rel="noopener noreferrer">` → Task 2 斷言 HTML 中 LINE/IG 連結帶這兩個屬性。
5. **`next/image` 改變作品圖比例或造成版面位移**：作品卡圖片仍要填滿容器、`object-cover`，且有 `width/height` → Task 3 斷言輸出的 `<img>` 帶 `width="909" height="600"`，並手動比對桌機/手機截圖。

---

## Task 0：開分支、建立基準

- [ ] **Step 1:** `git switch -c pr1-foundation`
- [ ] **Step 2:** `yarn install`，確認 `yarn build` 在 `main` 的狀態下可通過。
- [ ] **Step 3:** `yarn dev`，用瀏覽器在 1280px 與 375px 各截一張首頁全頁圖，存到 scratchpad（不 commit），作為之後視覺比對基準。

## Task 1：遷移 TypeScript

**Files:**
- Create: `tsconfig.json`、`next-env.d.ts`（由 `next build` 自動產生，commit 它）
- Delete: `jsconfig.json`
- Rename: `src/app/layout.js → layout.tsx`、`src/app/page.js → page.tsx`、`src/components/Marquee.js → Marquee.tsx`、`src/features/LandingPage/{index,Hero,Service,Portfolio,Contact}.js → .tsx`、`src/features/Navbar/index.js → index.tsx`
- Modify: `package.json`（devDependencies）

**Interfaces:**
- Produces: 所有元件維持原本的 default export 名稱（`Navbar`、`LandingPage`、`Hero`、`Service`、`Portfolio`、`Contact`、`Marquee`）。`RootLayout({ children }: { children: React.ReactNode })`。`Hero` 內 `scrollTo(id: string)`（Task 4 會刪掉）。

- [ ] **Step 1:** `yarn add -D typescript@^5 @types/react@^19 @types/react-dom@^19 @types/node@^24`
- [ ] **Step 2:** 用 `git mv` 改名所有檔案、刪 `jsconfig.json`；建立 Next 標準 `tsconfig.json`（`strict: true`、`moduleResolution: "bundler"`、`jsx: "preserve"`、`plugins: [{ "name": "next" }]`、`paths: { "@/*": ["./src/*"] }`、include `next-env.d.ts`, `**/*.ts`, `**/*.tsx`, `.next/types/**/*.ts`）。
- [ ] **Step 3:** 補型別直到通過：`yarn tsc --noEmit` → 預期無輸出、exit 0。只加型別，不改行為。
- [ ] **Step 4:** `yarn lint && yarn build` → 兩者皆通過。
- [ ] **Step 5:** 斷言輸出未變：
  ```bash
  node -e 'const h=require("fs").readFileSync(".next/server/app/index.html","utf8");for(const s of ["James Lee","作品集","與我聯絡","服務項目"]) if(!h.includes(s)) throw s; console.log("ok")'
  ```
  預期 `ok`。
- [ ] **Step 6:** Commit：`chore: migrate to TypeScript`

## Task 2：移除過時內容、聯絡改為連結

**Files:**
- Modify: `src/features/LandingPage/Portfolio.tsx`（刪 Danceloop 那筆；「晉弘實業 形象網站」→「晉宏實業 形象網站」）
- Modify: `src/features/LandingPage/Contact.tsx`（刪 Phone 那筆、`LuPhone` import、`tel:` 邏輯；每個卡片從 `div onClick` 改為 `<a href={url} target="_blank" rel="noopener noreferrer">`，className 不變）
- Delete: `public/port-3.jpg`、`public/sit-down.png`、`public/vercel.svg`（先 `grep -rn "sit-down\|vercel.svg" src` 確認無引用）

- [ ] **Step 1: 寫斷言（先跑，預期失敗）** — 存成 scratchpad 的 `check-task2.cjs`：
  ```js
  const h = require("fs").readFileSync(".next/server/app/index.html", "utf8");
  const bad = ["0968313044", "tel:", "Danceloop", "晉弘"].filter(s => h.includes(s));
  if (bad.length) throw new Error("still present: " + bad);
  for (const url of ["https://line.me/ti/p/jlUfHWWDkF", "https://www.instagram.com/j606888/"]) {
    const re = new RegExp(`<a[^>]*href="${url.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")}"[^>]*>`);
    const tag = (h.match(re) || [])[0];
    if (!tag || !tag.includes('target="_blank"') || !tag.includes('rel="noopener noreferrer"')) throw new Error("bad link " + url);
  }
  if (!h.includes("晉宏實業")) throw new Error("missing 晉宏實業");
  console.log("ok");
  ```
  `yarn build && node <scratchpad>/check-task2.cjs` → 預期 FAIL `still present: 0968313044,tel:,Danceloop,晉弘`。
- [ ] **Step 2:** 依 Files 修改。
- [ ] **Step 3:** `yarn tsc --noEmit && yarn lint && yarn build && node <scratchpad>/check-task2.cjs` → `ok`。
- [ ] **Step 4:** Commit：`feat: remove phone and Danceloop, make contact cards links`

## Task 3：`<img>` 改為 `next/image`

**Files:**
- Modify: `src/features/Navbar/index.tsx` — `<Image src="/logo.svg" alt="James Lee" width={126} height={17} priority className="h-[16px] w-auto md:h-[20px]" />`（原本 `src="logo.svg"` 是相對路徑，一併修正為 `/logo.svg`）
- Modify: `src/features/LandingPage/Portfolio.tsx` — `<Image src={item.image} alt={item.title} width={909} height={600} sizes="(min-width: 768px) 45vw, 100vw" className={原 className 不變} />`

- [ ] **Step 1: 寫斷言（預期失敗）** — `check-task3.cjs`：首頁 HTML 中每個 `<img>` 都要有 `width=` 與 `height=`；作品圖的 `<img>` 要含 `width="909" height="600"` 與 `/_next/image`；logo 的 `<img>` 要含 `width="126"`。
  `yarn build && node <scratchpad>/check-task3.cjs` → 預期 FAIL。
- [ ] **Step 2:** 依 Files 修改。
- [ ] **Step 3:** `yarn tsc --noEmit && yarn lint && yarn build && node <scratchpad>/check-task3.cjs && node <scratchpad>/check-task2.cjs` → 兩個都 `ok`。
- [ ] **Step 4:** `yarn dev`，375px 與 1280px 截圖和 Task 0 基準比對：作品圖比例、hover 放大效果、logo 大小一致（除了少了 Danceloop 卡片與 Phone 卡片）。
- [ ] **Step 5:** Commit：`perf: use next/image for logo and portfolio`

## Task 4：Navbar CTA 與 Hero 按鈕連結

**Files:**
- Modify: `src/features/Navbar/index.tsx` — logo 外包 `<Link href="/">`；右側加 `<Link href="/#contact">免費聊聊你的需求</Link>`，外層改 `flex items-center justify-between`。按鈕樣式沿用 Hero 主按鈕（`bg-[#FFFFFF]/90 text-black rounded-sm`），高度 `h-[36px]`、`px-3 text-sm md:text-base`、`whitespace-nowrap`。
- Modify: `src/features/LandingPage/Hero.tsx` — 刪 `scrollTo`；兩顆 `<button>` 改 `<Link>`：
  - 主：`免費聊聊你的需求` → `/#contact`
  - 次：`看看我做過什麼` → `/#portfolio`（spec 指向 `/projects`，但該路由 PR 2 才建立；PR 2 改成 `/projects`）
  - 兩顆的 `md:w-[120px]` 改為 `md:w-auto md:px-6`，避免長文字溢出；其他 class 不變。Hero 其他文字 PR 1 不動。
- Modify: `src/features/LandingPage/Contact.tsx` — 最外層加 `scroll-mt-[80px]`（與 `#portfolio` 一致）。
- Modify: `src/app/globals.css` — 加
  ```css
  @media (prefers-reduced-motion: no-preference) {
    html { scroll-behavior: smooth; }
  }
  ```
- Modify: `src/app/layout.tsx` — `<html lang="zh-TW" data-scroll-behavior="smooth">`（Next 15.5 對 CSS smooth scroll 的建議寫法，避免路由切換時也平滑捲動）。

- [ ] **Step 1: 寫斷言（預期失敗）** — `check-task4.cjs`：
  - HTML 中 `href="/#contact"` 出現至少 2 次（Navbar + Hero），且包含文字「免費聊聊你的需求」
  - `href="/#portfolio"` 存在且包含「看看我做過什麼」
  - `href="/"` 存在（logo）
  - HTML 中沒有 `與我聯繫`、`查看作品`
  - `id="contact"` 的元素 class 含 `scroll-mt-[80px]`
  - `.next/static/css/*.css` 合併內容含 `prefers-reduced-motion:no-preference` 與 `scroll-behavior:smooth`
  `yarn build && node <scratchpad>/check-task4.cjs` → 預期 FAIL。
- [ ] **Step 2:** 依 Files 修改。
- [ ] **Step 3:** `yarn tsc --noEmit && yarn lint && yarn build && node <scratchpad>/check-task4.cjs` → `ok`（並重跑 task2、task3 斷言）。
- [ ] **Step 4: 手動檢查**（`yarn dev`）：
  - 375px：Navbar 不換行、頁面沒有水平捲動；Hero 兩顆按鈕文字不溢出
  - 點 Navbar CTA、Hero 主按鈕 → 平滑捲到聯絡區，「與我聯絡」標題沒被 Navbar 擋住
  - 點 Hero 次按鈕 → 捲到作品集
  - Tab 鍵可以依序聚焦 logo、CTA、Hero 兩顆按鈕、聯絡卡片
- [ ] **Step 5:** Commit：`feat: add navbar CTA and real links for hero buttons`

## Task 5：更新 metadata

**Files:**
- Modify: `src/app/layout.tsx`

**Interfaces:**
- Produces: `export const metadata: Metadata`（`import type { Metadata } from "next"`），PR 4 會在此基礎上加 OG / Twitter。

- [ ] **Step 1: 寫斷言（預期失敗）** — `check-task5.cjs`：HTML `<title>` 為 `Lee 李彥增｜接案全端工程師`；`<meta name="description">` 的 content 等於下方 description 且不含「6年」。
- [ ] **Step 2:** metadata 改為：
  ```ts
  export const metadata: Metadata = {
    metadataBase: new URL("https://hello-world.j606888.com"),
    title: {
      default: "Lee 李彥增｜接案全端工程師",
      template: "%s | Lee 李彥增",
    },
    description:
      "台南全端工程師 Lee，用 AI 加速，用一人工作室的預算做出 App 等級的品質。App、網站、後台系統、LINE 機器人，從需求討論、設計到上線一手包辦。",
  };
  ```
  （`default` title 與 description 句子是依定位整理的初稿，spec 只固定了 template、metadataBase 與「移除 6 年」；列入 PR 描述請 Lee 審閱。）
- [ ] **Step 3:** `yarn tsc --noEmit && yarn lint && yarn build && node <scratchpad>/check-task5.cjs` → `ok`。
- [ ] **Step 4:** Commit：`feat: update site metadata`

## Task 6：整體驗收與開 PR

- [ ] **Step 1:** `yarn lint && yarn build`，依序執行 task2–5 所有斷言 → 全部 `ok`。
- [ ] **Step 2:** 375px / 1280px 截圖與 Task 0 基準比對，差異只能是：Navbar CTA、Hero 按鈕文字與寬度、少了 Danceloop 卡片、少了 Phone 卡片、晉宏實業名稱。
- [ ] **Step 3:** push 分支、開 PR。PR 描述列出：已知暫定項（Hero 次按鈕暫指 `/#portfolio`、晉宏實業待確認、metadata 文字待審閱）、Hero 的「6年開發經驗」文案留到 PR 3 改。
