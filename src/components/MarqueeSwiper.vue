<template>
  <div class="bg-gray-200 py-8 h-full">
    <swiper
      :modules="modules"
      :loop="true"
      :slidesPerView="'auto'"
      :spaceBetween="16"
      :speed="6000"
      :autoplay="{
        delay: 0,
        disableOnInteraction: false,
        pauseOnMouseEnter: true
      }"
      :grabCursor="true"
      class="w-full h-full"
    >
      <swiper-slide
        v-for="img in images"
        :key="img.id"
        class="!w-[600px]"
      >
        <img
          :src="img.src"
          :alt="img.alt"
          class="h-full w-full rounded-xl object-cover"
          loading="lazy"
        />
      </swiper-slide>
    </swiper>
  </div>
</template>

<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay } from 'swiper/modules'

const modules = [Autoplay]

// 之後你可以改成從 JSON/API 拿
const images = [
  { id: 1, src: 'https://picsum.photos/id/1015/600/400', alt: 'img-1' },
  { id: 2, src: 'https://picsum.photos/id/1025/600/400', alt: 'img-2' },
  { id: 3, src: 'https://picsum.photos/id/1035/600/400', alt: 'img-3' },
  { id: 4, src: 'https://picsum.photos/id/1045/600/400', alt: 'img-4' },
  { id: 5, src: 'https://picsum.photos/id/1055/600/400', alt: 'img-5' },
  { id: 6, src: 'https://picsum.photos/id/1065/600/400', alt: 'img-6' },
]
</script>
