# Sprint 4 Accessibility

**Implementation Acceptance 為 PASS。** 七項修正保留，ChatGPT Round 2 Final Code Review 通過，Blocking Findings 為 0。Owner 已完成 Round 1 人工驗收及 Round 2 人工複驗（6/6 PASS）。Final Documentation Review、Commit／PR、Branch Cleanup 與 Sprint Closure 待完成。

## 目標與範圍

Sprint 4 優先處理影像替代文字、頁面語言、可存取名稱與導覽鍵盤操作。Owner 核准 Feature Branch、本次候選範圍及 Risk-based Verification。Round 2 限於 REV-043。跨 Sprint Deferred Backlog、Navigation Overflow、Carousel 播放重設計、品牌色彩調整、依賴升級、媒體重編碼及部署皆屬範圍外。Round 3 範圍為技術文件和驗收紀錄。

| 項目 | 紀錄 |
| --- | --- |
| Baseline | Sprint 3 合併後的 `main`，`4cec477f22b892cd31fd97d876b104cf1271f67d` |
| Branch | `feature/sprint-4-accessibility` |
| Toolchain | Windows、PowerShell、Node.js 24.23.0、npm 11.21.3、Vite 7.3.8、Chrome 158.0.8127.91、Lighthouse 13.7.0 |

## Round 1

| Finding | 保留修正 |
| --- | --- |
| REV-028 | 首頁資訊型 Carousel 的六張照片各自使用依內容撰寫的 `alt`，裝飾性 Marquee 的六張重複照片使用空 `alt` |
| A11Y-F01 | 設定文件語言 `zh-Hant-TW` |
| A11Y-F02 | 手機導覽按鈕具備「導覽選單」名稱，`aria-expanded` 跟隨選單狀態 |
| A11Y-F03 | Logo 連結具備首頁用途名稱，GOTOP 連結名稱包含可見字樣及回頁首用途 |
| A11Y-F04 | Footer 的 Facebook、Instagram 地點頁及 YouTube 影片圖示連結具備可存取名稱 |
| A11Y-F05 | 交通資訊頁 Google Maps iframe 具備識別地點的 `title` |

## Round 2 — REV-043

Round 1 的 CDP 抽樣記錄到 Logo、最新消息及合作提案，當時未比對完整的六項主導覽。Owner 在人工驗收發現中間四項無法透過 Tab 聚焦。後續用 Baseline 與 Round 1 Production Build 重現相同序列，並在 DOM 確認四項均由未傳入 `route` 的 `NavBtn` 渲染為 `div`，`tabIndex` 為 `-1`，Accessibility Tree 缺少按鈕角色。問題在 Sprint 4 前已存在。Finding 為 High，對應 WCAG 2.1.1 Keyboard。

Round 2 讓四個觸發器使用原生 `button type="button"`，由既有 Reactive State 提供 `aria-expanded`，並加入 `:focus-visible` 外框。Enter／Space 沿用既有 Click Handler。原有 Hover、互斥展開、點擊外部關閉與 Responsive Design 保留。子連結沿用條件渲染，關閉後離開 DOM 與 Tab Order。

| 成品，下拉關閉時 | Tab | Shift+Tab |
| --- | --- | --- |
| Baseline／Round 1 | Logo → 最新消息 → 合作提案 | 合作提案 → 最新消息 → Logo |
| Round 2 | Logo → 最新消息 → 關於洲際 → 交通資訊 → 場地介紹 → 租借服務 → 合作提案 | 合作提案 → 租借服務 → 場地介紹 → 交通資訊 → 關於洲際 → 最新消息 → Logo |

| Dropdown | 從觸發器向前 Tab 的子連結順序與實際抵達路由 | 結果 |
| --- | --- | --- |
| 關於洲際 | 球場介紹 `/about-field` → 多功能運動中心 `/about-multi-function` | PASS |
| 交通資訊 | 路線資訊 `/traffic-info` → 停車場 `/parking-lots` | PASS |
| 場地介紹 | 球場內場 `/field-area` → 球場外圍 `/field-bleacher` | PASS |
| 租借服務 | 區域租借 `/area-rental` → 廣告租借 `/banner-rental` | PASS |

桌機主導覽聚焦 2/6 → 6/6，Dropdown 鍵盤開合 4/4 PASS，子連結聚焦及 Enter 啟用 8/8 PASS，關閉時排除隱藏子連結 4/4 PASS。桌機滑鼠、手機模擬觸控、焦點反向遍歷、視覺比較、Production Build 及 Runtime Smoke 通過。受測範圍無已確認的新增 Accessibility Regression。

## Benchmark 與證據

Lighthouse Accessibility Navigation Audit 使用本機 Production Preview。Desktop 為 1350 × 940、DPR 1，Mobile 為 412 × 823、DPR 1.75。

| Route | Device | Baseline | Round 1 | Round 2 |
| --- | --- | ---: | ---: | ---: |
| Home `/` | Desktop | 79 | 89 | 89 |
| Home `/` | Mobile | 72 | 89 | 89 |
| Traffic `/traffic-info` | Desktop | 77 | 100 | 100 |
| Traffic `/traffic-info` | Mobile | 67 | 100 | 100 |
| Coop `/coop` | Desktop | 90 | 100 | 100 |
| Coop `/coop` | Mobile | 75 | 100 | 100 |
| 六組平均 | | 76.67 | 96.33 | 96.33 |

| Audit ID | Baseline 失敗節點 | Round 1 | Round 2 |
| --- | ---: | ---: | ---: |
| `html-has-lang` | 6 | 0 | 0 |
| `button-name` | 3 | 0 | 0 |
| `link-name` | 18 | 0 | 0 |
| `image-alt` | 14 | 2 | 2 |
| `frame-title` | 6 | 4 | 4 |
| `color-contrast` | 0 | 0 | 0 |
| 合計 | 47 | 6 | 6 |

失敗節點累計減少 87.23%。同一節點可因出現在不同路由或裝置而重複計數，不能用此比例推算獨立問題數或 WCAG Compliance 改善程度。Round 1 與 Round 2 的 Lighthouse 分數及六個 Audit 結果一致。94 個媒體成品的 SHA-256 在 Baseline、Round 1 及 Round 2 皆一致。

Performance A/B 為 N/A。候選集中於語意屬性和原生鍵盤啟用。Round 2 沿用既有載入、面板掛載及路由流程，抽測導覽的座標與尺寸相符。LCP、CLS 與其他效能指標本輪未量測。

## Review History

| ID | 最終處置 |
| --- | --- |
| REV-040 | Resolved |
| REV-041 | Resolved |
| REV-042 | 文件已修正。Escape 未關閉選單是已確認行為。是否構成 WCAG 違規須依實際互動 Pattern、鍵盤操作及焦點流程判斷 |
| REV-043 | Resolved。Owner Manual Re-acceptance PASS |
| REV-044 | Resolved |
| REV-045 | Resolved |

Owner 發現 REV-043 後重新開啟 Round 1 的 AC05（Keyboard／Focus）及 AC08（Code Review）。Round 2 複驗與 Final Code Review 完成後，兩項恢復 PASS。

## 驗證限制

- Round 2 Evidence JSON 的 `indicator` 存有白色 3 px 外框。產生該欄位的 CDP 腳本先取樣，再按 Enter 展開，故此筆數值不能用作展開狀態的證據。另一份 Focus Preview 在等待 300 ms 後，記錄「關於洲際」關閉時白色 2 px，展開後深藍色 2 px。兩筆觀測分開保存，transition 的取樣時機是可能原因，尚未確認。Owner 已通過焦點可見性人工複驗。
- Mobile 人工驗收使用 Chrome DevTools 模擬。Safari、Android 實機及 Screen Reader 未經完整驗證。
- Lighthouse 100 只代表該次自動化檢查的計分結果。Hero Video 的 `video-caption` 為 Informative Audit，字幕是否適用及是否符合要求仍需依影片內容判斷。

## Deferred Findings

| ID | 狀態 | 後續查核 |
| --- | --- | --- |
| A11Y-F06 | Deferred | 樓層圖底圖缺 `alt`，待核對各樓層前景圖與底圖的資訊是否重複 |
| A11Y-F07 | Deferred | 首頁兩個 YouTube iframe 缺名稱，待核實各影片標題或主題 |
| A11Y-F08 | Deferred | Carousel 持續播放，需另評估可用鍵盤操作的暫停控制 |
| A11Y-F09 | Deferred | 受測頁欠缺標題語意，交通及合作頁欠缺 `main` landmark，需盤點共用版型 |
| A11Y-F10 | Deferred | 首頁及 Footer 有按鈕包含連結的結構，需核對整列點擊範圍與焦點 |
| A11Y-F11 | Deferred | 行動選單的 Escape 行為與開關後焦點流程待整體評估 |
| A11Y-F12 | Requires Runtime Verification | 驗證合作表單備註欄的焦點可見性及公司欄多重 label 的朗讀結果 |

其他 Sprint 的 Deferred Backlog 沿用原紀錄及優先順序，包含 [Sprint 3 Review Findings](sprint-3-rendering-performance.md)。

## 工程重點與作品集摘要

- 原生 HTML 語意提供可聚焦性和鍵盤啟用行為。依用途使用按鈕或連結，可沿用既有事件和樣式。
- Informative Image 描述有用資訊，Decorative Image 使用空 `alt`，Functional Image 的可存取名稱表達連結或控制目的。
- Reactive ARIA State 應來自實際開關狀態。正反向焦點順序、子連結的啟用及關閉後的 Tab Order 需用實際操作驗證。
- 本案例以小範圍 Source Diff、三版本重現和人工驗收確認結果。Lighthouse 分數在 Round 2 持平，完整鍵盤走查仍證明主導覽從 2/6 改善到 6/6。

## Acceptance 與 Evidence Index

A11Y-AC01～AC09 為 9/9 PASS，NAV-AC01～AC09 為 9/9 PASS。逐項紀錄及驗收來源見 [Sprint 4 Acceptance](sprint-4-acceptance.json)。

| 證據 | 本機 Evidence Workspace 相對路徑 |
| --- | --- |
| Round 1 Audit／Runtime 彙總 | `outputs/sprint-4-round-1-evidence.json` |
| Round 2 三版本 Runtime、幾何及 Lighthouse 彙總 | `outputs/sprint-4-round-2-evidence.json` |
| Round 2 增量及累計 Patch | `outputs/sprint-4-round-2-incremental.diff`、`outputs/sprint-4-round-2-cumulative.diff` |
| 原始資料及焦點截圖 | `work/before-*-lh.json`、`work/after-*-lh.json`、`work/round2-*-lh.json`、`work/*-rev043.json`、`work/round2-focus-preview.log`、`work/round2-desktop-focus-*.png` |

證據檔位於本機工作區，表中路徑供查找來源。Repository 內的文件索引見 [README](../README.md)。

