---
name: 丁丁｜台南接案工程師
description: 白天的捷運站體：冷白琺瑯底、深色站牌板、四條路線色標示作品類型，一條路線帶客戶從點子到上線。
colors:
  ground: "#f3f5f4"
  plate: "#ffffff"
  board: "#15181b"
  board-soft: "#2a2f33"
  ink: "#15181b"
  ink-muted: "#4a5258"
  on-board: "#ffffff"
  on-board-muted: "#b9c0c4"
  cta: "#f8b61c"
  line-website: "#e3002c"
  line-app: "#0070bd"
  line-system: "#008659"
  line-side: "#f8b61c"
typography:
  display:
    fontFamily: "Noto Sans TC, Overpass, PingFang TC, Microsoft JhengHei, sans-serif"
    fontSize: "84px"
    fontWeight: 900
    lineHeight: 1.08
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Noto Sans TC, Overpass, PingFang TC, Microsoft JhengHei, sans-serif"
    fontSize: "60px"
    fontWeight: 900
    lineHeight: 1
  title:
    fontFamily: "Noto Sans TC, Overpass, PingFang TC, Microsoft JhengHei, sans-serif"
    fontSize: "40px"
    fontWeight: 900
    lineHeight: 1.25
  station:
    fontFamily: "Noto Sans TC, Overpass, PingFang TC, Microsoft JhengHei, sans-serif"
    fontSize: "28px"
    fontWeight: 900
    lineHeight: 1.375
  body:
    fontFamily: "Noto Sans TC, Overpass, PingFang TC, Microsoft JhengHei, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.625
  figure:
    fontFamily: "Overpass, Noto Sans TC, sans-serif"
    fontSize: "64px"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.02em"
  code:
    fontFamily: "Overpass, Noto Sans TC, sans-serif"
    fontSize: "18px"
    fontWeight: 800
    lineHeight: 1
  label:
    fontFamily: "Overpass, Noto Sans TC, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.18em"
rounded:
  control: "3px"
  plate: "4px"
  board: "6px"
  full: "9999px"
spacing:
  gutter-sm: "16px"
  gutter-md: "20px"
  stack: "40px"
  stack-md: "56px"
  section: "80px"
  section-md: "112px"
  container: "1280px"
components:
  button-cta:
    backgroundColor: "{colors.cta}"
    textColor: "{colors.board}"
    rounded: "{rounded.control}"
    padding: "0 32px"
    height: "56px"
  button-secondary:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 16px"
    height: "44px"
  button-secondary-hover:
    backgroundColor: "{colors.board}"
    textColor: "{colors.on-board}"
  button-board:
    backgroundColor: "{colors.board}"
    textColor: "{colors.on-board}"
    rounded: "{rounded.control}"
    padding: "0 20px"
    height: "48px"
  button-board-hover:
    backgroundColor: "{colors.board-soft}"
  station-code:
    backgroundColor: "{colors.line-app}"
    textColor: "{colors.on-board}"
    typography: "{typography.code}"
    rounded: "{rounded.plate}"
    padding: "0 8px"
    height: "36px"
  input-field:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "12px"
  nav-bar:
    backgroundColor: "{colors.board}"
    textColor: "{colors.on-board}"
    height: "72px"
  filter-chip:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 16px"
    height: "44px"
  filter-chip-selected:
    backgroundColor: "{colors.board}"
    textColor: "{colors.on-board}"
---

# Design System: 丁丁｜台南接案工程師

## Overview

**Creative North Star: "白天的站體"**

整個網站是一座白天的捷運／公路站體，借的是高捷與公路導視的語彙，不是北捷。底是冷白琺瑯，資訊印在深色站牌板上，導覽列是站體頂部那塊深色板。合作流程是一條路線：點子是起站、上線是終點。內容直接印在連續的板面上，用粗橫線與細分隔線切段，不裝進一張張卡片。

密度偏低、字很大、對比很硬。中文用最粗的黑體當站名，英文和數字用公路標誌字 Overpass 當副標與站碼，整體像一塊雙語站牌。顏色極度節制：板面只有琺瑯白、站牌黑、一個黃色行動色；四條路線色只用來標示作品類型。全站唯一的動態是路線依捲動一筆畫出。

刻意拒絕的：卡片陰影、漸層、毛玻璃、黑底程式碼的工程師作品集語彙，以及「大頭照＋三張服務卡片＋作品格線」的接案範本。

**Key Characteristics:**
- 冷白琺瑯底＋深色站牌板，兩種板面交替成全站節奏。
- 四條路線色＝四種作品類型，只出現在路線、站點、站碼與類型圓點。
- 黃色是唯一的行動色：主按鈕、起站牌、出口牌、焦點框。
- 站碼系統：作品用 W／A／S／P＋順序，合作流程用 D00–D07。
- 狀態用形狀表達，不靠顏色。
- 完全扁平：無陰影、無漸層、無玻璃；層次靠板面顏色與粗框線。

## Colors

琺瑯白與站牌黑撐起全站，一個導視黃負責行動，四條路線色只負責分類。

### Primary
- **導視黃 Wayfinding Yellow**（`cta`）：主按鈕「免費聊聊你的需求」、Hero 起站牌、服務的「出口」牌、全站 `:focus-visible` 外框與反白選取、深色板上的成績數字與作品連結。黃底上的字一律用站牌黑，不用白字。

### Secondary（路線色＝作品類型）
- **網站紅 Website Line**（`line-website`）：網站類作品（W）。
- **App 藍 App Line**（`line-app`）：App 類作品（A）。
- **系統綠 System Line**（`line-system`）：後台／系統類作品（S）。
- **Side project 黃 Side Line**（`line-side`）：Side project（P）。與 `cta` 同值，黃底站碼上同樣用站牌黑字。

### Neutral
- **琺瑯白 Enamel Ground**（`ground`）：頁面底色，帶一點冷綠灰，不是純白。
- **站牌白 Plate**（`plate`）：Hero 大站牌內面、輸入框、占位封面、站點空心圈的底。
- **站牌黑 Station Board**（`board`）：導覽列、頁尾、成績板、「我怎麼用 AI」區、詳情頁 CTA 板、粗框線與分段粗線。
- **站牌深灰 Board Seam**（`board-soft`）：深色板上的分隔線、深色按鈕的 hover。
- **墨色 Ink / 次墨色 Ink Muted**（`ink`、`ink-muted`）：琺瑯底上的標題與說明文字。淺色細分隔線用 `ink` 15% 透明度。
- **板上白 / 板上灰**（`on-board`、`on-board-muted`）：深色板上的主文字與副標、英文副標、出處連結。

### Named Rules
**The Line Colour Rule.** 四條路線色只用在路線、站點、站碼牌、類型圓點與占位封面的路線色帶。它們不是強調色、不是狀態色，不拿來做 hover、錯誤或裝飾。

**The One Yellow Rule.** 黃色代表「往這裡走」：一個畫面的主要行動只有一個黃色按鈕。在深色板上，黃色也可以點亮數字與連結，但不在琺瑯底上當大面積色塊（Contact 區頂部 8px 黃線是終點站的唯一例外）。

## Typography

**Display Font:** Noto Sans TC（fallback：Overpass、PingFang TC、Microsoft JhengHei）
**Body Font:** Noto Sans TC
**Label/Mono Font:** Overpass（公路標誌字；fallback：Noto Sans TC）

**Character:** 粗到極限的中文黑體當站名，配上小號、字距拉開的 Overpass 英文副標，讀起來就是一塊雙語站牌。實際出貨的站名字重是 900（`font-black`），比方向文件寫的 800 更重。

### Hierarchy
- **Display**（900，40px → 56 → 72 → 84px，1.08，-0.01em）：只用在 Hero 主標，依「？」斷成兩行並 `text-balance`。
- **Headline**（900，36px → 60px）：每個區塊的標題（服務、作品、合作流程、常見問題、聯絡）。
- **Title**（900，28px → 40px，1.25）：作品名、詳情頁標題（40 → 64px）。
- **Station**（900，18px／24–28px，1.375）：路線上的站名、FAQ 問題、Mobile 選單項目。
- **Body**（400，18px，1.625）：說明文字，限寬 34–46ch 或 36–40em；副標與小標用 700。
- **Figure**（Overpass 800，52px → 64px，-0.02em）：成績板的數字，深色板上用黃色。
- **Code**（Overpass 800）：站碼牌（W03、A01、D00）、出口編號。
- **Label**（Overpass 600，10–14px，0.14–0.18em，全大寫）：中文站名下方的英文副標（DINGDING、TAINAN）與頁尾的聯絡方式名稱。

### Named Rules
**The Bilingual Sign Rule.** 大寫、拉字距的 Overpass 只能當中文名稱的英文對照（同一塊牌上、緊鄰中文），或資料列的欄名。它不能單獨浮在標題上方當引言小標。

**The Two Families Rule.** 中文一律 Noto Sans TC；Overpass 只負責拉丁字、數字、站碼。不引入第三套字。

## Layout

單欄容器最寬 1280px，左右留白 16px（手機）／20px（md 以上）；詳情頁收窄到 1080px。區塊上下間距固定一套：80px（手機）／112px（md 以上），標題到內容 40px／56px。相鄰同底色區塊共用間距（後一個區塊去掉上方 padding），所以整頁只有一種節奏。

清單用「上方 4px 站牌黑粗線＋每列 1px 淡分隔線」組成，像同一塊板面上的一列列資訊；桌機上常見兩到三欄的不對稱格（例如 120px 出口牌｜標題｜說明，或文字 1.4fr｜側欄 1fr）。合作流程區桌機左欄 sticky 一塊「本站」看板，右欄是直向路線。

響應式：md（48rem）以上轉為多欄、路線改橫向；手機上 Hero 路線只畫三站，完整七站在合作流程區直向呈現。

## Elevation & Depth

完全扁平。沒有任何 `box-shadow`、漸層、`backdrop-filter`。層次只靠三件事：板面換色（琺瑯白 ↔ 站牌黑）、2px 站牌黑框（大站牌、輸入框、次按鈕），以及 4px／8px 的粗分段線。

### Named Rules
**The Enamel Rule.** 站牌是印出來的琺瑯板，不會浮起來。需要強調就換成深色板或加粗框，不加陰影。

## Shapes

圓角極小，三級而已：控制項 3px（按鈕、輸入框、篩選鈕、標籤），站牌 4px（站碼牌、封面、占位牌、成功訊息板），大站牌 6px（Hero 主牌、「本站」看板）。唯一的圓形是路線語彙：站點圓圈、類型圓點、轉乘環。框線一律 2px 站牌黑；分段線 4px，終點站 8px。

路線條寬 4–6px、方角；箭頭與所有圖示都是 2.5–3px 方頭線條的 SVG。

## Components

### Buttons
導視牌式的按鈕：方、扁、字粗。
- **Shape:** 近乎直角（3px）。
- **Primary（導視黃）:** 黃底黑字，字重 900，高 56px（表單）／40px（導覽列），hover 只降一點亮度（`brightness-95`）。Hero 的主按鈕本身就是起站牌，左側掛站碼 D00。
- **Secondary（框線）:** 琺瑯底上 2px 站牌黑框、44px 高，hover 反轉成黑底白字。
- **Board（深色）:** 站牌黑底白字，用於「看全部作品」，hover 換成 `board-soft`。
- **Focus:** 全站統一 3px 黃色 outline，offset 3px。

### Chips
- **Style:** 作品頁的類型篩選鈕：2px 框、44px 高，前面一顆該路線色的圓點。
- **State:** 選取時反轉為站牌黑底，圓點外加白色環。技術標籤則是黑底白字小牌，不可點。

### Cards / Containers
沒有卡片。作品列是一條上方 4px 黑線＋內容直接印在琺瑯底上，hover 時標題加 4px 底線、封面放大 1.02 倍。
- **Corner Style:** 封面 4px。
- **Background:** 琺瑯底本身；需要框起來時用站牌白＋2px 黑框（大站牌）。
- **Shadow Strategy:** 無，見 Elevation & Depth。
- **Placeholder Plate:** 沒有截圖的作品用一塊淺色琺瑯站牌：比例 909:300（截圖是 909:600，佔位只有一半高），白底、2px 淡框、頂部 8px 依作品類型分段的路線色帶、左下大號淡色站碼、右下「截圖整理中」，對報讀器隱藏。

### Inputs / Fields
- **Style:** 白底、2px 站牌黑框、3px 圓角、12px 內距；下拉選單用自繪 SVG 箭頭。
- **Focus:** 3px 黃色 outline，offset 2px。
- **Error:** 錯誤時焦點移到第一個錯誤欄位，下方粗體錯誤說明；送出失敗訊息是黃底黑字橫條，送出成功換成一塊深色板。

### Navigation
- **Style:** sticky 頂部站牌黑板，64px／72px 高。左側站名牌「丁丁／DINGDING」，中右是 17px 粗體淡灰連結（hover 變白），最右黃色 CTA。
- **Mobile:** 漢堡改成有框的「選單」鈕，展開為整片深色板，項目 24px 粗體、每列細分隔。

### Route Line（Signature）
全站的招牌元件：一條粗路線串起站點，可橫可直（手機直、桌機橫）。
- **站點狀態用形狀：** 已過＝實心圓；目前＝轉乘環（5px 外圈＋中心小點）；未到＝空心圓；終點＝較大的雙圈（外加一圈 ring）。
- **站碼：** 站名旁掛 Overpass 站碼（D01–D07），用路線色 70% 透明度。
- **動態：** 路線色依捲動逐段填滿（450ms，`cubic-bezier(0.16, 1, 0.3, 1)`），以視窗 55% 高度為「到站」線。伺服器輸出即為完成狀態，沒有 JS 或 `prefers-reduced-motion: reduce` 時直接顯示完整路線。
- **合作流程延伸：** 「驗收上線」是終點站，「保固」以虛線接在終點後面。

### Station Code（站碼牌）
作品的主要類型決定顏色與字首：W 網站、A App、S 系統、P Side project，加兩位數順序（A01、W03）。路線色底、白字、Overpass 800、4px 圓角；P 線黃底改黑字。

## Do's and Don'ts

### Do:
- **Do** 讓頁面在琺瑯白（#f3f5f4）與站牌黑（#15181b）兩種板面之間交替，區塊間距固定 80px／112px。
- **Do** 每個作品都掛站碼牌，類型用路線色圓點標示；每個數字都附上出處作品連結。
- **Do** 用形狀表達狀態：實心＝已過、轉乘環＝目前、空心＝未到、雙圈＝終點。
- **Do** 讓路線一筆畫成為唯一的動態；沒有 JS 或減少動態時顯示完成狀態。
- **Do** 方向一律用 `Arrow` SVG（right／left／out），2.5px 方頭線條。
- **Do** 沒有截圖時用 909:300 的淺色琺瑯占位牌，不用灰框或假截圖。

### Don't:
- **Don't** 使用卡片陰影、漸層、毛玻璃或浮起的卡片盒子。
- **Don't** 把路線色拿去做強調、hover、錯誤狀態或裝飾。
- **Don't** 在標題上方放大寫小標（eyebrow／kicker）；大寫 Overpass 只能當中文名稱的英文對照。
- **Don't** 用側邊色條（左側粗邊線）標示重點。
- **Don't** 用文字字元或 emoji 當圖示（→、✓ 等），改用 SVG。
- **Don't** 做黑底程式碼、終端機風格的工程師作品集，也不要「大頭照＋三張服務卡＋作品格線」的接案範本。
- **Don't** 引入北捷專屬的線名或識別；語彙偏高捷與公路導視。
