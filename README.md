# 丁丁的網站

Next.js App Router，部署在 Vercel（hello-world.j606888.com）。設計基準是 `design/dingding-homepage.html`。

```bash
yarn dev        # http://localhost:3055
yarn test       # 內容、照片規格、字型涵蓋範圍、SEO
yarn build
```

## 改內容

- 首頁文案：`src/content/site.ts`
- 作品：`src/content/works.ts`（「成果」只放真實資訊，沒有就留空陣列，頁面會顯示「待補」）
- **改了任何中文字之後要跑 `yarn fonts`**，重新切字型子集（測試會抓漏）。

## 加照片

原圖放 `assets/`，跑 `yarn images` 會轉成 WebP（最寬 1600px、200KB 以內）放到 `public/`：

| 原圖 | 產出 | 比例 |
|---|---|---|
| `assets/work/<slug>.jpg` | `public/work/<slug>/card.webp`、`hero.webp` | 4:3、16:9 |
| `assets/work/<slug>-detail-1.jpg`、`-detail-2.jpg` | `public/work/<slug>/detail-1.webp`… | 4:3 |
| `assets/me.jpg` | `public/me.webp` | 4:5 |

產生後到 `src/content/works.ts` 的 `images` 填上路徑；個人照填 `src/content/site.ts` 的 `ABOUT.photo`。

## 結構

- `src/styles/design.css`：設計檔的 CSS 原樣搬過來；`additions.css` 是補上的狀態。
- `src/features/hero/scene.ts`：首頁 3D（shader 與參數照搬設計檔）。`?blob=a1`／`?blob=a4` 指定變形蟲。
- 作品內頁 `/work/<slug>`：從首頁點卡片時以 `src/app/@modal` 蓋在首頁上，直接開網址時是獨立頁面。
- 舊網址 `/projects`、`/projects/<slug>`、`/about` 在 `next.config.mjs` 轉址。
