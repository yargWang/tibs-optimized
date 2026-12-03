# Sprint 5 Code Quality & Maintainability

**Final Result 為 Improved。** Round 1 保留三項低風險清理，重點為 Maintainability、Dead Code Removal 與 Dependency Usage Audit。ChatGPT Source Code Review PASS，REV-044 CLOSED，Blocking Findings 為 0。Owner Manual Acceptance 3/3 PASS，Round 2 SKIPPED。

| 項目 | 紀錄 |
| --- | --- |
| Branch | `refactor/sprint-5-code-quality` |
| Baseline HEAD | `066d1668581afa637bd0a44ec96fe2b25ae89abf`，Sprint 4 合併提交 |
| 歷史 Baseline Tag | `baseline-v0.0.0` |
| Toolchain | Windows、Node.js 24.23.0、npm 11.21.3、Vite 7.3.8、Chrome CDP |

## Round 1 — Audit 與實作

共變更三個 Source Files。行號以 Baseline HEAD 為準。

| Finding | 證據 | 保留修正 |
| --- | --- | --- |
| CQ-002 | `src/views/HomeView.vue:20–23,166`。Template 使用 `state`、`selectFilters`。 | 移除未使用的 `onMounted`、`ref`、`filteredList`、`showGuide`，保留 store 呼叫與搜尋事件。 |
| CQ-003 | `src/components/FieldBtn.vue:1–6`。Script 與 template 皆空。Tracked reference、router、dynamic import 與全域註冊檢查未找到載入路徑。 | 刪除無引用的空元件。 |
| CQ-005 | `src/main.js:12,17` 註冊的 `faMagnifyingGlass` 無消費端。手機選單使用 `bars`、`xmark`，搜尋使用 Iconify `mdi:magnify`。 | 移除冗餘 FontAwesome import 與 registration。 |

## 驗證與驗收

| 檢查 | 結果 |
| --- | --- |
| Before／After Production Build | 兩版皆 PASS，192 modules、0 warnings。使用 Vite runner config loader，成品輸出至各自的證據目錄。 |
| Desktop／Mobile Runtime Smoke | PASS。每個 viewport 走查 16 次路由，覆蓋 13/13 Routes，包含重複導覽。受測範圍無新增非預期 Console Errors。 |
| Sprint 1～4 Risk-based Regression | PASS。97 個媒體及字型成品的檔名及 SHA-256 一致。首頁影片來源、responsive sources、輪播 alt、交通圖尺寸與名稱、受測導覽及焦點行為皆已比對。 |
| Owner Manual Acceptance | 3/3 PASS。涵蓋手機選單與圖示、首頁搜尋導覽，以及指定圖示人工驗收。 |

同環境成品比對中，Entry JS 由 216,158 降至 215,832 bytes（−326 bytes，0.15%），gzip 由 75,282 降至 75,132 bytes（−150 bytes，0.20%）。這兩項數字是入口成品大小差異。

## Limitations 與 Deferred Findings

- 未執行 Lighthouse、LCP 或 CLS Benchmark，因此未評估這些指標的變化。
- Automated Runtime Test 隔離外網，第三方資源未在自動化測試完成連外驗證。Owner 指定圖示人工驗收已通過。
- Mobile Automated Test 使用 Chrome 模擬。
- 未找到獨立命名的 Technical Audit 文件。歷史比對使用 README、Sprint Reports、Acceptance JSON、baseline runtime findings 與 Optimization Backlog。

| ID | 狀態與證據 |
| --- | --- |
| CQ-004 | 無保留修正。Nav 以同一 handler 註冊及移除 click listener，ParallaxItems 在卸載時呼叫 `destroy()`。 |
| CQ-006 | Read-only Usage Audit。Pinia 保留在 `package.json`，`src/main.js` 的初始化為註解，租借和收藏 composables 使用 Vue reactivity。 |
| CQ-007 | 無保留修正。兩個租借 View 有相似提示開關，未確認共用後的維護收益。 |
| CQ-008／A11Y-F10 | Deferred。首頁與 Footer 的 nested interactive elements 需另驗證點擊範圍、鍵盤、焦點及導覽行為。 [Sprint 4 Report](sprint-4-accessibility.md) |
| MA-F09 | Deferred。租借圖片含資料驅動引用，資產使用待進一步驗證。 [Sprint 1 Report](sprint-1-media-optimization.md) |
| REV-036／RP-F01 | Deferred 至 Performance Review Gate。 [Sprint 3 Report](sprint-3-rendering-performance.md) |
| REV-038／RP-F05 | Deferred，沿用既有 768 px Navigation Overflow 紀錄。 [Sprint 3 Report](sprint-3-rendering-performance.md) |

其他既有 Deferred Findings 沿用歷史紀錄與優先順序。

## Round 3 — Documentation 與 Evidence Index

CQ-AC01～AC13 為 13/13 PASS。Final Documentation Review 為 Pending。正式結案待 PR Merge、Branch Cleanup 與 main Working Tree Clean。逐項驗收狀態見 [Sprint 5 Acceptance](sprint-5-acceptance.json)。

| 證據 | Round 1 Evidence Workspace 相對路徑 |
| --- | --- |
| 完整 Source Diff、刪除檔原始內容 | `outputs/sprint-5-round-1.patch` |
| Bundle、SHA-256 比對及 Runtime 彙總 | `outputs/sprint-5-round-1-verification.json` |
| Production Build logs | `work/before-build.log`、`work/after-build.log` |
| 原始 CDP 走查與測試腳本 | `work/*-routes-*.json`、`work/*-interaction-runtime.json`、`work/sprint4-smoke.cjs` |

證據路徑相對於 Round 1 本機工作區。Repository 文件索引見 [README](../README.md)。
