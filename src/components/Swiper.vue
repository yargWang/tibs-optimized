<template>
  <swiper
    direction="vertical"
    :pagination="{ clickable: true }"
    :modules="modules"
    class="h-full bg-gray-200"
  >
    <swiper-slide
      v-for="n in 9"
      :key="n"
      class="flex items-center justify-center text-4xl font-bold"
    >
      Slide {{ n }}
    </swiper-slide>
  </swiper>
</template>

<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Pagination } from 'swiper/modules'

const modules = [Pagination]
</script>
