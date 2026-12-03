# Sprint 3 Rendering Performance

## 結果與範圍

**Final Result 為 Improved，Candidate 為 Retained，Owner Manual Acceptance 為 PASS（7/7）。** Desktop 交通資訊頁 CLS 中位數由 0.86946 降至 0.68308（−21.44%），目標位移由 0.18638 降至 0（−100%）。

Sprint 3 以 CLS 為優先，調查首頁與交通資訊頁的初始位移、媒體及元件尺寸保留、Coop 溢位與 Rendering Cost。候選限於局部比例保留。共用版型重構、載入策略、Hero／Carousel 行為、依賴與媒體更新、正式部署及實機驗證屬範圍外。Round 1 完成量測與候選驗證，Round 2 為 SKIPPED，Round 3 沿用原始證據完成文件及唯讀驗證。Implementation Acceptance 已通過，Documentation Ready。正式 Sprint Closure 待 ChatGPT Final Review 及 Owner Git／PR 流程完成。

## Repository Integrity

Owner 本次已核准原定範圍、分支、低風險候選與 Targeted Benchmark。Codex 的預設 Sandbox 對 `C:\Github\tibs-optimized` 回報 `Permission denied`。對指定 Repository 的 Gate、Build 和 Preview 透過現有權限機制執行。

| 項目 | 結果 |
|---|---|
| Repository／Before Branch | `C:\Github\tibs-optimized`／`main` |
| Before HEAD | `df09d527c1bb3c9f0d11575481f13cdf1ec7409f` |
| Remote | `https://github.com/yargWang/tibs-optimized.git`。本機 `main`、`origin/main` 與 `ls-remote` 的 `refs/heads/main` 同 SHA |
| Before Working Tree | Clean |
| Current Branch | `feature/sprint-3-rendering-performance` |
| Baseline Tag | `baseline-v0.0.0` 解析至 `babb46781c66814f13dbe5add8790d696a29bb33` |
| Security Configuration | `.npmrc` 為 `strict-allow-scripts=true`，唯一核准條目為 `esbuild@0.27.2`。與安全修復 commit `4ea9db6` 比對 `.npmrc`、`package.json`、`package-lock.json` 無差異 |
| Environment | Windows、PowerShell、Node.js 24.23.0、npm 11.21.3、Vite 7.3.8、Chrome 158.0.8127.91、Lighthouse 13.7.0 |

Sprint 2 的報告索引與歷史腳本指向既有 Lighthouse toolchain。CLI 位於前次工作區的 `files-pasted-by-the-user-tibs/outputs/baseline-v0.0.0/phase-2/toolchain/node_modules/.bin/lighthouse.cmd`，`--version` 回傳 `13.7.0`。執行 Audit 時由 Node 直接呼叫同套件的 `cli/index.js`。npm Cache 有 tarball 紀錄，本輪直接重用已解開的 toolchain。

## Runtime Audit Findings

| ID／Page／Device | Classification／Severity | 歸因及來源 | 修正與決策 |
|---|---|---|---|
| RP-F01／首頁、交通資訊頁／Desktop、Mobile | Confirmed／High | Initial Route 的 lazy import 完成前，App Shell 已把 Footer 放在頁首。Route 掛載後插入 Footer 前方，將它推出 viewport。首頁 Desktop 時序為 Nav／Footer 184 ms、Route 374 ms、位移 391 ms。交通頁 Desktop 分別為 160、239、254 ms。來源 `src/main.js:23`、`src/App.vue:10`、`src/router/index.js:10`、`:60`。Footer 和兩個 Nav 子節點是位移來源。 | Deferred。另行評估 Initial Route 與 Shell 的首次呈現順序，需核准共用啟動行為調整。 |
| RP-F02／交通資訊頁／Desktop、Mobile | Confirmed／Medium | 路線圖 SVG 原生尺寸 1583 × 866，原標記缺少尺寸。Google Map 區塊在圖取得 intrinsic ratio 時移動。Mobile 受影響區塊的可見矩形由 `[60,321,292,502]` 到 `[60,458.859,292,364.141]`，137.859 px 的位移等於圖載入後高度。Desktop 原可見矩形 `[130,427,1075,513]`，其後移出 viewport。單一變數實驗確認補上原始尺寸可消除目標位移。來源 `src/views/TrafficInfoView.vue:21`、`:26`。 | Resolved。保留原始 SVG 寬高屬性。 |
| RP-F03／首頁／Mobile | Potential／Low | 複測有一筆 Video 位移 0.13228，Video rect 由 `[112,0,300,800]` 到 `[0,0,412,800]`，發生於 505 ms，metadata 事件在 510 ms，`hadRecentInput=true`。`src/components/BannerVideo.vue:5`、`:11`。時間相近，因果仍 Inconclusive。 | Deferred。需另做可控制實驗，以確認 CSS sizing 與媒體事件的關係。 |
| REV-029／Coop／Desktop、Mobile | Requires Runtime Verification／Low | Desktop root `scrollWidth/clientWidth=1335/1335`，Mobile 為 `412/412`。Desktop 超出 viewport 的 Swiper 子節點由 `.swiper` 的 `overflow:hidden` 裁切。Mobile 的照片區依 `hidden sm:block` 隱藏。來源 `src/views/CoopView.vue:246`、`:252`。 | 本輪兩個 viewport 未重現頁面 Overflow。若有可重現的寬度或互動狀態，再定位。 |
| RP-F04／首頁、交通資訊頁／Desktop、Mobile | Potential／Low | 四份 Trace 的主 Frame renderer 有 Layout、UpdateLayoutTree、Paint 與部分 50 ms 以上 RunTask。樣本不足以定位可保留的 Rendering Cost 修正。REV-032 未取得直接關聯。 | Deferred。分開保留 rendering breakdown 與 JavaScript timings。 |

Desktop 首頁複測 Footer 的可見矩形從 `[0,0,1335,641.844]` 變為零可見面積，事件值 0.68298，`hadRecentInput=false`。交通頁 Desktop 的複測把 0.00010、0.68298 與 0.18638 三筆納入同一 cluster，共 0.86946。Runtime 以小於 1 秒間隔、小於 5 秒長度計算最大 Session Window，排除 `hadRecentInput=true`，上層 frame 觀測窗約 8 秒。

Mobile Runtime 在首次及複測均回報 0，但原始紀錄有 Footer 位移 1.00000。該事件被 Chromium 標為 `hadRecentInput=true`，即使 CDP 沒有派送操作。Lighthouse 13.7.0 對 viewport emulation 相關旗標另有校正，兩種口徑需各自解讀。這次只取得 Lab Data，Field Data 為 N/A。

| Page／Device | Lighthouse Audit CLS | 首次 Runtime CLS | Runtime 複測 CLS |
|---|---:|---:|---:|
| 首頁 Desktop | 0.68308 | 0.67447 | 0.68298 |
| 首頁 Mobile | 1.00993 | 0 | 0 |
| 交通 Desktop | 0.86946 | 0.67447 | 0.86946 |
| 交通 Mobile | 1.07241 | 0 | 0 |

首次 Audit 的主 renderer Trace，首頁 Desktop／Mobile 的 Layout 約 135.4／130.7 ms，Style Recalculation 約 44.8／14.5 ms，Paint 約 10.6／9.7 ms，50 ms 以上 RunTask 有 1／2 筆。交通 Desktop／Mobile 分別為 Layout 85.6／63.3 ms、Style Recalculation 8.6／6.6 ms、Paint 6.4／4.8 ms，RunTask 有 2／0 筆。各 RunTask 可同時包含 JS 與 Rendering。Lighthouse breakdown 另受裝置模擬及分析範圍影響，原始分類保存在 Trace Summary。

## Implementation Summary

唯一 Source Change 在 `src/views/TrafficInfoView.vue:21`。圖的 `width="1583" height="866"` 與 SVG 原始尺寸及 `viewBox="0 0 1583 866"` 一致。瀏覽器可在圖片載入前用此比例計算 auto height，既有 `w-full h-auto object-contain` 繼續控制響應式尺寸。來源、alt、CSS 及 Loading Strategy 維持原設計。Desktop／Mobile 的最終圖像尺寸各為 1035 × 566.20／252 × 137.86 px，Before 與 Candidate 的圖像及地圖區塊矩形一致，767／768 px 同樣匹配。主要 Footer 位移仍在，另列 Deferred。

## Benchmark Results

Before 為 Gate 確認的 `df09d527` Production Build。Candidate 以同 SHA 加上 `work/candidate.diff` 建構。A/B 均使用同機同版本 Chrome、Lighthouse 13.7.0、Vite Production Preview、`/traffic-info`、headless、simulated throttling、各輪新 Chrome profile 和 Lighthouse 預設儲存空間重設。Desktop 用 Lighthouse Desktop preset（1350 × 940，DPR 1），Mobile 用預設 Mobile profile（412 × 823，DPR 1.75）。第三方請求沿用原設定。每種 Device 的順序是 A/B、B/A、A/B，每輪間隔至少五秒，精確時間見 `work/ab/order.log`。

| 輪次 | CLS | 目標 Shift | Sim. LCP ms | Obs. LCP ms | TBT ms | Score | Style & Layout ms | Rendering ms | Script Evaluation ms |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 01-desktop-before | 0.86946 | 0.18638 | 8769.2 | 599 | 0.0 | 51 | 76.7 | 5.9 | 42.0 |
| 02-desktop-candidate | 0.68308 | 0.00000 | 8605.0 | 605 | 0.0 | 52 | 78.2 | 5.8 | 41.5 |
| 03-desktop-candidate | 0.68308 | 0.00000 | 8770.7 | 654 | 0.0 | 52 | 85.3 | 7.0 | 53.5 |
| 04-desktop-before | 0.86946 | 0.18638 | 8598.4 | 622 | 0.0 | 51 | 75.6 | 6.3 | 40.7 |
| 05-desktop-before | 0.86946 | 0.18638 | 8599.4 | 636 | 0.0 | 51 | 78.8 | 5.7 | 40.2 |
| 06-desktop-candidate | 0.68308 | 0.00000 | 8623.4 | 707 | 0.0 | 52 | 80.4 | 6.9 | 50.0 |
| 07-mobile-before | 1.00993 | 0.00000 | 35335.2 | 596 | 32.0 | 49 | 289.4 | 21.2 | 145.6 |
| 08-mobile-candidate | 1.00000 | 0.00000 | 8058.7 | 718 | 35.0 | 50 | 278.8 | 16.1 | 154.7 |
| 09-mobile-candidate | 1.00000 | 0.00000 | 35380.5 | 654 | 43.0 | 49 | 406.1 | 25.1 | 180.0 |
| 10-mobile-before | 1.07241 | 0.07241 | 35334.8 | 673 | 43.0 | 49 | 271.6 | 22.7 | 145.2 |
| 11-mobile-before | 1.00000 | 0.00000 | 8055.6 | 744 | 38.0 | 50 | 294.5 | 15.5 | 148.3 |
| 12-mobile-candidate | 1.00993 | 0.00000 | 8049.3 | 733 | 41.0 | 49 | 288.2 | 22.6 | 159.1 |

下列各組為 Median [Min–Max]。配對差依三組順序列出，採 B − A。

### Desktop

| 指標 | Before | Candidate | 配對差 |
| --- | --- | --- | --- |
| CLS | 0.86946 [0.86946–0.86946] | 0.68308 [0.68308–0.68308] | -0.18638／-0.18638／-0.18638 |
| 目標 Shift | 0.18638 [0.18638–0.18638] | 0.00000 [0.00000–0.00000] | -0.18638／-0.18638／-0.18638 |
| Sim. LCP ms | 8599.4 [8598.4–8769.2] | 8623.4 [8605.0–8770.7] | -164.2／172.3／24.0 |
| Obs. LCP ms | 622 [599–636] | 654 [605–707] | 6／32／71 |
| TBT ms | 0.0 [0.0–0.0] | 0.0 [0.0–0.0] | 0.0／0.0／0.0 |
| Score | 51 [51–51] | 52 [52–52] | 1／1／1 |
| Style & Layout ms | 76.7 [75.6–78.8] | 80.4 [78.2–85.3] | 1.5／9.7／1.6 |
| Rendering ms | 5.9 [5.7–6.3] | 6.9 [5.8–7.0] | -0.1／0.7／1.2 |
| Script Evaluation ms | 40.7 [40.2–42.0] | 50.0 [41.5–53.5] | -0.5／12.8／9.8 |

### Mobile

| 指標 | Before | Candidate | 配對差 |
| --- | --- | --- | --- |
| CLS | 1.00993 [1.00000–1.07241] | 1.00000 [1.00000–1.00993] | -0.00993／-0.07241／0.00993 |
| 目標 Shift | 0.00000 [0.00000–0.07241] | 0.00000 [0.00000–0.00000] | 0.00000／-0.07241／0.00000 |
| Sim. LCP ms | 35334.8 [8055.6–35335.2] | 8058.7 [8049.3–35380.5] | -27276.5／45.7／-6.3 |
| Obs. LCP ms | 673 [596–744] | 718 [654–733] | 122／-19／-11 |
| TBT ms | 38.0 [32.0–43.0] | 41.0 [35.0–43.0] | 3.0／0.0／3.0 |
| Score | 49 [49–50] | 49 [49–50] | 1／0／-1 |
| Style & Layout ms | 289.4 [271.6–294.5] | 288.2 [278.8–406.1] | -10.6／134.5／-6.4 |
| Rendering ms | 21.2 [15.5–22.7] | 22.6 [16.1–25.1] | -5.1／2.4／7.1 |
| Script Evaluation ms | 145.6 [145.2–148.3] | 159.1 [154.7–180.0] | 9.1／34.9／10.8 |

### Regression Assessment

Desktop Observed LCP 三組均上升（+6、+32、+71 ms），列為 REV-037 Regression Signal，因果 Inconclusive。Mobile 的整頁 CLS 改善幅度 Inconclusive，目標 Shift 在 Before 僅一輪重現，Candidate 三輪均未出現。兩版 Mobile Simulated LCP 皆落入約 8 秒或 35 秒區間，Observed LCP 未呈現相同幅度，Simulated LCP 中位差無法歸因於候選。各組亦保留 Style & Layout、Rendering 與 Script Evaluation 的差異。Field Data 為 N/A。

## Automated Verification

- Round 1 的 Before／Candidate Production Build 均 Exit 0。既有 npm scripts 為 dev、build、preview，Lint／Test 為 N/A。
- Traffic Info Desktop／Mobile 及 767／768 px Smoke 通過。地圖 iframe 與路線圖在 12 輪都回 HTTP 200。首頁 Hero 播放及可見 Carousel 自動換頁已驗證。
- 首頁 Mobile 首次最終 Smoke 曾出現 CPBL SVG 的 `net::ERR_NO_BUFFER_SPACE`，相同設定的 Before／Candidate 重試及後續播放 Smoke 均未重現。歸因 Inconclusive。
- Round 1 Before／Candidate 的 94 個 Production 媒體成品相對路徑及 SHA-256 全數相符。Round 3 核對既有 manifest、Source Diff 和 Git 完整性，並由 12 份原始報告重算已保存的統計。

## Self Review

Blocking Findings 為 0（依 Owner 確認的 ChatGPT 報告審查）。Round 3 已核對實際 Source Diff。最終 ChatGPT Review 待完成，Owner Manual Acceptance 已確認 7/7。

### Review Findings 與 Deferred Items

RP-F01 對應 REV-036，RP-F05 對應 REV-038，各自計為同一項 Finding。

| ID | 狀態與決策 |
| --- | --- |
| REV-033 | Resolved — Repository Access |
| REV-034 | Resolved — Owner Scope Approval |
| REV-035 | Resolved — Lighthouse 13.7.0 Recovery |
| REV-036 | Confirmed / Deferred — RP-F01 — App Shell 首次 Route 掛載與 Footer Layout Shift |
| RP-F02 | Resolved — 路線圖尺寸保留，候選 Retained |
| REV-037 | Inconclusive / Non-blocking — Desktop Observed LCP Regression Signal |
| REV-038 | Confirmed / Deferred — RP-F05 — 768 px Navigation Overflow |
| REV-039 | Inconclusive / Non-blocking — 首頁 Mobile SVG 單次載入錯誤 |
| RP-F03 | Potential / Deferred — Mobile Hero Video 位移 |
| RP-F04 | Potential — Rendering Cost 證據不足以支持修改 |
| REV-029 | 未於受測條件重現文件級 Overflow，保留待驗證 |
| REV-032 | 未取得直接 Rendering Performance 歸因，未納入 |

## Acceptance Matrix

| ID | Status | 證據及限制 |
| --- | --- | --- |
| RP-AC01 | PASS | Repository、分支、Before SHA、Remote main、Baseline Tag 與安全設定已核對。 |
| RP-AC02 | PASS | 首頁與交通資訊頁的 Trace、CLS session windows、DOM 時序及 Mobile 旗標限制已記錄。 |
| RP-AC03 | PASS | Desktop 三組配對均消除 0.18638 的目標 Shift。Mobile Before 僅一輪重現。 |
| RP-AC04 | PASS | 路線圖與 Google Map 區塊的最終幾何、767／768 px 邊界與首頁播放行為已驗證。 |
| RP-AC05 | PASS | Round 1 Production Builds、Runtime Smoke 通過。Lint／Test 為 N/A。 |
| RP-AC06 | PASS | 12 輪 A/B 完成。Desktop Observed LCP 為 Regression Signal，因果為 Inconclusive。 |
| RP-AC07 | Conditional Pass | Owner 確認 ChatGPT 報告層級審查 Blocking Findings 0。Round 3 實際 Source Diff 與證據一致。ChatGPT Final Review 待完成。 |
| RP-AC08 | PASS | Owner 已確認全部七項人工驗收通過（7/7）。 |
| RP-AC09 | PASS | Round 3 Markdown 連結、JSON、12 輪原始資料、Evidence Paths、94 個媒體 Hash 清單及 Git 差異已驗證。 |

結構化紀錄見 [Sprint 3 驗收紀錄](sprint-3-acceptance.json)。

## Evidence Index

以下路徑相對於 `C:\Users\Yarg\Documents\Codex\2026-12-03\files-pasted-by-the-user-tibs-5`。證據存於獨立工作區。

| 證據 | 相對路徑 |
| --- | --- |
| Before／Candidate Build、差異及紀錄 | `work/before`、`work/candidate`、`work/candidate.diff`、`work/build-before.log`、`work/build-candidate.log` |
| Runtime Audit、Trace 與截圖 | `work/before-audit`、`work/runtime-confirmation`、`work/before-pilot`、`work/candidate-pilot` |
| 12 輪 Lighthouse JSON、Trace、DevTools log 與截圖 | `work/ab`、`work/ab/order.log`、`work/ab-summary.json`、`work/ab-summary.txt` |
| Round 1 最終 Smoke、媒體 Hash 與 Git 狀態 | `work/final-smoke`、`work/media-integrity.txt`、`work/final-git-status.txt` |
| 量測及彙總腳本 | `work/audit.cjs`、`work/benchmark.ps1`、`work/ab-summary.cjs` |

## Final Git Status

HEAD 為 `df09d527c1bb3c9f0d11575481f13cdf1ec7409f`，分支為 `feature/sprint-3-rendering-performance`。最終差異包含一份已保留的 Vue Source Change 與三份 Sprint 3 文件。候選 Git blob 為 `c26fefac0998b2dcd0ba33a6f8bba3949600aad4`。

