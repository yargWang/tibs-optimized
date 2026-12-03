# Sprint 1 Media Asset Optimization

最終候選 ABC 獲 Owner **Conditional Acceptance**。ChatGPT Final Code Review 已完成，Owner 可執行的最終人工驗收項目通過，包含 Hero 畫質與播放功能。

## 目標與範圍

降低首頁行動裝置的初始媒體傳輸、調整重點圖片與 Hero 影片，以及維持既有裁切、互動和回退行為。範圍包含 Batch A、B、C 及 DX-001。全站 Layout 重構、新編碼格式導入、依賴升級、正式部署及 Repository Visibility 變更均在本輪範圍外。

## 素材盤點

Phase 1 盤點 92 份原始素材，記錄大小、格式、引用位置、Build 對應及使用狀態。原始素材合計 106,499,763 bytes，最終 SHA-256 全數一致。Batch B 新增七份 WebP，AB-R1 Source Media 達 99 份、117,053,269 bytes。ABC 再加一份 MP4，達 100 份、125,225,243 bytes。原檔保留供既有 URL、回退及後續重編碼使用。

## Batch A 與 DX-001

首頁 Desktop Banner 使用有寬度條件的 `picture / source`，Mobile 冷啟動避免 4,075,958 body bytes。Desktop 和跨斷點行為維持。DX-001 將 Vite 的 `server.open` 設為 `false`，開發伺服器啟動時由開發者選擇何時開啟瀏覽器。Batch A 人工驗收及 DX-001 皆 PASS。

## Batch B 圖片

共用背景使用支援透明度的 lossless WebP，由 12,545,521 降至 8,667,002 bytes，原圖作 fallback。首頁兩張目標 Carousel 照片各提供 900、1720、2600 px 的 WebP 版本，目標圖片實收由 6,969,209 降至 181,058 body bytes。Coop Mobile 初次載入避免 3,265,351 body bytes 的目標 PNG 請求。既有 Responsive Layout、圖片回退與七份衍生檔均保留。Batch B 維持 Conditional Acceptance。

## Batch C Hero

原始 H.264 影片 43,557,410 bytes，衍生影片 8,171,974 bytes，縮小約 81.24%。保留 1080p、30 fps、551 幀、1:1 SAR、yuv420p、H.264 Main 4.1 與既有 autoplay、muted、loop、playsinline。Fast-start 將 `moov` 移至 `mdat` 前。靜音 Hero 專用衍生檔省略音軌，原始 `video/video.mp4` 保留位元、AAC 音軌與公開路徑。建置保留原始公開檔、移除 43,557,410 bytes 的舊 hashed 重複成品，並加入單一 hashed 衍生檔。Owner 已確認舊 hashed URL 無保留契約。Root 與 `/tibs/` 的本機 HTTP MIME、Range 及 Chrome 播放通過，正式 CDN 驗證留至部署前。

## Benchmark 與取捨

| Production Build（不含 manifest） | Bytes |
| --- | ---: |
| S0 | 151,254,563 |
| A | 151,254,738 |
| AB-R1 | 161,809,767 |
| ABC | 126,424,340 |

S0 → ABC 減少 24,830,223 bytes（約 16.42%）。AB-R1 → ABC 減少 35,385,427 bytes。Source Media 增加以保留來源與回退，Build 大小則反映成品去重。

| Home 初始媒體 Body Bytes | S0 | ABC |
| --- | ---: | ---: |
| Desktop | 64,820,135 | 28,645,992 |
| Mobile | 63,180,764 | 25,071,763 |

以上為本機 CDP 冷快取，在偵測到 App 掛載後 2.5 秒擷取的觀測窗內實收媒體 body bytes。完整頁面傳輸量另受 Range、延遲載入與後續互動影響。目標資源數據與不同路由的獨立實測各自適用於其量測條件。

| Home Mobile Lighthouse 13.7.0 Lab 指標 | S0 組中位數 | ABC 組中位數 |
| --- | ---: | ---: |
| Simulated LCP | 12,209 ms | 10,654 ms |
| Observed LCP | 695 ms | 610 ms |
| CLS | 1.010 | 1.010 |
| Performance Score | 46 | 46 |

S0／ABC 的 Simulated LCP **配對差異中位數**為 **+1,737 ms**，AB-R1／ABC 的 Observed LCP 配對差異中位數為 **−75 ms**。組中位數與配對差異中位數回答不同問題。模擬與觀測方向有差異，整體 LCP 改善與回歸歸因仍未確認。Field Data 為 N/A。

## 編碼與可重現性

[Encoding Manifest](sprint-1-encoding-manifest.json) 記錄八組來源與輸出大小、SHA-256、參數、畫質證據和引用位置。從 Repository 根目錄使用已核對版本的工具，依各項 `executable` 和 `argv` 執行。使用 libwebp cwebp 1.6.0 與 Gyan FFmpeg／FFprobe 9.1 Essentials Windows Build。後者為 FFmpeg 官網列名的第三方發行版，已核對發布資產 digest，信任限於發布者及分送來源，未建立獨立簽章或可重現編譯證明。libwebp 的剩餘來源風險由 Owner 接受（REV-022）。核對輸出 SHA-256 後再採用。原始素材保留其權利與 Attribution，衍生使用授權涵蓋實作及驗收，公開發布另需權利確認。

## Code Review、安全與最終驗收

ChatGPT Final Code Review 已完成。REV-020 Inconclusive，REV-024 Withdrawn / False Positive，REV-027 未確認新增 CLS Regression。REV-030、REV-031、REV-034 PASS，REV-033 PASS（有限信任範圍），REV-032 由 Owner 確認舊 hashed URL 無保留契約，正式 CDN 驗證待部署前執行。

重用 ABC Production Build、成品 SHA-256 及 Full／Production Audit 的結果。兩份 Audit 都回報零項，依賴樹、Lockfile 與 Lifecycle Policy 相符。Swiper 12.1.2、Vite 7.3.8、Vue 3.5.46 和 esbuild 0.27.2。 `strict-allow-scripts=true`，唯一核准條目為 `esbuild@0.27.2`。

[完整驗收紀錄](sprint-1-acceptance.json) 中 MA-001～MA-007 為 PASS，MA-008 為 PARTIAL。MA-006 已符合成對取證要求，保留 LCP／CLS 解讀限制。MA-008 的 Code Review、可執行人工驗收及文件均已完成，整體維持 Conditional Acceptance。MA-B01 和 MA-AC08 為 PARTIAL，Owner 已接受各自限制。

## Deferred Items 與 Sprint 2

- REV-020 隔離 LCP 歸因，REV-027 追蹤既有高 CLS 與 Hero／Footer Layout Shift。
- REV-028 補足 Carousel alt。REV-029 調查 Coop 水平溢出的原因與回歸歸因。
- MA-F05 延後大型 SVG Lazy Loading。MA-F09 待調查疑似未使用素材。Pinia／Font Awesome 清理留待後續。
- Safari／Android 實機和 Linux Verification 維持 Deferred。
- 發布前確認 Production CDN 的 Range、MIME 與 Cache 行為，以及素材公開發布權限。此輪驗收涵蓋本機候選。
