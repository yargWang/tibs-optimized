# Sprint 7｜作品集交付與發布驗收

**Final Preview Runtime Review：PASS。Owner Preview Acceptance：Conditional Acceptance（6 PASS／3 NOT TESTED）。Confirmed Release Blockers：0。** Legal Readiness 為 **PASS — Owner Attested**。Standard Protection 已由 Owner 恢復，正式發布尚未核准。[驗收 JSON](sprint-7-acceptance.json)

## 作品集交付與部署架構

完成面向招募的 README、效能案例、系統架構、雙語履歷與面試筆記。原始 Digi-Pack 團隊網站與個人在媒體、渲染、依賴安全、可及性及驗證的貢獻分列。[README](../README.md) · [效能案例](performance-case-study.md) · [架構](architecture-overview.md) · [履歷](resume-description.md) · [面試筆記](interview-notes.md)

Vercel Hobby 透過 Git Integration 建立 Preview。Vite 使用 `npm run build` 輸出 `dist`，根路徑提供靜態資產。Vue Router 使用 HTML5 History，限定 rewrite 支援已知頁面與符合格式的租借 URL，缺少的靜態檔案維持 404。固定 Preview URL 用於驗證，正式交付網址待發布核准後確認。[Vercel 設定](../vercel.json) · [Router](../src/router/index.js)

## Candidate 歷程

| Candidate | SHA | 變更與證據 |
|---|---|---|
| 1 | `e19f7b0d8e74e4c9bbbab2c886d3681d3b9b8fed` | 作品集與 Hosting 設定完成，Preview 發現尾斜線 404。 |
| 2 | `644b7b6bfd418e8c3b74842efe021a9fe42668d2` | 加入 trailingSlash: false，修正尾斜線。路由與 Carousel PASS，確認既有 Dropdown Escape 缺口。 |
| 3 | `2463e2d4ce2397b802f30171971c2631be5a8cf5` | 只改 Nav.vue，修正 Escape 和焦點還原。解除本次 Authentication 後完成最終 Preview 驗證。 |

**Deployment Integrity**：Owner 以 MA-09 確認 PASS。可取得的原始證據包括本機 Git HEAD、父 commit、單檔 diff，及固定 Preview 的 HTTP 標頭、資產回應與執行結果。Dashboard 截圖未隨證據提供供獨立審閱。Deployment ID、Dashboard 完整 Source SHA、Build Logs 及部署端 Node／npm 均 Pending。上述欄位與 Owner Attestation 分開記錄。

## 最終 Preview 驗證

- **REV-062**：`/news/` 與 `/area-rental-inner/3.5F-1/` 皆 **308 → 200**，最終 URL 無尾斜線且 Vue Router 已掛載。缺 JS、JPG、MP4 與未知頁面均為 404。
- **52/52 PASS**：Edge Chromium 158.0.4370.45，13 路由 × 1350×940／412×823 viewport × 直接進入／刷新。無逾時、阻擋性 Console Error 或同源資產失敗。原始工具將 15 筆 JS **HTTP 304** 列為失敗，複核其主文件為 200、JS MIME 正確且 Vue 已掛載，屬正常快取重驗。原始與複核紀錄分開保留。
- **Media／Cache**：原片與 hashed Hero 均為 `video/mp4`。起始及中段 Range 均為 **206**，`Content-Range` 正確且各回應 2 bytes。Edge 桌機及手機 viewport 的 Hero 在無互動下播放並推進。保留 HTML、JS／CSS、JPG、MP4 重複請求的快取標頭。
- Carousel 與第三方 HTTP 引用 Candidate 2。第三方內容互動由 Owner 以 MA-05 驗收。

### REV-067 Accessibility Correction

Sprint 4 REV-042 已記載 Escape 無法關閉選單。Sprint 4、Sprint 6 和修正前的 `Nav.vue` blob 一致，分類為 **Existing Accessibility Issue**。桌機共用容器的 `@keydown.esc` 沿用既有 state 關閉選單，再將焦點還給觸發按鈕。[Sprint 4](sprint-4-accessibility.md) · [Nav.vue](../src/components/Nav.vue)

同條件本機驗收 **Before 0/4 → After 4/4**。Candidate 3 Preview 四組均通過 Enter／Space、Tab／Shift+Tab、Escape、焦點恢復與 `aria-expanded` 更新。滑鼠、Outside Click 和行動導航通過，AX-08 引用相同修正內容的本機 listener 證據。

### Benchmark 與建置取捨

Sprint 6 Benchmark Tested Commit 為 `5a7153a88b662b018bb7cd8c2de621602e2a0183`，結果維持 **Improved with Known Trade-offs**。Sprint 7 Preview Candidate 為 `2463e2d4ce2397b802f30171971c2631be5a8cf5`。前後同工具鏈的本機 Production Build **126,425,186 → 126,425,333 bytes（+147 B）**，All JS gzip **316,477 → 316,499 bytes（+22 B）**，ChatGPT 已接受此取捨。Sprint 6 Benchmark 沿用歷史紀錄。[Sprint 6 報告](sprint-6-final-performance-benchmark.md) · [Sprint 6 Acceptance](sprint-6-acceptance.json)

## REV-057～REV-067 Closure

| ID | CLOSED 證據 |
|---|---|
| REV-057 | 核對 Hobby 非商業個人用途條件，核准範圍為作品集 Preview。 |
| REV-058 | Round 2 僅準備本機設定。Git Integration Preview 由 Owner 另行核准。 |
| REV-059 | Candidate 3 缺 JS、JPG、MP4 與未知頁面均為 404。格式合法的未知租借 ID 由 SPA 顯示找不到場地。 |
| REV-060 | 重算平台加權分數為 Vercel 87、Netlify 77、GitHub Pages 58、Cloudflare Pages 55。 |
| REV-061 | 固定 Preview 的 Authentication 302 於授權續測後變為 200，Owner 驗收後已恢復 Standard Protection。 |
| REV-062 | Candidate 2 加入 trailingSlash: false。Candidate 3 確認有效尾斜線 URL 回傳 308 → 200，Vue Router 掛載。 |
| REV-063 | 先前四筆手機逾時未重現。Candidate 3 路由矩陣 52/52，前輪原因未確定。 |
| REV-064 | Candidate 3 桌機與手機 viewport 的 Hero 均在無互動下播放並推進。 |
| REV-065 | Carousel 實際拖曳通過於 Candidate 2，Dropdown 鍵盤缺口由 REV-067 完成。 |
| REV-066 | 新舊 Preview 與本機修正證據分開保留，SHA-256 Manifest 已核對。 |
| REV-067 | 既有可及性問題。Escape 關閉與焦點恢復本機 Before 0/4 → After 4/4，Candidate 3 Preview 4/4。 |

## Owner Manual Acceptance

| ID | 項目 | 結果 |
|---|---|---|
| MA-01 | Desktop 基本功能 | PASS |
| MA-02 | Desktop Keyboard Accessibility | PASS |
| MA-03 | Mobile Responsive Layout | PASS |
| MA-04 | Routing & Refresh | PASS |
| MA-05 | 第三方內容互動 | PASS |
| MA-06 | Safari Desktop | NOT TESTED |
| MA-07 | iOS Safari | NOT TESTED |
| MA-08 | Android Chrome | NOT TESTED |
| MA-09 | Deployment Integrity | PASS — Owner Confirmed |

Owner 結論為 **Conditional Acceptance（6 PASS／3 NOT TESTED）**。Standard Protection 已恢復。

## Known Limitations

- Safari Desktop、iOS Safari、Android Chrome 因缺少實機設備為 **NOT TESTED**。Edge 手機 viewport 為尺寸模擬，未測項目保留於本輪限制。
- Dashboard 原始資料仍待取得。可及性結論限已驗證的互動及環境。
- Sprint 6 **Field Data N/A**、FB-AC04 PARTIAL、歷史原始證據限制及 REV-055 Lab Regression 等取捨沿用原紀錄。

## Evidence Directory 與 Manifest

名稱相對於 Repository 外的證據封存根目錄。Candidate 1 解除後的證據收錄於 Candidate 2 的歷史 Manifest。

| 證據 | Directory／Manifest |
|---|---|
| Candidate 1 Authentication | `tibs-preview-evidence/SHA256SUMS.txt` |
| Candidate 1 解除 Authentication 後的 Runtime | `tibs-preview-evidence-rev061/` |
| Candidate 2 Runtime | `tibs-preview-evidence-644b7b6/SHA256SUMS.txt` |
| Candidate 1 歷史證據核對 | `tibs-preview-evidence-644b7b6/SHA256SUMS.previous.txt` |
| REV-067 本機修正 | `tibs-rev067-evidence/SHA256SUMS.txt` |
| Candidate 3 Authentication 302 | `tibs-preview-evidence-2463e2d/SHA256SUMS.txt` |
| Candidate 3 最終 Preview | `tibs-preview-evidence-2463e2d-resume/SHA256SUMS.txt` |

Candidate 3 的鍵盤原始紀錄為 `after-keyboard-functional.json`，路由原始與複核紀錄為 `after-route-smoke.json` 與 `route-validation.json`，媒體與播放記錄為 `http-probes.json` 與 `hero-routing-confirmation.json`。本機尺寸比較見 `tibs-rev067-evidence/asset-comparison.json`。

## Remaining Production Release Gates

1. **ChatGPT Final Documentation Review：PENDING**。
2. **Final Production Release Authorization：NOT AUTHORIZED**。Owner 核准後，依正式網域及可追溯部署執行 **Production Verification：PENDING**。
3. **Release Tag：PENDING**。正式驗收後再執行獲准的 Git 發布與清理。
4. **Project Closure：PENDING**。待正式驗收及 Owner 簽核。
