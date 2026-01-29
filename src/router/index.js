import { createRouter, createWebHistory } from 'vue-router'

import HomeView from "@/views/HomeView.vue"
import RentalView from "@/views/RentalView.vue"
import CoopView from "@/views/CoopView.vue"
import AreaRentalInnerView from "@/views/AreaRentalInnerView.vue"
import BannerRentalInnerView from "@/views/BannerRentalInnerView.vue"
import TrafficInfoView from '@/views/TrafficinfoView.vue'
import ParkingLotsView from '@/views/ParkingLotsView.vue'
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
      path: '/areaRentalInner',
      name: 'areaRentalInner',
      component: AreaRentalInnerView
    },
    {
      path: '/bannerRentalInner',
      name: 'bannerRentalInner',
      component: BannerRentalInnerView
    },
     {
      path: '/trafficinfo',
      name: 'trafficinfo',
      component: TrafficInfoView
    },
    {
      path: '/parkinglots',
      name: 'parkinglots',
      component: ParkingLotsView
    },
   
  ]
})

export default router