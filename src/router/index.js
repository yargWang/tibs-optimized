import { createRouter, createWebHistory } from 'vue-router'

import HomeView from "@/views/HomeView.vue"
import RentalView from "@/views/RentalView.vue"
import CoopView from "@/views/CoopView.vue"
import AreaRentalInnerView from "@/views/AreaRentalInnerView.vue"
import BannerRentalInnerView from "@/views/BannerRentalInnerView.vue"

const router = createRouter({
  history: createWebHistory(
    import.meta.env.BASE_URL),
  routes: [{
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/rental',
      name: 'rental',
      component: RentalView
    },
    {
      path: '/Coop',
      name: 'coop',
      component: CoopView
    },
    {
      path: '/AreaRentalInner',
      name: 'AreaRentalInner',
      component: AreaRentalInnerView
    },
    {
      path: '/BannerRentalInner',
      name: 'BannerRentalInner',
      component: BannerRentalInnerView
    },
  ]
})

export default router