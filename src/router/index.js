import { createRouter, createWebHistory } from 'vue-router'
import index from '@/views/index.vue'
import BannerRentalInner from '@/views/BannerRentalInner.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path:'/', //斜線後面沒東西就代表首頁
      name:'index',
      component: index,
    },
    {
      path:'/BannerRentalInner',
      name:'BannerRentalInner',
      component:BannerRentalInner,
    },
  ],
})

export default router
