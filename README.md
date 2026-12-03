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

### Performance Optimization Summary

Sprint 1 已獲 Conditional Acceptance。ABC Production Build 較 S0 減少 24,830,223 bytes（約 16.42%，不含 manifest），完整 Hero MP4 縮小約 81.24%。

Sprint 2 結果為 No-change，Owner Manual Acceptance 已通過。交通頁的 native lazy loading 候選在 Desktop 與 Mobile 均節省 0 bytes，已撤回。

Sprint 3 結果為 Improved，Owner Manual Acceptance 7/7。交通資訊頁加上路線圖原始尺寸，Desktop CLS 中位數由 0.86946 降至 0.68308（−21.44%）。文件驗證已完成，等待 ChatGPT Final Review 與 Owner PR 流程。
