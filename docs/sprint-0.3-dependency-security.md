# TIBS Sprint 0.3 依賴安全修復

## Sprint Objective

降低第三方依賴及安裝腳本風險，維持 Windows 建置與主要操作流程。Sprint 結案依據為 Phase 1～4.1 的既有報告，以及已通過的 Final Review 與 Owner Manual Acceptance。

## Security Baseline 與修復策略

Phase 1 的起始 npm Audit 記錄為 Full 12 項、Production-only 9 項、Critical 1 項。Phase 2 依直接與傳遞依賴路徑、受影響範圍及修補版本規劃更新。Batch A 先更新 Swiper，再處理 Vite 和傳遞依賴，最後同步更新 Vue 家族。候選先在隔離環境檢查父套件版本限制、Registry 來源、完整性與 Lockfile 差異。Batch B 在依賴圖驗證完成後啟用安裝腳本政策。

## Direct／Transitive Dependency Changes

| 直接依賴 | 起始版 → 最終版 | 範圍 |
| --- | --- | --- |
| Swiper | 12.0.3 → 12.1.2 | A1，精確版本 |
| Vite | 7.3.1 → 7.3.8 | A2，精確版本 |
| Vue | 3.5.26 → 3.5.46 | A3，精確版本 |

傳遞依賴採用符合父套件限制的受控更新。A2 對齊 Babel 與 Browserslist 的必要子套件，以及 Rollup 的 25 個平台選用套件。A3 同步 Vue compiler、runtime、renderer 和 shared，並依新版 compiler 下限調整 Babel parser、PostCSS、nanoid 3.x 及 source-map-js。npm 將 nanoid 5.x 解析至根層級、3.x 解析至 PostCSS 巢狀位置，兩個消費者均維持原有 Major。最終 Manifest 無新增直接依賴或永久 overrides。Batch B 保留 esbuild 0.27.2，Lockfile 逐位元一致。

## DS-F01～F12 Resolution Summary

| Finding | 套件 | 起始版 → 最終版 | 修復 |
| --- | --- | --- | --- |
| DS-F01 | @babel/core | 7.28.6 → 7.29.6 | A2 |
| DS-F02 | @vue/server-renderer | 3.5.26 → 3.5.46 | A3 |
| DS-F03 | baseline-browser-mapping | 2.9.15 → 2.11.0 | A2 |
| DS-F04 | browserslist | 4.28.1 → 4.28.7 | A2 |
| DS-F05 | nanoid | 3.3.11／5.1.6 → 3.3.20／5.1.16 | A2 修復，A3 調整 3.x |
| DS-F06 | picomatch | 4.0.3 → 4.0.4 | A2 |
| DS-F07 | postcss | 8.5.6 → 8.5.32 | A2 修復，A3 依 Compiler SFC 下限調整 |
| DS-F08 | rollup | 4.55.1 → 4.59.0 | A2 |
| DS-F09 | source-map-js | 1.2.1 → 1.2.3 | A2 修復，A3 依 Compiler Core 下限調整 |
| DS-F10 | swiper | 12.0.3 → 12.1.2 | A1 |
| DS-F11 | vite | 7.3.1 → 7.3.8 | A2 |
| DS-F12 | vue | 3.5.26 → 3.5.46 | A3 |

Phase 4 的兩份 npm Audit 均未列出上述項目。

## Lifecycle Scripts Allowlist 與 Strict Policy

根 Manifest 的唯一精確 Allowlist 項目為 `"esbuild@0.27.2": true`，專案 `.npmrc` 設定 `strict-allow-scripts=true`。Windows 使用 Node v24.23.0 與 npm 11.21.3 完成正式 `npm ci`。記錄顯示唯一執行的依賴 Lifecycle 是 esbuild 0.27.2 的 `postinstall`（`node install.js`），未觀察到 fallback 下載。安裝腳本和 Windows x64 binary 的 SHA-256 均符合核准證據。隔離負向測試以本機 esbuild 0.27.3 fixture 驗證版本限制，npm 回報 `ESTRICTALLOWSCRIPTS`，fixture 未產生執行標記。

## Security Before／After

| npm Audit 指標 | Phase 1 起始 | Phase 4 最終 |
| --- | ---: | ---: |
| Full | 12 | 0 |
| Production-only | 9 | 0 |
| Critical | 1 | 0 |

數字反映各報告執行當時的 npm 公告與依賴圖，未涵蓋日後公告或 Audit 未偵測的風險。

## Build、Regression、Manual Acceptance Results

| 驗證 | 結果 |
| --- | --- |
| Windows Clean Install 與依賴樹 | 通過。核對實裝版本、Lockfile、Registry 來源與完整性。 |
| Production Build | 通過。產物數 126 → 126，總大小 151,246,995 → 151,254,563 bytes（+7,568 bytes）。 |
| 自動回歸 | 首頁與合作頁的桌機／手機 Carousel、Router、收藏及 localStorage、租借搜尋／詳情與表單基本驗證通過。 |
| Windows Dev Server | HMR、Inspector 載入與 Editor middleware 驗證通過。 |
| Final Review 與 Owner Manual Acceptance | 均已 PASS。既有自動化證據涵蓋表單基本驗證，真實表單送出仍未確認。 |

## Performance Benchmark 與 REV-018

Phase 4 使用 Lighthouse 13.7.0 測量首頁與合作頁的桌機及手機情境。首頁手機模擬 LCP 相較 Sprint 0.2 由 7.90 秒升至 12.58 秒，定向複測中位數為 11.88 秒。Sprint 0.2 無 `/coop` 的 Lighthouse 基準，合作頁只有 Phase 4 Lab Data。

Phase 4.1 將與 Sprint 0.2 原始產物逐檔雜湊一致的 Baseline，與 Batch B 在同一時段用相同 Chrome、Lighthouse、節流、viewport、冷快取及 Preview 設定交替量測，各三次。

| 首頁手機 LCP 中位數 | 同場 Baseline | 同場 Batch B |
| --- | ---: | ---: |
| Lighthouse 模擬 LCP | 12.45 s | 12.67 s（+1.8%） |
| Trace Observed LCP | 783 ms | 762 ms |

兩組的 LCP 元素均為相同 Hero MP4。Batch B 的模擬差異逐對方向不一致，且同場 Baseline 三次均高於其歷史範圍。跨時段的環境負載、影片 Range 請求與模擬波動限制了歷史比較。REV-018 的同場證據未確認 Sprint 0.3 導致 LCP 回歸；三對樣本不足以建立效能等效結論，跨時段差距的單一根因仍待定位。以上為 Lab Data，Field Data 為 N/A。

## Residual Risks & Deferred Items

- Linux 的正式 Clean Install、Strict Lifecycle 及 binary 執行尚未驗證。既有 Linux x64 封存完整性證據涵蓋檔案，平台執行仍待補。
- Batch C 延期。未來依賴或平台變更仍須重新檢查公告、Lockfile 和 Allowlist。
- 真實表單送出未確認。現有驗收紀錄涵蓋表單基本驗證。
- 首頁 Hero 媒體仍可能出現既有的 canceled `net::ERR_ABORTED`。未來比較 LCP 時，保留同場配對、trace 與 Range 記錄，並考量跨時段變異。

## Technical Decisions & Trade-offs

- **精確直接版本與受控傳遞更新。** 固定 Swiper、Vite、Vue 便於重現。傳遞依賴依實際父套件下限調整，以容納必要的平台與 Vue 家族變更並縮小 Lockfile Drift。
- **先驗證候選，再開啟正式 Lifecycle。** Batch A 停用安裝腳本驗證依賴，Batch B 才允許唯一已審查的 esbuild 版本。Strict 會擋下未核准的腳本，未來有新增或版本變更時須重新審查。
- **依變更風險安排驗證。** 先集中驗證 Build、Carousel、路由與開發工具，再以首頁手機同場 A/B 縮小效能疑問。Lab Data 提供可重現的比較條件，使用者實際體驗仍須以 Field Data 評估。
