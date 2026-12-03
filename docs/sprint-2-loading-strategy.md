# Sprint 2 Loading Strategy Optimization

## 結果與範圍

**Final Result 為 No-change。Owner Manual Acceptance 為 PASS，Blocking Findings 為 0。** Sprint 2 調查首屏資源發現、載入優先順序、路由分割及第三方資源，並測試是否能減少首屏外圖片的初始請求。最終保留版本的程式碼與 Before 相同。After Candidate 僅代表已撤回的實驗版本。

Fast-track 流程由 Round 1 完成 Preflight、調查、候選實作、Before／After 驗證及撤回。ChatGPT Report-level Code Review 與 Owner Manual Acceptance 已完成。Round 2 為 SKIPPED，Round 3 完成文件與驗證。基準為 Sprint 1 merge `6627fad3fbe289a40d5b6aed2f7c5205845fdacc`，工作分支為 `perf/loading-strategy`。

## Findings 與決策

| ID | 證據 | 決策 |
| --- | --- | --- |
| LS-F01 | `index.html:9–10` 與 CDP 顯示入口 JS／CSS 先載入，之後才發現路由 chunk 和主要圖片。交通頁 Mobile Before 約為 7、37、99 ms。 | Skip。Preload 可能提早發現資源，也可能使其他頁面下載用不到的圖片。現有證據不足以新增。 |
| LS-F02 | `HomeView.vue:37–58`、`BannerVideo.vue:11–20`。Home Before 的 Desktop Observed LCP 是 `banner-bg`（512 ms），Mobile 是 `hero-optimized.mp4`（356 ms）。Mobile 無 Desktop Banner 請求。 | Defer。Hero 僅調查。兩種 viewport 的 LCP 資源不同，額外提示可能造成競爭。 |
| LS-F03 | `TrafficInfoView.vue:21`、`GeneralBg.vue:8–10`。交通頁 Before 的 Mobile Observed LCP 是 `trafficmap`（424 ms），Desktop 是 `general-bg`（380 ms）。兩項資源均由 Chrome 從 Low 升為 High。 | Skip。目前採 eager 行為。新增 `fetchpriority` 的效益尚無證據。 |
| LS-F04 | `TrafficInfoView.vue:60–61`。兩張首屏外 PNG 在實驗前後均於初始觀測窗下載，捲動後正常顯示。 | Implement → Withdraw。直接量測的初始請求與 bytes 均無減量。 |
| LS-F05 | `src/router/index.js:10–70` 已採 route-level dynamic import。Build 與 CDP 可辨識獨立的 Home 與 Traffic Info chunk。 | Skip。進一步切分可能增加導航 waterfall，目前無支持變更的證據。 |
| LS-F06 | `src/assets/main.css:1` 載入 Google Fonts，`BaseIcon.vue` 使用 Iconify，`TrafficInfoView.vue:42` 的 Maps iframe 已採 lazy loading，`HomeView.vue:226–229` 嵌入 YouTube。Lighthouse 擷取到交通頁的跨來源請求。 | Defer。第三方策略僅調查，現有證據不足以支持 preconnect。 |

## Native Lazy Loading 實驗

After Candidate 僅為交通頁的 `route2`、`route3` PNG 加入 `loading="lazy"` 及 `1024 × 1024` 原始尺寸。Desktop／Mobile 捲動後兩張圖均正常解碼，顯示尺寸與 Before 一致。Chrome 仍在捲動前下載兩張圖，請求優先權仍為 Low。因初始流量未降低且 Lighthouse 效益無法重現，候選已完整撤回。Before 與 After Candidate 的 94 個媒體成品 SHA-256 全數相符。

## Before / After Candidate Benchmark

CDP 使用本機 Chrome Headless、Production Preview、cold cache、無節流及第三方 DNS 隔離。Desktop 為 1350×940（DPR 1），Mobile 為 412×823（DPR 1.75）。掛載後觀測 2.5 秒，再捲動觀測 2 秒。

| Viewport | 目標初始請求 Before → After Candidate | 目標 Media Body Bytes Before → After Candidate | 節省 |
| --- | ---: | ---: | ---: |
| Desktop | 2 → 2 | 1,509,055 → 1,509,055 | 0 bytes |
| Mobile | 2 → 2 | 1,509,055 → 1,509,055 | 0 bytes |

Lighthouse 13.7.0 在同機測試 Mobile `/traffic-info`，每輪使用新 profile、cold cache、simulated throttling，允許第三方請求。測試順序為 A/B、B/A、A/B，A 為 Before，B 為 After Candidate。配對差以 After Candidate 減 Before 計算，各欄位按自身精度取整。

| 指標 | Before 1／2／3 | After Candidate 1／2／3 | 組中位數 Before → After Candidate | 配對差 1／2／3〔中位數〕 |
| --- | ---: | ---: | ---: | ---: |
| Simulated LCP（ms） | 35,366.6／35,365.5／35,292.2 | 35,362.8／35,332.6／35,372.0 | 35,365.5 → 35,362.8 | −3.8／−32.8／+79.8〔−3.8〕 |
| Observed LCP（ms） | 560／591／560 | 1,364／577／558 | 560 → 577 | +804／−14／−2〔−2〕 |
| CLS | 1.0823／1.0823／1.0823 | 0／1.0823／1.0823 | 1.0823 → 1.0823 | −1.0823／0／0〔0〕 |
| Performance Score | 49／49／49 | 73／49／49 | 49 → 49 | +24／0／0〔0〕 |

第一組候選同時出現 Observed LCP 增加 804 ms 與 CLS 降為 0，後兩組未重現。**LCP / CLS Attribution 為 Inconclusive，Field Data 為 N/A。**

## Review、驗收與 Deferred Items

以下為 Sprint 2 的 Review ID。Sprint 1 同號項目見 [Sprint 1 驗收紀錄](sprint-1-acceptance.json)。

| ID | 結果 |
| --- | --- |
| REV-030 | Resolved — Withdrawn。目標圖片初始請求與 bytes 無減量，候選已撤回。 |
| REV-031 | Closed — Inconclusive。成對量測不足以將 LCP／CLS 波動歸因於候選。 |
| REV-032 | Deferred。保留為後續項目，本輪無處置變更。 |

Owner Manual Acceptance 為 PASS，接受 No-change 與撤回決策。各項結果見 [Sprint 2 驗收紀錄](sprint-2-acceptance.json)。LS-AC08 涵蓋 Review、Owner 驗收與文件驗證。Git 與 PR 流程另由 Owner 執行。

- 延續 [Sprint 1 Deferred Items](sprint-1-media-optimization.md#deferred-items-與-sprint-2)，包含 REV-020、REV-027、REV-028、REV-029、MA-F05、MA-F09 及 Pinia／Font Awesome 清理。
- 驗證涵蓋本機 Chrome 的 Desktop／Mobile viewport。實機 Safari／Android、Linux 和正式 CDN 的 Range／MIME／Cache 行為仍待驗證，素材公開發布權限仍待確認。

## Evidence 與重現條件

下列索引相對於 Round 1 證據工作區，由 Owner 本機保存。Repository 提供下列相對檔名供對照。

| 證據 | 相對位置 |
| --- | --- |
| 結構化摘要、LCP 資源、請求、build SHA-256 | `outputs/verification-evidence.json` |
| Round 1 最終 Git 狀態 | `outputs/final-git-status.txt` |
| Before、After Candidate 與候選 diff | `work/before/`、`work/after/`、`work/candidate.patch` |
| CDP runtime、截圖及撤回後 smoke | `work/before-traffic/`、`work/after-runtime/`、`work/final-runtime/` |
| 六輪 Lighthouse 原始報告與 traces | `work/lighthouse/`、`work/traffic-ab-runs.json` |
| 重現腳本與設定 | `work/runtime.cjs`、`work/route-smoke.cjs`、`work/lighthouse.cjs`、`work/baseline-benchmark-config.json` |

在隔離工作區以基準 commit 和相同 lockfile，使用 Node.js 24.23.0、npm 11.21.3、Vite 7.3.8 分別建立 Before 與套用候選 patch 的 Production Build，輸出至不同的 repository 外目錄。以各自的 build 執行 Production Preview，依上節條件量測。Round 3 重用既有量測並完成文件驗證。
