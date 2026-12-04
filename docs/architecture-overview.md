# 架構概覽

## 應用與資料流

[Vite 入口](../src/main.js) 初始化 Vue 3，掛載 Router 與 Font Awesome。頁面 View 組合共用導覽、租借卡片、搜尋、表單與媒體元件，樣式由 Tailwind CSS v4 和元件樣式提供。

[Router](../src/router/index.js) 透過動態 import 按路由載入 View，使用 `createWebHistory(import.meta.env.BASE_URL)`。13 條路由為 `/`、`/news`、`/coop`、`/area-rental`、`/banner-rental`、`/area-rental-inner/:id`、`/banner-rental-inner`、`/parking-lots`、`/about-field`、`/about-multi-function`、`/traffic-info`、`/field-area`、`/field-bleacher`。

Pinia 列於套件清單，入口的註冊仍為註解。租借資料來自本地 JSON，租借狀態和書籤由 Vue composables 提供，透過 localStorage 在同一瀏覽器來源持久化。[租借 store](../src/composables/useRentalStore.js) · [書籤 store](../src/composables/useBookmarkStore.js)

## 媒體與外部資源

Vite 輸出引用的 hashed 資產，包含靜音 Hero 及響應式輪播圖片。原始 MP4 與租借圖片位於 `public/`，沿用公開路徑。外部資源包含 Google Fonts、Iconify 圖示、YouTube 與 Google Maps 嵌入及社群連結。[Hero](../src/components/BannerVideo.vue) · [輪播圖片來源](../src/components/carouselImageSources.js) · [CSS](../src/assets/main.css) · [首頁](../src/views/HomeView.vue) · [交通](../src/views/TrafficInfoView.vue)

## Hosting Boundary

[Vercel 設定](../vercel.json) 採 Vite、`npm run build`、`dist`，沿用 Vite 預設根 base `/`。回退只匹配現有頁面地址與單段租借 ID，允許尾端斜線。新增路由時須同步檢查設定。不存在的資產與未登記頁面應由主機回傳 404。租借 ID 的資料存在性由 Vue 應用判斷。正式環境仍需驗證 HTTPS、直接進入／refresh、MIME、Range、Cache 和來源 commit。
