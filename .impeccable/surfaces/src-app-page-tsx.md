---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: ["src/app/about/page.tsx","src/app/projects/page.tsx","src/app/projects/[slug]/page.tsx"]
---

# 首頁與全站：接案網站

## Scope
- Mode: Persuade（首頁、/about、聯絡）；/projects 與 /projects/[slug] 沿用同一個世界，偏 Read。
- 訪客：四類潛在客戶（在地店家／傳產、個人／新創、B2B、舞蹈社群），多半手機、白天、從 IG／LINE／轉介進來。
- 行動：送出需求表單或點 IG／LINE。
- 證據：src/data/projects.ts 的作品與數字；練舞筆記兩則評價。照片之後提供。
- 必須同時傳達：做的東西真的有人在用、好溝通不會被坑、用 AI 做得快又完整、懂使用者做得好用。
- 不能像：大公司官網、工程師作品集（黑底、程式碼、終端機）。

## Direction contract

THESIS: 把接案當成一條捷運路線：你的點子是起站、上線是終點，丁丁是帶你過去的那條線。拒絕「大頭照＋三張服務卡片＋作品格線」的接案範本，也拒絕黑底程式碼的工程師作品集。

OWN-WORLD: 白天的站體：冷白琺瑯底 #F3F5F4、站牌深色板 #15181B 上白字；四條路線色＝作品類型（網站 紅 #E3002C、App 藍 #0070BD、系統 綠 #008659、Side project 黃 #F8B61C），只在路線、站點與類型標示出現。粗黑體中文站名（Noto Sans TC 800）配小號英文／數字副標（Overpass，公路標誌字）。圓角極小的站牌板、粗路線條、站點圓圈、轉乘環、方向箭頭；不用卡片陰影、不用漸層、不用玻璃。

STORY: 一進站就看懂：這是丁丁、他把點子做成能用的東西；沿著路線看到合作七站（免費諮詢→需求討論→報價→設計→開發→驗收上線→保固），每一站寫清楚不會被坑；路過的作品站牌都掛著真實數字與出處；最後在「免費聊聊你的需求」那站下車，填表或點 IG／LINE。

FIRST VIEWPORT: 上方是站體頂部的深色導覽板（左「丁丁」站名、中「作品／服務／關於我」、右黃底「免費聊聊你的需求」）。主體是一塊大站牌：左側超大中文「有點子嗎？我幫你把它做出來。」與副標；下方橫跨全寬一條粗路線，起站「你的點子」→七個流程站→終點「上線」，第一站的站名牌就是主按鈕「免費聊聊你的需求」，旁邊次按鈕「看看我做過什麼」。右側預留丁丁照片位（沒照片時是站名縮寫牌），手機上路線改直向。

FORM: 台灣捷運／公路導視系統（站牌、路線圖、轉乘環）。在我的 7 個候選中排第 4（依共鳴排序）。seed:7dcdd8706f5f404b。Signature interaction：唯一的動態是路線一筆依序畫出——捲動時路線畫到目前所在的站，站點由空心圈變實心、目前位置是轉乘環；prefers-reduced-motion 時直接顯示完成狀態。Raises：狀態用記號不用顏色（cutting-bench）；每個數字標出處作品（provenance）；不用卡片盒子，內容印在連續板面上（ebru）；區塊間固定深間距一套節奏（cloud-quarry）；路線一筆畫為唯一動態（blackbook）。

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Memorable moment
捲到合作流程時，路線一路畫到「驗收上線」，站點一個個亮起。

## Route adaptations（finish review 後補記）
- Hero 桌機路線：起站牌＝主按鈕「免費聊聊你的需求」（站碼 D00），接著合作流程七站 D01–D07；「驗收上線」是終點站記號（＝合約的終點「上線」），「保固」以虛線接在終點之後，表示上線後的保固期。合約寫的「起站→七站→終點上線」合併為八站，避免「驗收上線」與「上線」重複。
- Hero 手機路線：只畫三站（起站牌→「合作流程 7 站」連到 #process→上線），讓手機首屏在一個畫面內看得到主按鈕；完整七站在合作流程區。
- 作品站碼：主要類型的路線代號（W 網站、A App、S 系統、P Side project）＋作品順序，例如 A01。

## Unresolved
- 丁丁照片未到（先用站名縮寫牌）。
- 各作品截圖未到（沿用 PR 2 占位圖，改成站牌風格）。
- 台南沒有捷運：語彙偏高捷／公路，避免台北專屬元素（例如不用北捷線名）。
