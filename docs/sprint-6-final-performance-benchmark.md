# Sprint 6 — Final Performance Benchmark

## Executive Summary

**Improved with Known Trade-offs，Sprint Conditional Acceptance。** Round 1 完成 18 對、36 筆有效樣本，Round 2 完成 6 對、12 筆有效樣本。新電腦同場 A/B 顯示 Production Build 減少 16.41%，首頁使用的 Hero MP4 減少 81.24%，首頁桌機／手機的 Network Transfer 中位數減少 50.69%／61.08%。六組 Lighthouse Accessibility 分數上升，Smoke Test 52/52，Owner Manual Acceptance 7/7 PASS。手機合作提案 TBT 的 Lab 回歸為已接受且延期處理的取捨。Blocking Implementation Findings 為 0，Additional Benchmark 為 NOT REQUIRED。證據 E1～E6 見 [Evidence Index](#evidence-index)。

## Baseline / Final Identity

| 項目 | 識別 |
| --- | --- |
| Origin | github.com/yargWang/tibs-optimized.git |
| 本機工作分支 | docs/sprint-6-final-performance-benchmark |
| Baseline Tag | baseline-v0.0.0 |
| Annotated Tag Object | c46530c2e2aeab1878328d5af7e4fa484f0a7107 |
| Baseline Commit | babb46781c66814f13dbe5add8790d696a29bb33 |
| Final Commit | 5a7153a88b662b018bb7cd8c2de621602e2a0183 |

Baseline 以 git rev-parse 'baseline-v0.0.0^{commit}' 解析。Final 是 REV-036 Gate 的文件合併提交。兩側以 commit 封存至隔離目錄後各自安裝原始 Lockfile，成品綁定 commit 與 SHA-256。Origin 與本機分支依 Git 設定、refs 和 Round 1／2 Git 紀錄核對。證據 E1、E2、E5。

## Environment Recovery 與歷史證據

Owner 換機後，舊機 Round 1 未能從保留產物驗證，因此在新機完整 RERUN，兩側樣本均取自這台電腦。Sprint 0.2 原始基線資料，以及 Sprint 0.3～5 和 REV-036 的部分歷史原始檔缺失。Owner 已接受限制，歷史報告及 Acceptance 作為 Report-level Evidence。Sprint 6 的數字以兩輪新機原始檔為準。證據 E1、E3～E6。

## Benchmark Protocol、Matrix 與環境

- Windows 10 Pro 22H2 build 19045.6466、Surface Laptop、i5-7200U、4 邏輯處理器、約 8 GB RAM、Intel HD Graphics 620、平衡電源。Node v24.23.0、npm 11.21.3、Chrome 158.0.8127.91、Lighthouse 13.7.0。
- Baseline／Final 各用原始 Vite 7.3.1／7.3.8。兩側同設定的 Production Preview 綁定 127.0.0.1 的 4173／4174 port。Lighthouse 在同一 navigation 取得 Performance 與 Accessibility，採新 headless Chrome profile、儲存重設、simulated throttling，沿用第三方請求，輪次間隔至少五秒。
- Desktop 1350×940、DPR 1、40 ms RTT、10,240 Kbps、CPU 1×。Mobile 模擬 412×823、DPR 1.75、150 ms RTT、1,638.4 Kbps、CPU 4×。兩輪維持相同 Lighthouse 設定。Benchmark Index 與背景條件仍會波動。
- Round 1 涵蓋首頁、交通資訊、合作提案各 Desktop／Mobile，A/B、B/A、A/B。Round 2 只補測手機交通與合作提案，各 B/A、A/B、B/A。有效樣本須有正確 URL、viewport、可解析 LHR、必要 audit、主文件成功和完整 DevTools 產物。0 筆無效；兩輪分別保留 36、12 筆。

Network 按 Lighthouse navigation window 中 HTTP(S) request 與 transferSize 統計。第一方以該側 Preview Origin 判定，各欄獨立取中位數。Network Transfer、Build Artifact Size 與載入時間應各自解讀。所有測量為 Lab Data，Field Data 為 N/A。證據 E1、E3、E5、E6。

## Build、JS、Media 與 Network

| 成品指標（bytes） | Baseline | Final | Δ | Δ% |
| --- | ---: | ---: | ---: | ---: |
| Production Build | 151,246,995 | 126,425,186 | -24,821,809 | -16.41% |
| Entry JS | 209,316 | 215,832 | +6,516 | +3.11% |
| Entry JS gzip（level 9） | 72,652 | 75,072 | +2,420 | +3.33% |
| Total JS | 884,092 | 893,202 | +9,110 | +1.03% |
| Image | 62,862,184 | 73,415,690 | +10,553,506 | +16.79% |
| Video | 87,114,820 | 51,729,384 | -35,385,436 | -40.62% |
| 首頁實際使用的 Hero MP4 | 43,557,410 | 8,171,974 | -35,385,436 | -81.24% |
| Media（Image + Video） | 149,977,004 | 125,145,074 | -24,831,930 | -16.56% |

Build 有 126 → 133 個產物。Final 仍保留原本公開影片。Entry JS、Gzip、Total JS 和 Image 成品大小上升，應與整體 Build 和 Video 成品的下降一併解讀。證據 E2。

| 首頁傳輸（Round 1，bytes 中位數） | Baseline | Final | Δ | Δ% |
| --- | ---: | ---: | ---: | ---: |
| Desktop | 62,382,891 | 30,757,969 | -31,624,922 | -50.69% |
| Mobile | 68,533,712 | 26,676,267 | -41,857,445 | -61.08% |

| Route / Device | 資料集 | Requests | Transfer bytes | 第一方 bytes | 第三方 bytes |
| --- | --- | ---: | ---: | ---: | ---: |
| 首頁 (/) / desktop | Round 1 | 88.0 → 91.0 | 62,382,891 → 30,757,969 | 61,160,480 → 28,950,836 | 1,222,685 → 1,807,133 |
| 首頁 (/) / mobile | Round 1 | 93.0 → 87.0 | 68,533,712 → 26,676,267 | 66,732,293 → 24,874,607 | 1,801,419 → 1,801,660 |
| /traffic-info / desktop | Round 1 | 46.0 → 46.0 | 16,689,430 → 12,813,572 | 16,172,472 → 12,296,646 | 516,958 → 516,926 |
| /traffic-info / mobile | Round 1 | 64.0 → 64.0 | 16,886,508 → 13,010,657 | 16,172,472 → 12,296,646 | 714,036 → 714,011 |
| /coop / desktop | Round 1 | 36.0 → 36.0 | 16,820,706 → 12,945,274 | 16,763,069 → 12,887,629 | 57,637 → 57,645 |
| /coop / mobile | Combined | 36.0 → 35.0 | 16,820,717 → 9,679,670 | 16,763,069 → 9,622,007 | 57,648 → 57,662 |

手機交通總表使用 Round 1，Round 2 在分輪資料中另列。手機合作提案使用六對 Combined。證據 E3、E6。

## Lighthouse Metrics

| Route / Device | 資料集 | Performance | FCP ms | LCP ms | CLS | TBT ms | Speed Index ms |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 首頁 (/) / desktop | Round 1 | 37.0 → 40.0 | 535.8 → 526.2 | 13,000.1 → 10,902.9 | 0.683 → 0.683 | 218.0 → 197.0 | 2,920.1 → 2,639.0 |
| 首頁 (/) / mobile | Round 1 | 31.0 → 32.0 | 2,152.3 → 2,126.3 | 41,674.2 → 33,386.7 | 0.132 → 0.132 | 1,807.5 → 1,851.0 | 11,048.6 → 9,412.8 |
| /traffic-info / desktop | Round 1 | 50.0 → 50.0 | 522.6 → 506.0 | 11,852.2 → 8,946.4 | 0.869 → 0.683 | 97.9 → 101.3 | 1,086.3 → 1,321.3 |
| /traffic-info / mobile | Round 1 | 62.0 → 56.0 | 2,033.6 → 2,038.2 | 46,720.2 → 37,204.7 | 0.082 → 0.010 | 436.9 → 663.7 | 3,165.8 → 3,086.7 |
| /coop / desktop | Round 1 | 51.0 → 51.0 | 504.9 → 525.4 | 11,815.5 → 8,823.6 | 0.683 → 0.683 | 39.0 → 51.0 | 995.0 → 1,063.0 |
| /coop / mobile | Combined | 80.0 → 78.0 | 2,065.4 → 2,039.9 | 3,761.2 → 3,834.6 | 0.000 → 0.005 | 269.5 → 369.5 | 3,314.0 → 3,208.6 |

數值為 Lighthouse 中位數。LCP 欄保留 simulated Lab 數值，Observed Timing 另列於 E3、E5。INP 和實地指標為 N/A。Performance 和部分時間指標有持平或上升情況，詳見分輪統計。證據 E3、E5、E6。

## Accessibility 與 Dependency Security

| Route / Device | 資料集 | Accessibility | Baseline Failed Audits | Final Failed Audits |
| --- | --- | ---: | --- | --- |
| 首頁 (/) / desktop | Round 1 | 79 → 89 | frame-title, html-has-lang, image-alt, link-name | frame-title, image-alt |
| 首頁 (/) / mobile | Round 1 | 72 → 89 | button-name, frame-title, html-has-lang, image-alt, link-name | frame-title, image-alt |
| /traffic-info / desktop | Round 1 | 77 → 100 | frame-title, html-has-lang, link-name | — |
| /traffic-info / mobile | Round 1 | 67 → 100 | button-name, frame-title, html-has-lang, link-name | — |
| /coop / desktop | Round 1 | 90 → 100 | html-has-lang, link-name | — |
| /coop / mobile | Combined | 75 → 100 | button-name, html-has-lang, link-name | — |

Failed Audits 為各側選用樣本的聯集，屬 Lighthouse 自動稽核範圍。證據 E3、E6。

| npm Audit scope | Baseline（Info / Low / Moderate / High / Critical / Total） | Final（同順序） |
| --- | --- | --- |
| full | 0 / 1 / 1 / 9 / 1 / 12 | 0 / 0 / 0 / 0 / 0 / 0 |
| production | 0 / 0 / 0 / 8 / 1 / 9 | 0 / 0 / 0 / 0 / 0 / 0 |

兩側使用同時段 Registry 與相同 Audit scope，結果為當次 Advisory Database 快照。證據 E4。

## Functional Integrity

Automated Route Smoke 通過 52/52。兩側的 13 條已註冊路由各以 Desktop／Mobile 驗證主文件、Router resolve、元件掛載及關鍵第一方請求。Owner 回報本次 FB-M01～FB-M07 全數 PASS。歷史功能驗收保留各 Sprint 原紀錄。證據 E4 及本輪 Owner 確認。

## Round 1、Round 2 與 Combined Statistics

每欄依序為 Median / Min / Max。Delta 與逐對差為 Final − Baseline，Baseline 中位數為零時百分比為 N/A。Round 1 有六組各三對，Round 2 有兩組各三對。只有手機合作提案跨輪合併，使用原始六對重新計算。完整六組與補測各指標見 E3 的 benchmark-statistics.csv 及 E6 的 statistics.csv。

| Finding | 資料集 | Baseline | Final | Δ | Paired Differences |
| --- | --- | ---: | ---: | ---: | --- |
| REV-053 | Round 1 | 62.00 / 51.00 / 66.00 | 56.00 / 46.00 / 64.00 | -6.00 (-9.68%) | -2.00, -5.00, -6.00 |
| REV-053 | Round 2 | 53.00 / 45.00 / 62.00 | 52.00 / 47.00 / 55.00 | -1.00 (-1.89%) | -15.00, -1.00, +10.00 |
| REV-054 | Round 1 | 436.94 / 263.00 / 889.23 | 663.68 / 369.80 / 1,598.29 | +226.73 (+51.89%) | +106.80, +709.06, +226.73 |
| REV-054 | Round 2 | 755.00 / 355.24 / 1,273.48 | 861.86 / 546.00 / 999.88 | +106.86 (+14.15%) | +644.63, +106.86, -727.48 |
| REV-055 | Round 1 | 282.50 / 256.50 / 453.23 | 580.40 / 180.00 / 585.94 | +297.90 (+105.45%) | +297.90, +329.44, -273.23 |
| REV-055 | Round 2 | 223.00 / 221.00 / 329.18 | 363.50 / 248.50 / 375.50 | +140.50 (+63.00%) | +46.32, +25.50, +142.50 |
| REV-055 | Combined | 269.50 / 221.00 / 453.23 | 369.50 / 180.00 / 585.94 | +100.00 (+37.11%) | +297.90, +329.44, -273.23, +46.32, +25.50, +142.50 |

## Regression Findings 與 Accepted Limitations

以下 ID 採 Sprint 6 命名範圍。原 Sprint 4 的 REV-045 歷史紀錄依其原報告保存。

| ID | 定義 | 處置 | 證據與說明 |
| --- | --- | --- | --- |
| REV-045 | Baseline commit SHA | PASS | git rev-parse 的 Baseline commit 為 babb46781c66814f13dbe5add8790d696a29bb33 E1, E5。 |
| REV-046 | Final commit SHA | PASS | 量測 Final commit 為 5a7153a88b662b018bb7cd8c2de621602e2a0183 E1, E2, E5。 |
| REV-047 | Remote / Branch | CLOSED | 核對 origin 設定與本機指定工作分支。遠端發布維持 Pending。 E1, E5。 |
| REV-048 | Historical Raw Evidence 缺失 | Accepted Limitation | Owner 接受，歷史證據採 Report-level。 E4。 |
| REV-049 | Lighthouse Toolchain | CLOSED | 兩輪實際使用 Lighthouse CLI 13.7.0，版本與工具鏈 Lockfile 已核對。 E1, E5。 |
| REV-050 | Hardware / OS 變更 | Mitigated | 在新電腦同機重建 Baseline／Final 兩側，舊機樣本排除。 E1, E5。 |
| REV-051 | 舊機 Round 1 無法驗證 | CLOSED / RERUN | 以新機完成 18 對、36 筆有效 Round 1 樣本。 E1, E3。 |
| REV-052 | Annotated Tag Object SHA 差異 | CLOSED | Owner 已驗證。Tag Object c46530c2e2aeab1878328d5af7e4fa484f0a7107，peeled commit 見 REV-045。 E1, E5。 |
| REV-053 | Mobile Traffic Performance | Inconclusive | Round 1 62 → 56，Round 2 53 → 52。Owner 接受處置。 E3, E6。 |
| REV-054 | Mobile Traffic TBT | Inconclusive | Round 1 436.9 → 663.7 ms，Round 2 755.0 → 861.9 ms。Owner 接受處置。 E3, E6。 |
| REV-055 | Mobile Partnership TBT | Confirmed Regression（Lab） / Deferred | 269.5 → 369.5 ms（+37.1%），5/6 配對上升，Root Cause Confidence: Low。Owner Accepted。 E5, E6。 |
| REV-056 | Benchmark Execution Overlap | Accepted Limitation | Round 1 Evidence Verification 與 Round 2 Mobile Traffic 第三對 Final 量測重疊。保留樣本，交通頁分輪，FB-AC04 PARTIAL。Owner Accepted。 E5, E6。 |

REV-055 的最長任務在 Round 1 Final 有 Unattributable 長任務，在 Round 2 Final 有歸到書籤 store bundle 的長任務。Script Evaluation、Style/Layout、跑分及 Observed Timing 有波動。這些證據支持 Lab TBT 的回歸分類，程式碼、第三方與環境因素的因果關係尚待定位。REV-056 的背景 CPU 負載未量化，交通頁保留原樣本及分輪統計。歷史 REV-036 為另一個 Deferred 候選實驗。證據 E4～E6。

## Sprint 0.3～5 Retained Optimization Summary

| Sprint | 保留成果 |
| --- | --- |
| [0.3](sprint-0.3-dependency-security.md) | 依賴安全更新及 lifecycle scripts allowlist。 |
| [1](sprint-1-media-optimization.md) | Responsive Banner／Carousel、WebP 與 Hero MP4 衍生檔，保留原媒體回退。 |
| [2](sprint-2-loading-strategy.md) | No-change，候選已撤回。 |
| [3](sprint-3-rendering-performance.md) | 保留交通路線圖原始尺寸。 |
| [4](sprint-4-accessibility.md) | 七項 Accessibility 修正，包含鍵盤與焦點行為。 |
| [5](sprint-5-code-quality.md) | 三項程式碼維護清理。 |
| [REV-036 Gate](performance-review-rev-036.md) | No-change，候選已撤回，Deferred 限制保留。 |

## Reproduction Commands

日後重現時，使用新的外部工作區，依 E1 的 reproduction.md 放置獨立的 Baseline／Final Git archive、工具鏈檔案及本輪 runner。原測量輸出保留在證據備份。以 PowerShell 為例，先解析 tag 與封存兩個 commit，再於各自解壓的目錄建置。

~~~powershell
git -C <repo> rev-parse 'baseline-v0.0.0^{commit}'
git -C <repo> archive --format=zip --output=<external-baseline.zip> babb46781c66814f13dbe5add8790d696a29bb33
git -C <repo> archive --format=zip --output=<external-final.zip> 5a7153a88b662b018bb7cd8c2de621602e2a0183
# 分別進入各解壓目錄
npm.cmd ci --no-audit --no-fund
npm.cmd run build
# 進入獨立工具鏈目錄，使用 E1 保留的 package.json 與 package-lock.json
npm.cmd ci --ignore-scripts --no-audit --no-fund
node node_modules/lighthouse/cli/index.js --version
~~~

於重現工作區依 E1、E5 的目錄結構放置 protocol.json 與 runner，再執行對應輪次。execution.jsonl 保留每筆實際 Lighthouse CLI 參數與順序。下方路徑適用新的重現工作區。同一時間只執行一個 runner，證據核對放在量測結束後。

~~~powershell
node outputs/sprint-6-evidence/run-benchmark.mjs
node outputs/sprint-6-round-2/run-benchmark.mjs
# 在兩版各自的隔離目錄，用同一時段與 registry 記錄 Audit JSON
npm.cmd audit --json --registry=https://registry.npmjs.org/
npm.cmd audit --json --omit=dev --registry=https://registry.npmjs.org/
~~~

## Evidence Index

Repository 內文件為 [README](../README.md)、本報告及 [Acceptance JSON](sprint-6-acceptance.json)。Raw Evidence 保存在 Repository 外。路徑以共用備份根目錄為基準，保留兩輪完整目錄與 Round 3 的 evidence-index.json。Acceptance JSON 內有各索引檔案的相對路徑與 SHA-256。

| ID | 外部證據內容 | 相對根目錄 |
| --- | --- | --- |
| E1 | Round 1 執行、環境、樣本規則與重現 | sprint-6-evidence/ |
| E2 | Round 1 成品、鎖定檔與建置紀錄 | sprint-6-evidence/ |
| E3 | Round 1 Lighthouse／CDP／Trace、網路、統計與原始檔 digest | sprint-6-evidence/ |
| E4 | Round 1 Audit、Functional Smoke、歷史證據與撤回紀錄 | sprint-6-evidence/ |
| E5 | Round 2 補測、版本核對、原始檔 digest 與 Trace | sprint-6-round-2/ |
| E6 | Round 2 分輪／合併統計、可比較性與執行重疊 | sprint-6-round-2/ |

| Digest 索引（相對備份根目錄） | 原始檔數 | 索引自身 SHA-256 |
| --- | ---: | --- |
| sprint-6-evidence/raw-sha256.csv | 145 | 5f297b55bd93f43976f5fc29aff6971317c91317f5a706203a5a75dd5251bb33 |
| sprint-6-round-2/raw-sha256.csv | 48 | f17dcb21fcf53755ffa38ef790af5a4051e376e54ff4ef2db5a56d88baa0840a |

備份時複製 sprint-6-evidence、sprint-6-round-2 和 sprint-6-round-3 三個同層目錄。先驗證上述 digest 索引，再按各索引的相對 path 驗證 Lighthouse JSON、CDP、trace 與 Smoke 檔案的 bytes 和 SHA-256。另按可攜式索引驗證 Build Manifest、CSV、JSON、報告與工具鏈 Lockfile。跨機移轉後以相同目錄結構核對。大型 Raw Evidence 保存在外部備份。

## Acceptance Criteria 與 Review History

| Criterion | 結果 | 依據 | 說明 |
| --- | --- | --- | --- |
| FB-AC01 Repository Integrity | PASS | Automated Verification | Baseline／Final、分支及檔案範圍已核對。 E1、E5 |
| FB-AC02 Historical Evidence | PASS | Report-level Review / Accepted Limitation | REV-048 限制已獲 Owner 接受。 E4 |
| FB-AC03 Production Build | PASS | Automated Verification | 兩套 Lockfile、建置緣由與成品雜湊核對。 E2、E6 |
| FB-AC04 Comparable Environment | PARTIAL | Automated Verification / Accepted Limitation | 同機與工具鏈一致。REV-056 限制交通頁跨輪合併。 E1、E5、E6 |
| FB-AC05 Benchmark Coverage | PASS | Automated Verification | Round 1 六組、Round 2 兩組定向補測完成。 E3、E5 |
| FB-AC06 Raw Evidence | PASS | Automated Verification | Round 1 145、Round 2 48 個檔案 SHA-256 核對。 E3、E5 |
| FB-AC07 Statistical Accuracy | PASS | Automated Verification | 檢查兩輪獨立統計，以及可比較的合作提案頁合併統計。 E3、E6 |
| FB-AC08 Network & Asset Accuracy | PASS | Automated Verification | 成品與 Lighthouse navigation 傳輸分別呈現。 E2、E3、E6 |
| FB-AC09 Accessibility & Security | PASS | Automated Verification | 六組自動稽核分數及相同 scope 的 npm Audit 核對。 E3、E4、E6 |
| FB-AC10 Functional Integrity | PASS | Automated Verification | 兩版本、兩種 viewport、13 條路由，52/52。 E4 |
| FB-AC11 Regression Review | PASS | Report-level Review / Owner Acceptance | ChatGPT Final Benchmark Evidence Review PASS，Owner 接受 REV-053～REV-056 處置。 E5、E6 |
| FB-AC12 Candidate Exclusion | PASS | Automated Verification / Report-level Review | Sprint 2 與 REV-036 撤回候選排除。 E4 |
| FB-AC13 Documentation | PASS | Automated Verification | 正式文件已編製並驗證，Final Documentation Review PENDING。  |
| FB-AC14 Owner Acceptance | PASS | Owner Acceptance | Owner 回報 FB-M01～FB-M07 7/7 PASS，Sprint Conditional Acceptance。  |

Round 1 Report-level Review 為 Conditional PASS。Round 2 完成後，ChatGPT Final Benchmark Evidence Review 為 PASS（Report-level）。Owner Manual Acceptance FB-M01～FB-M07 為 7/7 PASS，Owner 已接受 REV-053～REV-056 處置及 FB-AC04 PARTIAL。Sprint Acceptance 為 Conditional Acceptance。Final Documentation Review、Commit、PR、Merge、Branch Cleanup 與 Sprint Closure 均為 Pending。下一階段為 Sprint 7 — Portfolio Delivery & Deployment。
