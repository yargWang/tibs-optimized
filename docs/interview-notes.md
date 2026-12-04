# 面試筆記

| 題目 | 原理、選擇與取捨 |
|---|---|
| Media Optimization | Hero 用靜音 H.264 衍生檔並將 moov 移到影片資料前，讓瀏覽器較早取得播放索引。保留原始影片路徑與音軌，避免破壞公開資產，代價是仍佔部署容量。輪播選用不同寬度的 WebP 減少不必要的傳輸。[Sprint 1](sprint-1-media-optimization.md) |
| CLS | 圖片無固有尺寸時，載入後可能推動內容。用 trace 比對移動節點與資源時序，只對目標路線圖保留比例。桌機交通頁本機 CLS 中位數 0.86946 → 0.68308，手機整頁結果維持 Inconclusive。[Sprint 3](sprint-3-rendering-performance.md) |
| Dependency Security | 依影響範圍與依賴路徑修補，分開比較 full 和 production-only 稽核。鎖定 esbuild 安裝腳本 allowlist，保留必要原生安裝流程並控制執行範圍，代價是更新時必須檢查新版本的腳本政策。[Sprint 0.3](sprint-0.3-dependency-security.md) |
| Loading Strategy | lazy loading 只有在請求實際延後或省下時才有價值。交通頁手機與桌機的候選均節省 0 bytes，因此撤回。[Sprint 2](sprint-2-loading-strategy.md) |
| A/B Benchmark | 固定機器、viewport 和 Lighthouse 設定，按 route/device 做配對，分開報告成品大小與導航傳輸。只有可比較樣本才適合合併，保留量測重疊及歷史證據限制。[Sprint 6](sprint-6-final-performance-benchmark.md) |
| Regression Detection | REV-036 桌機位置改善時，同時用其他路由的手機量測檢查風險，再撤回候選。REV-055 手機合作頁 TBT 上升已確認於 Lab，樣本支持回歸分類，根因信心仍低。[REV-036](performance-review-rev-036.md) · [Sprint 6 Findings](sprint-6-final-performance-benchmark.md) |
| Accessibility | 用真實按鈕語意及鍵盤焦點對應 dropdown 狀態，隱藏連結不應保留在 Tab 順序中。機器稽核與人工鍵盤複驗互補，結論限測試範圍。[Sprint 4](sprint-4-accessibility.md) |
| SPA Deployment | History URL 直接進入或 refresh 時由伺服器先處理。對已知頁面回傳 SPA 入口，同時保留缺資產的 404。新增 route 需要檢查 rewrite，並於核准的正式網域驗證 Range、MIME、cache 和部署 SHA。[架構](architecture-overview.md) · [Vercel 設定](../vercel.json) |
| Release Engineering 與 REV-067 | Vercel Preview 先證實尾斜線 404，再驗證 308 → 200。用可信鍵盤事件重現既有 Dropdown Escape 缺口，在桌機容器加入 scoped handler，沿用 state 並恢復焦點。正式站對照 Preview 確認程式與部署設定一致，路由 52/52、REV-067 四組通過。JS 304 按快取重驗判讀，桌機 /coop 刷新首次逾時後重試通過，根因未確認。Owner Production Acceptance 6/6 PASS，三種實機未測，整體為 Conditional Acceptance。[Sprint 7](sprint-7-portfolio-delivery.md) |
