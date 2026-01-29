import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(
    import.meta.env.BASE_URL),
  routes: [{
      path: '/',
      name: 'home',
      component: () => import('@/views/HomeView.vue')
    },
    {
      path: '/coop',
      name: 'coop',
      component: () => import('@/views/CoopView.vue')
    },
    {
      path: '/area-rental',
      name: 'area-rental',
      component: () => import('@/views/AreaRentalView.vue')
    },
    {
      path: '/banner-rental',
      name: 'banner-rental',
      component: () => import('@/views/BannerRentalView.vue')
    },
    {
      path: '/area-rental-inner',
      name: 'area-rental-inner',
      component: () => import('@/views/AreaRentalInnerView.vue')
    },
    {
      path: '/banner-rental-inner',
      name: 'banner-rental-inner',
      component: () => import('@/views/BannerRentalInnerView.vue')
    },
    {
      path: '/traffic-info',
      name: 'traffic-info',
      component: () => import('@/views/TrafficInfoView.vue')
    },
    {
      path: '/parking-lots',
      name: 'parking-lots',
      component: () => import('@/views/ParkingLotsView.vue')
    },
    {
      path: '/about-field',
      name: 'about-field',
      component: () => import('@/views/AboutFieldView.vue')
    },
    {
      path: '/about-multi-function',
      name: 'about-multi-function',
      component: () => import('@/views/AboutMultiFunctionView.vue')
      },
  ]
})

export default router