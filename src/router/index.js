import { createRouter, createWebHistory } from 'vue-router'

import HomeView from "@/views/HomeView.vue"
import RentalView from "@/views/RentalView.vue"
import CoopView from "@/views/CoopView.vue"
import AreaRentalInnerView from "@/views/AreaRentalInnerView.vue"
import BannerRentalInnerView from "@/views/BannerRentalInnerView.vue"
import TrafficInfoView from '@/views/TrafficinfoView.vue'
import ParkingLotsView from '@/views/ParkingLotsView.vue'
import AboutField from '@/views/AboutFieldView.vue'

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
      path: '/coop',
      name: 'coop',
      component: CoopView
    },
    {
      path: '/area-rental-inner',
      name: 'area-rental-inner',
      component: AreaRentalInnerView
    },
    {
      path: '/banner-rental-inner',
      name: 'banner-rental-inner',
      component: BannerRentalInnerView
    },
     {
      path: '/traffic-info',
      name: 'traffic-info',
      component: TrafficInfoView
    },
    {
      path: '/parking-lots',
      name: 'parking-lots',
      component: ParkingLotsView
    },
    {
      path: '/about-field',
      name: 'about-field',
      component: AboutField
    },
   
  ]
})

export default router