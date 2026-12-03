# Performance Review Gate — REV-036 / RP-F01

**Final Result 為 No-change，Gate Decision 為 Deferred，Sprint 6 Readiness 為 READY。** Owner 已接受 REV-036 為已知限制，Manual Acceptance 5/5 PASS。候選已完整撤回，Additional Implementation SKIPPED。Final Documentation Review 為 PASS（Report-level），Gate Acceptance 為 PASS。Gate Closure 待 Owner PR Merge 與 Branch Cleanup。

| 項目 | 紀錄 |
| --- | --- |
| Base HEAD | `e0e55570bcb507d4b954984442d117a45016a9ce` |
| Branch | `fix/performance-review-rev-036` |
| Round 1 Evidence Review | PASS，Report-level |
| Round 2 Evidence Review | PASS，Report-level |
| Candidate Decision | Revert |
| Finding Status | Confirmed / Deferred |

## Gate Summary 與 Round 1 Evidence

Sprint 3 將初始 App Shell 與 lazy Route 的掛載時序列為 RP-F01，Review ID 為 REV-036。當初候選只獲准保留交通路線圖的原始尺寸。調整共用啟動順序需另行核准，因此 Deferred。原始定義、Trace 與 Review 記錄見 [Sprint 3 Report](sprint-3-rendering-performance.md) 與 [Sprint 3 Acceptance](sprint-3-acceptance.json)。

現行 `src/main.js:19–25` 安裝 Router 後立即 mount。`src/App.vue:9–11` 把 Footer 排在 `router-view` 後方。`src/router/index.js:10,60` 的首頁和交通資訊頁採 lazy import。當 Shell 先呈現而初始 Route 尚未插入，Footer 可出現在頁首，並於 Route 掛載後移出 viewport。本 Gate 評估能否消除該位移，同時維持整體載入與導覽體驗。

Round 1 於 Desktop／Mobile、首頁／交通頁各進行三輪 CDP 冷啟動。桌機首頁 **3/3** 重現 Footer 位移，Shell 先於 Route **178～193 ms**，目標事件 **0.68298**，CDP CLS **0.68308**。桌機交通頁 **0/3**。手機首頁與交通頁各 **1/3**，兩筆事件值均為 **1.00000**，Chrome 標記 `hadRecentInput=true`，依 CDP CLS 計算規則排除。手機實機與 Field Data 待驗。

## Round 2 — Candidate Experiment

候選僅修改 `src/main.js`。初次 mount 等待 `router.isReady()`，以 5 秒 fallback 讓等待中的導覽仍能呈現 Shell。初始導覽拒絕時呈現 Shell，沿用 Vue Router 錯誤回報。單一 Promise settlement 確保只 mount 一次，Plugin Registration 與 lazy imports 沿用原設定。

主批次為 **24 次**，首頁及交通頁的 Desktop／Mobile 各三組 Before／After，順序 A/B、B/A、A/B。補測為 **18 次**，涵蓋桌機首頁、手機首頁及手機交通頁，各三組 Before／After，順序 B/A、A/B、B/A。總計 **42 次**。兩版 Production Build 均 PASS，各 192 modules、0 warnings。CDP 使用 Chrome 158.0.8127.91、冷快取、新 profile 與約 8 秒觀測窗。

| Scope | 指標 | Before → After | 差異 |
| --- | --- | --- | --- |
| 主批次，桌機首頁，每版 3 筆 | CDP CLS 中位數 | 0.68308 → 0 | −0.68308（−100%） |
| 主批次，桌機首頁 | Footer Shift 輪數 | 2/3 → 0/3 | −2 輪 |
| 補測，桌機首頁 | Footer Shift 輪數 | 1/3 → 0/3 | −1 輪 |
| 主批次，手機交通頁，每版 3 筆 | FCP 中位數 | 240 → 340 ms | +100 ms（+41.7%） |
| 補測，手機交通頁，每版 3 筆 | FCP 中位數 | 328 → 356 ms | +28 ms（+8.5%） |
| 合併，手機交通頁，每版 6 筆 | FCP 中位數 | 248 → 354 ms | +106 ms（+42.7%） |

手機交通頁六組配對的 FCP 增量為 **+136／+100／+44／+20／+24／+252 ms**。合併中位數差以各版六筆數值分別取中位數後相減。FCP 或 LCP 中位數增加 **超過 10% 且超過 100 ms** 時觸發 Regression Review。此雙門檻是本專案的工程決策標準，官方 Web Vitals 的評估口徑另有定義。

After 在 Desktop／Mobile 各通過 13/13 Routes，合計 **26/26 PASS**，涵蓋 Deep Link、Refresh 與 Back／Forward。**97 個**媒體及字型成品的 SHA-256 一致。隔離式初始 Home Route Chunk Failure 在兩版均產生 `net::ERR_FAILED` 與 dynamic import `TypeError`，Shell 可見，仍可切換交通頁，解除故障後可重載首頁。After 的暫停回應測試確認約 5 秒 fallback 掛載 Shell 一次，放行後 Route 恢復，Shell 維持單次掛載。

## Final Decision 與 Review

- **Revert。** 手機交通頁合併 FCP 達 Regression Review 雙門檻。候選完整撤回，Base HEAD 的 Source Code 維持原樣，無保留的 Candidate Performance Gain。
- **Deferred。** REV-036 / RP-F01 仍為 Confirmed。Owner 接受這項已知限制，以 Base HEAD 的原始行為作為 Sprint 6 準備依據。Sprint 6 Readiness 為 READY，Additional Implementation SKIPPED。
- **Finding ID。** Sprint 4 已使用 REV-045，原紀錄見 [Sprint 4 Report](sprint-4-accessibility.md) 與 [Sprint 4 Acceptance](sprint-4-acceptance.json)。本候選的手機交通頁 FCP Regression 與 Revert Resolution 以 PG-FIX-AC05／AC06 追蹤。REV-038 與其他 Deferred Findings 沿用原狀。
- **Review。** Round 1／2 均為 Report-level Evidence Review PASS。Candidate Source Code Review 未完成。Owner Manual Acceptance 5/5 PASS 屬撤回及決策驗收，候選 AC05、AC06 仍為 FAIL。Final Documentation Review 為 PASS（Report-level），Blocking Findings 為 0，Commit Readiness 為 PASS。Candidate Acceptance 為 FAIL / REVERTED。

## Acceptance 與 Revert Integrity

PG-AC01～AC14 為 PASS。PG-FIX-AC05、AC06 為 FAIL，AC11 為 PENDING，AC12 為撤回及決策驗收 PASS。逐項紀錄見 [Gate Acceptance](performance-review-rev-036-acceptance.json)。

Revert Integrity Verification 為 PASS。Round 2 反向套用完整候選 patch 後，HEAD 仍為 Gate Base，工作樹乾淨。Round 3 再核對所有非授權路徑相對 Base HEAD 無差異，`src/main.js` 與 Base blob 一致，Dependencies、Lockfile 與既有報告無差異。工作樹只包含三份授權文件。

## Evidence Index 與 Limitations

下列路徑相對於本機 Gate Evidence Workspace，ZIP 內部索引另列。Repository 文件入口見 [README](../README.md)。

| 證據 | Evidence Workspace 相對路徑 |
| --- | --- |
| Round 1 Runtime 彙總與原始 CDP | `outputs/rev-036-targeted-runtime-evidence.json`、`work/rev-036-gate/round-{1,2,3}/*-runtime.json` |
| Round 2 完整候選 Patch | `outputs/rev-036-round-2-candidate.patch` |
| A/B Raw Evidence 與執行順序 | `outputs/rev-036-round-2-raw-evidence.zip`，內含 `ab/`、`supplement/`、`supplement-mobile/`、`supplement-traffic/` |
| 逐輪資料與統計 | `outputs/rev-036-round-2-runs.csv`、`outputs/rev-036-round-2-verification.json` |
| Build Logs | Raw Evidence ZIP 中的 `before-build.log`、`after-build.log` |
| Fault Injection | Raw Evidence ZIP 的 `smoke/`，含失敗、恢復及 timeout fallback 的 JSON 和畫面 |
| Revert Integrity | Round 2 Final Git Status，及本輪 [Gate Acceptance](performance-review-rev-036-acceptance.json) 的 `revertIntegrityVerification` |

本 Gate 僅取得 Lab Data，Mobile 使用 Chrome Emulation，Field Data 為 N/A。未執行全站 Final Benchmark。候選的 CLS 差值屬實驗成品，撤回後保留於證據供審查。

