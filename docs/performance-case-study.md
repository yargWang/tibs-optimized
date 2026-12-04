# TIBS 效能案例研究

## Problem

首頁需處理大型影片與圖片，交通頁有可重現的版面位移，依賴稽核亦有待處理項目。原始團隊交付既有網站與功能，我負責後續優化與驗證。

## Investigation

以 baseline `babb46781c66814f13dbe5add8790d696a29bb33` 與 final `5a7153a88b662b018bb7cd8c2de621602e2a0183` 比較。用成品清冊定位大型檔案，用 Network Transfer 觀察導航量測窗，並以 layout-shift trace 定位交通頁圖片。以相同 scope 比較依賴稽核。

## Implementation

靜音 Hero 使用 fast-start H.264 衍生檔，保留原始公開影片與音軌。指定輪播圖使用響應式 WebP，交通圖補原始尺寸。依賴修補後以 lockfile 與安裝腳本 allowlist 固定重現條件。可及性改善涵蓋語意、鍵盤導覽與焦點。Sprint 2 的 lazy-loading 候選節省 0 bytes，採 No-change。REV-036 的桌機候選消除目標位移，但手機交通頁 FCP 由 248 升至 354 ms，因此 Candidate Rollback。兩個撤回候選均不列入成果。

## Verification

在同一台 Windows 電腦以各版本的 production preview、相同 Lighthouse 13.7.0 設定與成對樣本比較。Round 1 為 18 pairs／36 samples，Round 2 為 6 pairs／12 samples，合計 **24 pairs／48 samples**。兩輪分別核對 145 與 48 份原始檔 SHA-256，共 **193 files verified**。52/52 功能 smoke 來自兩版本各測 13 條路由與桌機／手機 viewport。以上為 Sprint 6 歷史證據。

## Results

| 指標 | Baseline → Final |
|---|---|
| Production Build | 151,246,995 → 126,425,186 bytes（−16.41%） |
| Hero MP4 | 43,557,410 → 8,171,974 bytes（−81.24%） |
| Desktop Home Transfer Median | 62,382,891 → 30,757,969 bytes（−50.69%） |
| Mobile Home Transfer Median | 68,533,712 → 26,676,267 bytes（−61.08%） |
| npm Audit Full／Production-only | 12 → 0／9 → 0，對應當時的公告 |
| Lighthouse Accessibility | 6/6 組改善 |
| Functional Smoke Test | 52/52 PASS |

## Trade-offs

- **Improved with Known Trade-offs／Conditional Acceptance**，14 項驗收為 **13 PASS／1 PARTIAL**。FB-AC04 PARTIAL。
- REV-053（手機交通頁 Performance）及 REV-054（手機交通頁 TBT）為 **Inconclusive**，採分輪解讀。
- REV-055 為 **Confirmed Lab Regression／Deferred**。手機合作提案頁 TBT 中位數 269.5 → 369.5 ms（+37.1%），根因信心低，Owner 已接受延期。
- REV-056 為 **Accepted Limitation**。補測時部分作業重疊，可能影響手機交通頁第三對 Final 樣本，保留樣本及分輪統計。
- **Historical Evidence Limitations**（REV-048）涉及早期 Sprint 原始證據缺失，沿用報告層級查核。**Field Data N/A**。效能敘述限本機 Lab 與建置指標，可及性敘述限受測稽核及互動範圍。

[最終 Benchmark](sprint-6-final-performance-benchmark.md) · [驗收 JSON](sprint-6-acceptance.json) · [Sprint 2](sprint-2-loading-strategy.md) · [REV-036](performance-review-rev-036.md)

## Sprint 7 發布驗證

Vercel Hobby Git Integration 的 Preview Candidate 為 `2463e2d4ce2397b802f30171971c2631be5a8cf5`。尾斜線修正通過 308 → 200，REV-067 修正既有 Dropdown Escape 與焦點恢復問題，最終 Preview 路由 52/52。這批 Smoke 屬發布驗證。Sprint 6 Benchmark 仍以 `5a7153a88b662b018bb7cd8c2de621602e2a0183` 為受測版本。REV-067 同工具鏈本機建置增加 147 B，All JS gzip 增加 22 B，取捨已獲接受。正式站在 Merge Commit 45490d924754665b6bc97da14200467f94c2a50b 驗證，與 Preview 的應用程式、依賴及 Hosting 設定一致。正式路由 52/52，REV-067 四組通過，Owner Production Acceptance 6/6 PASS。最終驗收為 Conditional Acceptance，Safari Desktop、iOS Safari、Android Chrome 實機未測。[Sprint 7 報告](sprint-7-portfolio-delivery.md)
