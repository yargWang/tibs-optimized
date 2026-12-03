<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Pagination, Autoplay } from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/pagination'

import img1 from '@/assets/img/image-slider/img-3.jpg'
import img2 from '@/assets/img/image-slider/img-2.jpg'
import img3 from '@/assets/img/image-slider/img-1.jpg'
import img4 from '@/assets/img/image-slider/img-4.jpg'
import img5 from '@/assets/img/image-slider/img-5.jpg'
import img6 from '@/assets/img/image-slider/img-6.jpg'

import { img3Srcset, img6Srcset } from '@/components/carouselImageSources.js'

const modules = [Pagination, Autoplay]

const images = [
  { id: 1, src: img1, alt: '棒球場看臺上的球迷舉手歡呼', srcset: img3Srcset },
  { id: 2, src: img2, alt: '球員手握棒球的特寫' },
  { id: 3, src: img3, alt: '戴頭盔的打者揮棒' },
  { id: 4, src: img4, alt: '樂團成員坐在藍色看臺座位間' },
  { id: 5, src: img5, alt: '身穿藍色球衣的球員在場上奔跑' },
  { id: 6, src: img6, alt: '演唱會觀眾在舞台燈光前舉手，其中一人比出愛心', srcset: img6Srcset },
]
</script>
<template>
  <Swiper direction="vertical" 
  :modules="modules" 
  :loop="true"
    :autoplay="{
      delay: 2000,
      disableOnInteraction: false,
    }"
  :pagination="{
    type: 'progressbar'
  }" class="h-full cursor-pointer">
    <SwiperSlide v-for="img in images" :key="img.id" class="h-full">
      <picture v-if="img.srcset" class="contents">
        <source type="image/webp" :srcset="img.srcset"
          sizes="(min-width: 64rem) calc((100vw - 2 * clamp(13px, 10vw, 180px)) * 0.8), (min-width: 40rem) calc(100vw - 2 * clamp(13px, 10vw, 180px)), calc(100vw - 26px)">
        <img :src="img.src" :alt="img.alt" class="h-full w-full object-cover" />
      </picture>
      <img v-else :src="img.src" :alt="img.alt" class="h-full w-full object-cover" />
    </SwiperSlide>
  </Swiper>
</template>
<style scoped>
:deep(.swiper-pagination-progressbar) {
  width: 20px;
  right: 0;
  left: auto;
}

:deep(.swiper-pagination-progressbar-fill) {
  background-color: #C62827;
}
</style>