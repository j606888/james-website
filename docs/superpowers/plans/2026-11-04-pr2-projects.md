# PR 2：作品資料與頁面 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 把作品寫成一份型別化資料檔，新增 `/projects` 列表（可依類型篩選）與 `/projects/[slug]` 詳情頁，首頁精選作品改讀資料檔。

**Architecture:** `src/data/projects.ts` 放 schema 與 8 件作品（規格第 3 節原文）；`src/lib/projects.ts` 放純函式（篩選、相鄰作品、精選）。頁面都是靜態產生：列表頁的篩選在 client 端讀 `?type=`，伺服器輸出的 HTML 是「全部」；詳情頁用 `generateStaticParams` + `dynamicParams = false`。Navbar 與頁尾移進 root layout，讓新頁面共用。

**Tech Stack:** Next.js 15.5.3 App Router、React 19.1、TypeScript（strict）、Tailwind v4、vitest（本 PR 新增）、yarn 1.22。

**Spec:** `docs/superpowers/specs/2026-11-04-cursor-implementation-spec.md`（Notion「給 Cursor 的實作說明」快照）第 2、3、6、7 節；作品資料在該檔第 33–289 行。

## Global Constraints

- 數字原則：所有數字都必須來自作品資料，不自行補數字或寫「XX+ 客戶」之類的估計。
- 作品資料逐字取自規格第 3 節，不改寫（唯一變更見 Task 1 的 images）。
- `year: null` 時不顯示年份，不要猜。
- `images: []` 時顯示占位圖，不能破版。
- `notice` 要正確顯示（十二街、SD Event）。
- 視覺沿用現有深色風格：標題 `#F2F2F2`、內文 `#C2C2C2` / `#A1A1A1`、卡片漸層 `linear-gradient(99deg,#232323_9.67%,#161616_84.56%)`、強調色 `#FB923C`、容器 `max-w-[1280px] px-5`。全面視覺改版屬 PR 3，不在本 PR。
- 外部連結：`target="_blank" rel="noopener noreferrer"`。
- 驗收（規格第 7 節 PR 2）：8 件作品都有詳情頁；篩選正確；images 為空時顯示占位圖不破版；notice 有正確顯示；所有數字與規格一致；`yarn build`、`yarn lint` 通過。
- 不在本 PR：OG / generateMetadata 的圖片、sitemap、JSON-LD（PR 4）；`/about`、首頁新區塊、表單（PR 3）。
- 工作分支：`pr2-projects`。

## Review Focus

1. **`?type=` 是未知值、大小寫不同或重複參數**（`?type=foo`、`?type=APP`、`?type=app&type=web`）→ 顯示「全部」且「全部」分頁為選取狀態，不會壞掉 → Task 2 的 `parseProjectType` 單元測試涵蓋。
2. **不存在的 slug**（`/projects/nope`）→ 回 404 頁，不是 500 或空白頁 → Task 5 的 build 測試對 server 發請求並斷言 404。
3. **選填欄位缺漏**（沒有 `client`、`year: null`、沒有 `duration`、`links: []`、沒有 `testimonials`）→ 對應區塊整段隱藏，頁面上不出現 `null` / `undefined` / 空標題 → Task 5 的 build 測試對 `claude-office` 頁斷言。
4. **篩選後分享網址或重新整理**：直接開 `/projects?type=app` 只顯示 App，切換分頁會更新網址、不跳回頁首，瀏覽器上一頁回到前一個篩選 → Task 4 的手動 CDP 檢查。
5. **手機 375px**：列表卡片、詳情頁的技術標籤與連結按鈕不造成水平捲動，按鈕文字不換行溢出 → Task 4、5 的手動 CDP 檢查（量 `scrollWidth` 與 Range 行數，延用 PR 1 review 的教訓）。

---

## Task 1：vitest 與作品資料檔

**Files:**
- Create: `vitest.config.ts`、`src/data/projects.ts`、`src/data/projects.test.ts`
- Move: `public/port-1.jpg → public/projects/eagletrade/cover.jpg`、`public/port-2.jpg → public/projects/jinnhorng/cover.jpg`（`git mv`；首頁現有圖片在 Task 6 改讀資料前會暫時失效，所以 Task 1 同時把 `Portfolio.tsx` 的 `image` 路徑改成新路徑）
- Modify: `package.json`（`"test": "vitest run src"`、`"test:build": "vitest run tests/build"`）、`src/features/LandingPage/Portfolio.tsx`（只改兩個 image 路徑）

**Interfaces:**
- Produces（`src/data/projects.ts`）：`ProjectType`、`Project`（與規格第 3 節 schema 完全相同）、`projects: Project[]`、`PROJECT_TYPE_LABELS: Record<ProjectType, string>` = `{ website: "網站", app: "App", system: "系統", "side-project": "Side project" }`、`PROJECT_TYPES: ProjectType[]` = `["website", "app", "system", "side-project"]`（篩選分頁順序）。

- [ ] **Step 1:** `yarn add -D vitest@^3`；`vitest.config.ts` 設 `resolve.alias` `@` → `./src`、`test.environment: "node"`。
- [ ] **Step 2: 寫失敗測試** `src/data/projects.test.ts`：
  ```ts
  test("has the 8 projects from the spec in order", () => {
    expect(projects.map(p => p.slug)).toEqual(["dance-notes","eagletrade","12-street","googoocard","jinnhorng","sd-event","dance-studio-websites","claude-office"]);
    expect(projects.map(p => p.order)).toEqual([1,2,3,4,5,6,7,8]);
  });
  test("slugs are url-safe and unique", ...)          // /^[a-z0-9]+(-[a-z0-9]+)*$/，Set 大小 = 8
  test("featured defaults match spec", ...)          // featured slugs = dance-notes, eagletrade, 12-street, googoocard, sd-event
  test("notices only on 12-street and sd-event", ...) // 十二街 notice 含「不是測試站」；SD Event 含「沒有串金流」
  test("numbers match the spec", ...)                // eagletrade.results 含 "462 家企業客戶使用中"；sd-event.results[0] 含 "174 人報名" 與 "入場率 86%"；sd-event.results[1] 含 "NT$80,900"
  test("claude-office lives in the AI section", ...) // section === "how-i-use-ai"
  test("temporary covers point at moved files", ...)  // eagletrade.images[0].src === "/projects/eagletrade/cover.jpg"；jinnhorng 同理；其他 6 件 images 為 []；每個 src 對應的 public 檔案存在（fs.existsSync）
  ```
- [ ] **Step 3:** `yarn test` → FAIL（`src/data/projects` 不存在）。
- [ ] **Step 4:** 建 `src/data/projects.ts`：schema 與 8 筆資料逐字複製規格第 33–289 行（含註解）。唯一變更：`eagletrade.images = [{ src: "/projects/eagletrade/cover.jpg", alt: "EagleTrade 後台畫面" }]`、`jinnhorng.images = [{ src: "/projects/jinnhorng/cover.jpg", alt: "晉宏實業形象網站首頁" }]`。加上 `PROJECT_TYPE_LABELS`、`PROJECT_TYPES`。搬移圖片、改 `Portfolio.tsx` 兩個路徑。
- [ ] **Step 5:** `yarn test && yarn tsc --noEmit && yarn lint && yarn build` → 全部通過。
- [ ] **Step 6:** Commit：`feat: add typed project data`

## Task 2：作品查詢函式

**Files:**
- Create: `src/lib/projects.ts`、`src/lib/projects.test.ts`

**Interfaces:**
- Consumes: Task 1 的 `Project`、`ProjectType`、`projects`、`PROJECT_TYPES`。
- Produces:
  - `type ProjectFilter = ProjectType | "all"`
  - `parseProjectType(value: string | string[] | null | undefined): ProjectFilter` — 只接受 `PROJECT_TYPES` 中的完全相符字串；陣列取第一個；其他一律 `"all"`。
  - `filterProjects(list: Project[], filter: ProjectFilter): Project[]` — 依 `order` 排序。
  - `getProjectBySlug(slug: string): Project | undefined`
  - `getAdjacentProjects(slug: string): { prev: Project | null; next: Project | null }` — 依 `order`，頭尾不循環。
  - `getFeaturedProjects(): Project[]` — `featured` 為 true，依 `order`。

- [ ] **Step 1: 寫失敗測試**：
  ```ts
  test("parseProjectType accepts known types only", () => {
    expect(parseProjectType("app")).toBe("app");
    for (const v of [null, undefined, "", "foo", "APP", "all"]) expect(parseProjectType(v)).toBe("all");
    expect(parseProjectType(["system", "app"])).toBe("system");
  });
  test("filterProjects by type", () => {
    const slugs = (f: ProjectFilter) => filterProjects(projects, f).map(p => p.slug);
    expect(slugs("all")).toHaveLength(8);
    expect(slugs("app")).toEqual(["dance-notes"]);
    expect(slugs("website")).toEqual(["12-street","jinnhorng","dance-studio-websites"]);
    expect(slugs("system")).toEqual(["eagletrade","12-street","googoocard","sd-event"]);
    expect(slugs("side-project")).toEqual(["dance-notes","googoocard","sd-event","claude-office"]);
  });
  test("getAdjacentProjects has no wrap-around", () => {
    expect(getAdjacentProjects("dance-notes")).toMatchObject({ prev: null, next: { slug: "eagletrade" } });
    expect(getAdjacentProjects("claude-office")).toMatchObject({ prev: { slug: "dance-studio-websites" }, next: null });
  });
  test("getFeaturedProjects", ...) // slugs = dance-notes, eagletrade, 12-street, googoocard, sd-event
  test("getProjectBySlug unknown → undefined", ...)
  ```
- [ ] **Step 2:** `yarn test` → FAIL（模組不存在）。
- [ ] **Step 3:** 實作 `src/lib/projects.ts`。
- [ ] **Step 4:** `yarn test` → 全部通過。
- [ ] **Step 5:** Commit：`feat: add project query helpers`

## Task 3：共用版型與 build 測試骨架

**Files:**
- Create: `src/components/SiteFooter.tsx`（從 `LandingPage/index.tsx` 搬出 copyright 那段，文字不變）、`tests/build/helpers.ts`、`tests/build/shell.test.ts`
- Modify: `src/app/layout.tsx`（`<body>` 內依序 `<Navbar />`、`{children}`、`<SiteFooter />`、`<Analytics />`）、`src/app/page.tsx`（只回傳 `<LandingPage />`，移除 `"use client"` 與 `bg-black` 外層；背景已由 `globals.css` 的 `body` 提供）、`src/components/Marquee.tsx`（檔頭加 `"use client"`，因為它用 `motion`，page 不再是 client component）、`src/features/LandingPage/index.tsx`（移除頁尾）、`src/features/Navbar/index.tsx`（logo 與 CTA 之間加 `作品` → `/projects`、`服務` → `/#services`，`hidden md:flex`）、`src/features/LandingPage/Service.tsx`（最外層加 `id="services"` 與 `scroll-mt-[80px]`）、`src/features/LandingPage/Hero.tsx`（次按鈕 `href` 改 `/projects`）

**Interfaces:**
- Produces（`tests/build/helpers.ts`）：`readPage(route: string): string`（讀 `.next/server/app/<route>.html`，`/` → `index.html`）、`startServer(): Promise<{ url: string; stop: () => Promise<void> }>`（在固定埠 `3199` 跑 `next start`，輪詢到可連線才 resolve）。測試檔用 `import { test, expect } from "vitest"`，不開 globals。

- [ ] **Step 1: 寫失敗測試** `tests/build/shell.test.ts`（前提：已 `yarn build`）：
  - 首頁 HTML 含 `href="/projects"`（Navbar「作品」與 Hero「看看我做過什麼」都在）、`href="/#services"`、`id="services"`、`Copyright ©` 只出現一次。
  - Hero 次按鈕：含「看看我做過什麼」的 `<a>` 其 `href="/projects"`。
- [ ] **Step 2:** `yarn build && yarn test:build` → FAIL。
- [ ] **Step 3:** 依 Files 修改。
- [ ] **Step 4:** `yarn tsc --noEmit && yarn lint && yarn test && yarn build && yarn test:build` → 全部通過。
- [ ] **Step 5:** 手動：1280px 首頁截圖與 `main` 比對，差異只有 Navbar 兩個連結。375px Navbar 只看到 logo 與 CTA（手機選單屬 PR 3，因為「關於我」也在那時加入）。
- [ ] **Step 6:** Commit：`feat: share navbar and footer across pages`

## Task 4：作品卡片與 `/projects` 列表頁

**Files:**
- Create: `src/components/ProjectCover.tsx`、`src/components/ProjectCard.tsx`、`src/features/Projects/ProjectsBrowser.tsx`、`src/app/projects/page.tsx`、`tests/build/projects-list.test.ts`

**Interfaces:**
- Consumes: Task 1 `Project`、`PROJECT_TYPES`、`PROJECT_TYPE_LABELS`；Task 2 `filterProjects`、`parseProjectType`。
- Produces:
  - `ProjectCover({ project, sizes, priority? }: { project: Project; sizes: string; priority?: boolean })` — 有圖：`next/image` `fill` + `object-cover`；沒圖：同尺寸的占位區塊（`#232323→#161616` 漸層、置中顯示 `project.title`、`data-placeholder="true"`、`aria-hidden` 不需要，因為文字就是標題）。外層固定 `aspect-[909/600] rounded-[10px] overflow-hidden relative`。
  - `ProjectCard({ project }: { project: Project })` — 整張卡片是一個 `<Link href={`/projects/${slug}`}>`，內含 `ProjectCover`、類型標籤（`PROJECT_TYPE_LABELS`）、`title`、`subtitle`、`summary`。
  - `ProjectsBrowser({ projects }: { projects: Project[] })` — `"use client"`，用 `useSearchParams` + `parseProjectType` 決定目前篩選；分頁按鈕：全部 + `PROJECT_TYPES`，用 `<Link href={type === "all" ? "/projects" : `/projects?type=${type}`} scroll={false}>`，選取中的加 `aria-current="page"`；格線 `grid gap-6 md:grid-cols-2`。
  - `src/app/projects/page.tsx`：`export const metadata = { title: "作品集", description: "Lee 做過的網站、App、後台系統與 side project。" }`；標題區（`作品集` / `接案 & Side Project`，沿用首頁 Portfolio 標題樣式）；`<Suspense fallback={<ProjectGrid … all projects />}>` 包住 `ProjectsBrowser`，讓靜態 HTML 就有全部 8 件。

- [ ] **Step 1: 寫失敗測試** `tests/build/projects-list.test.ts`：
  - `readPage("projects")` 含 8 個不同的 `href="/projects/<slug>"`。
  - 含 5 個篩選連結：`href="/projects"`（全部）與 `?type=website|app|system|side-project`，文字分別是「全部、網站、App、系統、Side project」。
  - `<title>` 為 `作品集 | Lee 李彥增`。
  - 至少 6 個 `data-placeholder="true"`（images 為空的作品數）。
- [ ] **Step 2:** `yarn build && yarn test:build` → FAIL。
- [ ] **Step 3:** 實作。
- [ ] **Step 4:** `yarn tsc --noEmit && yarn lint && yarn test && yarn build && yarn test:build` → 全部通過。
- [ ] **Step 5: 手動 CDP 檢查**（`next start` + headless Chrome，腳本放 plan workspace）：
  - 開 `/projects?type=app` → 只看到 1 張卡片且「App」有 `aria-current`；`?type=foo` → 8 張、「全部」選取。
  - 點「系統」→ 網址變 `?type=system`、`scrollY` 不變、4 張卡片；`history.back()` → 回到前一個篩選。
  - 375 / 360 / 320px：`scrollWidth === clientWidth`；篩選分頁用 Range 行數檢查每個標籤一行（放不下時分頁列可以換行或水平捲動，但頁面本身不可水平捲動）。
- [ ] **Step 6:** Commit：`feat: add projects list page with type filter`

## Task 5：`/projects/[slug]` 詳情頁

**Files:**
- Create: `src/app/projects/[slug]/page.tsx`、`src/features/ProjectDetail/index.tsx`、`tests/build/project-detail.test.ts`

**Interfaces:**
- Consumes: Task 2 `getProjectBySlug`、`getAdjacentProjects`；Task 4 `ProjectCover`；Task 1 `PROJECT_TYPE_LABELS`。
- Produces: `generateStaticParams()` 回傳 8 個 `{ slug }`；`export const dynamicParams = false`；`generateMetadata({ params })` 回傳 `{ title: project.title, description: project.summary }`（Next 15：`params` 是 Promise，要 `await`）；找不到時 `notFound()`。

版面順序（每個區塊在資料缺漏時整段不渲染）：
1. 返回連結「← 所有作品」→ `/projects`
2. 類型標籤、`title`、`subtitle`
3. `notice`（有才顯示；`#FB923C` 左邊框的提示框）
4. 資訊列：客戶（有 `client.url` 就是外部連結）、年份（`year` 非 null）、時程（`duration`）
5. `ProjectCover`（`priority`）+ 其餘 `images`（`images.slice(1)`）
6. 區塊標題與內容：`我負責什麼`（role）、`遇到的問題`（problem）、`怎麼解決`（solution 條列）、`使用技術`（tech 標籤）、`成果`（results 條列）、`使用者怎麼說`（testimonials，`<blockquote>` + `— author`）、`相關連結`（links，外部連結按鈕）
7. 底部 CTA 區：「免費聊聊你的需求」→ `/#contact`
8. 上一件 / 下一件（`getAdjacentProjects`，null 那側不渲染）

- [ ] **Step 1: 寫失敗測試** `tests/build/project-detail.test.ts`：
  - 8 個 slug 各自 `readPage("projects/<slug>")` 存在，`<title>` 為 `<project.title> | Lee 李彥增`。
  - `12-street` 頁含 notice 全文；`sd-event` 頁含 notice 全文；`dance-notes` 頁不含 notice 框（用 `data-notice` 屬性判斷）。
  - `sd-event` 頁含 `174 人報名`、`NT$80,900`；`eagletrade` 頁含 `462 家企業客戶使用中`、外部連結 `https://matthewpi.com/` 帶 `rel="noopener noreferrer"`。
  - `claude-office` 頁：不含 `>null<`、`undefined`、`年份`、`時程`、`相關連結`、`客戶`、`使用者怎麼說`；上一件/下一件區只有一個連結，指向 `/projects/dance-studio-websites`（用 `data-adjacent="prev|next"` 判斷）。
  - `dance-notes` 頁：含兩則 testimonial 全文；上一件/下一件區只有 `data-adjacent="next"`，指向 `/projects/eagletrade`。
  - 每頁含 `href="/#contact"` 的「免費聊聊你的需求」與 `href="/projects"` 的返回連結。
  - `startServer()` 後 `fetch(url + "/projects/nope")` 的 `status === 404`。
- [ ] **Step 2:** `yarn build && yarn test:build` → FAIL。
- [ ] **Step 3:** 實作。
- [ ] **Step 4:** `yarn tsc --noEmit && yarn lint && yarn test && yarn build && yarn test:build` → 全部通過。
- [ ] **Step 5: 手動 CDP 檢查**：`dance-notes`、`eagletrade`、`claude-office` 三頁在 375 / 1280px 截圖；375 / 320px `scrollWidth === clientWidth`、CTA 與連結按鈕 Range 行數為 1。
- [ ] **Step 6:** Commit：`feat: add project detail pages`

## Task 6：首頁精選作品改讀資料

**Files:**
- Modify: `src/features/LandingPage/Portfolio.tsx`（刪 `CONTENT`；改用 `getFeaturedProjects()`；保留現有卡片外觀與 `id="portfolio"`；每張卡片連到 `/projects/<slug>`，圖改用 `ProjectCover`，標題用 `title`、描述用 `summary`；列表下方加「看全部作品 →」連到 `/projects`）
- Create: `tests/build/home-portfolio.test.ts`

**Interfaces:**
- Consumes: Task 2 `getFeaturedProjects`；Task 4 `ProjectCover`。

> 規格路由表寫「精選作品（featured: true，3–4 件）」，但第 3 節資料與第 8 節「預設：練舞筆記、EagleTrade、十二街、GOOGOOCARD、SD Event」都是 5 件。以資料為準顯示 5 件；要改數量時只改資料的 `featured`。

- [ ] **Step 1: 寫失敗測試**：首頁 HTML 在 `id="portfolio"` 區塊內依序含 `href="/projects/dance-notes"`、`eagletrade`、`12-street`、`googoocard`、`sd-event`，且不含 `jinnhorng`、`claude-office`；含「看全部作品」且 `href="/projects"`；不含舊文案「馬太網路 後台網站」。
- [ ] **Step 2:** `yarn build && yarn test:build` → FAIL。
- [ ] **Step 3:** 實作。
- [ ] **Step 4:** `yarn tsc --noEmit && yarn lint && yarn test && yarn build && yarn test:build` → 全部通過。
- [ ] **Step 5:** 1280 / 375px 首頁截圖：精選卡片版面與原本一致（只是件數與內容換了），占位圖不破版。
- [ ] **Step 6:** Commit：`feat: feature projects on home from data`

## Task 7：整體驗收

- [ ] **Step 1:** `yarn tsc --noEmit && yarn lint && yarn test && yarn build && yarn test:build` → 全部通過。
- [ ] **Step 2:** 對照規格第 7 節 PR 2 驗收條件逐條勾選，結果寫進 ledger。
- [ ] **Step 3:** 最終 review（executing-plans 流程），之後依使用者選擇合併或開 PR。
