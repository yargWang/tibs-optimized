# TIBS｜臺中洲際棒球場資訊網站

**Vue 3 前端工程作品集｜在既有團隊專案上改善媒體、渲染、依賴安全與可及性，並用成對量測驗證改動。**

`Vue 3` · `JavaScript` · `Vite` · `Vue Router` · `Tailwind CSS v4`

## 專案介紹

TIBS 是臺中洲際棒球場的資訊與租借導覽網站。訪客可以查詢球場與周邊設施、交通停車方式、場地與廣告租借資訊，以及合作提案。原始團隊完成網站的版型、內容與功能，我接手既有專案進行前端優化與回歸驗證。

## Live Demo 與截圖

[正式 Live Demo](https://tibs-optimized.vercel.app/) 已部署於 Vercel Hobby。**Final Production Verification PASS、Owner Production Acceptance 6/6 PASS**，最終驗收為 **Conditional Acceptance**。正式站驗證屬 Sprint 7，本文的效能數字沿用 Sprint 6 本機 Benchmark。[Sprint 7 交付報告](docs/sprint-7-portfolio-delivery.md#正式部署與驗收)

## 效能重點

- **首頁傳輸中位數**：桌機降低 **50.69%**，手機降低 **61.08%**。
- **媒體與建置體積**：首頁 Hero MP4 縮小 **81.24%**，Production Build 縮小 **16.41%**。
- **驗證覆蓋**：六組 Lighthouse Accessibility 分數均改善，Sprint 6 的兩個版本各測 13 條路由與兩種 viewport，合計 **52/52** 路由 smoke 檢查通過。

以上為 Sprint 6 的本機 Lab 與建置結果。[完整量測與取捨](docs/performance-case-study.md)

## 專案背景與優化目標

首頁有大型影片與圖片，交通資訊頁出現可重現的版面位移，依賴稽核也有待處理項目。我的目標是降低資產負擔、穩定版面與互動，在保留既有導覽和租借功能的前提下，用可重現的證據決定哪些改動值得保留。

## 我的貢獻

| 工程面向 | 完成的工作 |
|---|---|
| Media Asset Optimization | 將首頁 Hero 重編碼為靜音、fast-start H.264，保留原始公開影片路徑及音軌。為指定輪播圖加入多尺寸 WebP。 |
| Rendering Performance | 用 layout-shift trace 定位交通頁路線圖，補上原始圖片尺寸以預留空間。 |
| Dependency Security | 依影響範圍修補依賴，保留 lockfile，限制安裝腳本並分開驗證 Full 與 Production-only npm Audit。 |
| Accessibility 與 Code Quality | 補強鍵盤導覽、焦點管理及可及名稱，清理未使用的元件、bindings 與冗餘圖示註冊。 |

## 工程挑戰與決策

- **Sprint 2 No-change**：交通頁的 native lazy-loading 候選在桌機與手機皆節省 0 bytes，因此撤回。
- **REV-036 Candidate Rollback**：候選消除了桌機首頁的目標位移，但手機交通頁 FCP 中位數由 248 升至 354 ms，因此完整撤回。此案例用來說明跨頁、跨裝置的回歸門檻。

[Sprint 2 驗證](docs/sprint-2-loading-strategy.md) · [REV-036 決策紀錄](docs/performance-review-rev-036.md)

## Before / After Benchmark

| Sprint 6 指標 | Baseline | Final | 變化 |
|---|---:|---:|---:|
| Production Build | 151,246,995 bytes | 126,425,186 bytes | −16.41% |
| 首頁 Hero MP4 | 43,557,410 bytes | 8,171,974 bytes | −81.24% |
| 桌機首頁傳輸中位數 | 62,382,891 bytes | 30,757,969 bytes | −50.69% |
| 手機首頁傳輸中位數 | 68,533,712 bytes | 26,676,267 bytes | −61.08% |
| Full npm Audit | 12 | 0 | 當時公告快照 |
| Production-only npm Audit | 9 | 0 | 當時公告快照 |

## 技術重點

以相同工具鏈與條件進行同機 A/B，比較建置體積、導航傳輸、渲染與可及性。Sprint 6 共 **24 pairs／48 samples**，原報告記錄兩輪共 **193 份原始檔**通過 SHA-256 核對。品質門檻涵蓋成對量測、跨頁與裝置回歸，以及路由 smoke 檢查。[Benchmark 報告](docs/sprint-6-final-performance-benchmark.md) · [Acceptance JSON](docs/sprint-6-acceptance.json)

## 系統架構

Vue Router 以 HTML5 History 管理 **13 條路由**，各 View 透過動態 import 載入。頁面組合共用 Vue 元件，租借資料來自本地 JSON，租借狀態及書籤由 Vue composables 管理，使用 localStorage 持久化。Vite 打包引用的媒體並複製 `public/` 資產。[架構說明](docs/architecture-overview.md)

## Tech Stack

- **UI**：Vue 3、JavaScript、Tailwind CSS v4。
- **路由與建置**：Vue Router、Vite。
- **共享狀態**：Vue composables、localStorage。Pinia 已列入安裝依賴，目前應用未註冊或使用 Pinia store。

## Getting Started

建議沿用 Sprint 6 的 Node 24.23.0 與 npm 11.21.3，在專案根目錄執行。

```sh
npm ci
npm run dev
```

本機預覽正式建置產物。

```sh
npm run build
npm run preview
```

## 已知限制

- Sprint 6 結果為 **Improved with Known Trade-offs／Conditional Acceptance**，驗收 **13 PASS／1 PARTIAL**，其中 **FB-AC04 PARTIAL**。
- **REV-055 Confirmed Lab Regression／Deferred**：手機合作提案頁 TBT 中位數 **269.5 → 369.5 ms（+37.1%）**，根因信心低。REV-053／054 為 Inconclusive，REV-056 為 Accepted Limitation，手機交通頁維持分輪解讀。
- **Field Data N/A**。早期 Sprint 的部分原始證據缺失（Historical Evidence Limitations），沿用報告層級查核。可及性結論限受測自動稽核與互動範圍，正式 CDN 抽測已通過，Safari Desktop、iOS Safari 與 Android Chrome 實機因 Owner 缺少設備而未測，手機驗證主要採 Edge viewport 模擬。[已知取捨與證據限制](docs/performance-case-study.md#trade-offs)

## 技術文件與 Sprint 歷史

[效能案例](docs/performance-case-study.md) · [系統架構](docs/architecture-overview.md) · [雙語履歷](docs/resume-description.md) · [面試筆記](docs/interview-notes.md)

Sprint 0～6 與 REV-036 Gate 已結案。Sprint 7 完成正式站交付驗證，路由 52/52、REV-067 桌機 Dropdown 4/4、媒體與 CDN 抽測通過。Release Tag 與 Project Closure 待完成。

- [Sprint 0.3 Dependency Security](docs/sprint-0.3-dependency-security.md)
- [Sprint 1 Media Optimization](docs/sprint-1-media-optimization.md) · [Acceptance](docs/sprint-1-acceptance.json) · [Encoding Manifest](docs/sprint-1-encoding-manifest.json)
- [Sprint 2 Loading Strategy](docs/sprint-2-loading-strategy.md) · [Acceptance](docs/sprint-2-acceptance.json)
- [Sprint 3 Rendering Performance](docs/sprint-3-rendering-performance.md) · [Acceptance](docs/sprint-3-acceptance.json)
- [Sprint 4 Accessibility](docs/sprint-4-accessibility.md) · [Acceptance](docs/sprint-4-acceptance.json)
- [Sprint 5 Code Quality](docs/sprint-5-code-quality.md) · [Acceptance](docs/sprint-5-acceptance.json)
- [REV-036 Performance Review Gate](docs/performance-review-rev-036.md) · [Acceptance](docs/performance-review-rev-036-acceptance.json)
- [Sprint 6 Final Performance Benchmark](docs/sprint-6-final-performance-benchmark.md) · [Acceptance](docs/sprint-6-acceptance.json)

- [Sprint 7 Portfolio Delivery](docs/sprint-7-portfolio-delivery.md) · [Acceptance](docs/sprint-7-acceptance.json)

## Credits & License

原始網站為 Digi-Pack 團隊成果。Git 歷史保留 Mina-cy、yarg、yarghub 等作者識別，完整名單、角色與對外署名待確認。場館原有版權聲明保留於 [Footer](src/components/Footer.vue)。

**Legal Readiness：PASS — Owner Attested。** Owner 已確認本輪發布準備所需的原始碼、媒體及作品集使用權限。
