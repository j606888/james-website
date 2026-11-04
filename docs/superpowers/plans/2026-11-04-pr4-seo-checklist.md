# PR 4 上線後檢查清單

本機已驗證：每頁的 canonical／Open Graph／Twitter 標籤、9 張 1200×630 分享圖、sitemap.xml（11 個網址）、robots.txt、JSON-LD 可解析且型別正確（`yarn test:build`），以及 Lighthouse SEO（/、/projects、/about、/projects/dance-notes 桌機與首頁手機版皆 100）。

以下需要部署到 https://hello-world.j606888.com 之後才能測：

## 1. 搜尋引擎可以讀到
- [ ] 打開 https://hello-world.j606888.com/sitemap.xml ，看得到 11 個網址
- [ ] 打開 https://hello-world.j606888.com/robots.txt ，最後一行是 Sitemap 網址
- [ ] （建議）到 Google Search Console 新增這個網站並提交 sitemap.xml

## 2. 結構化資料（JSON-LD）
- [ ] 到 https://search.google.com/test/rich-results 測首頁和 /projects/dance-notes
- 預期結果：「沒有偵測到可顯示的複合式搜尋結果」但**沒有錯誤**。Person、ProfessionalService、CreativeWork 不是 Google 會顯示成特殊樣式的類型，這是正常的。
- [ ] 想看完整內容可改用 https://validator.schema.org/ ，應看到 Person、ProfessionalService（含 3 個服務、價格）、CreativeWork，沒有錯誤。

## 3. 分享預覽
- [ ] Facebook：https://developers.facebook.com/tools/debug/ 貼首頁網址，按「重新抓取」，應看到站牌圖「有點子嗎？我幫你把它做出來。」
- [ ] 同樣測一個作品頁，例如 /projects/eagletrade，應看到 EagleTrade 的站牌圖（含截圖）
- [ ] LINE：把首頁網址傳給自己。LINE 會快取舊的預覽，若看到舊網站的樣子，在網址後加 `?v=1` 再傳一次。
- 之後如果改了分享圖，FB 要在 Sharing Debugger 重新抓取，LINE 要換一個 `?v=` 數字。
