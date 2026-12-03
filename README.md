# ./

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Compile and Minify for Production

```sh
npm run build
```

## Project Progress

- [Sprint 0.3 Dependency Security](docs/sprint-0.3-dependency-security.md)
- [Sprint 1 Media Asset Optimization](docs/sprint-1-media-optimization.md) · [Acceptance](docs/sprint-1-acceptance.json) · [Encoding Manifest](docs/sprint-1-encoding-manifest.json)
- [Sprint 2 Loading Strategy Optimization](docs/sprint-2-loading-strategy.md) · [Acceptance](docs/sprint-2-acceptance.json)
- [Sprint 3 Rendering Performance](docs/sprint-3-rendering-performance.md) · [Acceptance](docs/sprint-3-acceptance.json)
- [Sprint 4 Accessibility](docs/sprint-4-accessibility.md) · [Acceptance](docs/sprint-4-acceptance.json)
- [Sprint 5 Code Quality & Maintainability](docs/sprint-5-code-quality.md) · [Acceptance](docs/sprint-5-acceptance.json)

### Performance Optimization Summary

Sprint 1 已獲 Conditional Acceptance。ABC Production Build 較 S0 減少 24,830,223 bytes（約 16.42%，不含 manifest），完整 Hero MP4 縮小約 81.24%。

Sprint 2 結果為 No-change，Owner Manual Acceptance 已通過。交通頁的 native lazy loading 候選在 Desktop 與 Mobile 均節省 0 bytes，已撤回。

Sprint 3 結果為 Improved，Owner Manual Acceptance 7/7。交通資訊頁加上路線圖原始尺寸，Desktop CLS 中位數由 0.86946 降至 0.68308（−21.44%）。文件驗證已完成，等待 ChatGPT Final Review 與 Owner PR 流程。

### Accessibility Summary

Sprint 4 保留七項修正。六組 Lighthouse Accessibility 分數平均由 76.67 升至 96.33，首頁 Desktop／Mobile 為 79／72 → 89／89，交通資訊頁為 77／67 → 100／100，合作提案頁為 90／75 → 100／100。

桌機主導覽可聚焦項目由 2/6 增至 6/6，四組下拉選單的鍵盤操作 4/4 PASS，子連結聚焦及啟用 8/8 PASS。Owner 人工複驗 6/6 PASS，受測範圍無已確認的新增 Accessibility Regression。分數代表本次自動化檢查範圍。

### Code Quality & Maintainability Summary

Sprint 5 結果為 Improved。三項 Source 清理移除首頁未使用的 bindings、無引用的空元件與冗餘 FontAwesome 圖示註冊。完成 Pinia Read-only Usage Audit。Before／After Production Build、Desktop／Mobile Runtime Smoke、13/13 Routes 與 Sprint 1～4 Risk-based Regression 均通過。Owner Manual Acceptance 為 3/3 PASS，CQ-AC01～AC13 為 13/13 PASS。Final Documentation Review 為 Pending。
