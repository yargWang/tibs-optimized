<script setup>
    import generalBg from '@/assets/img/general-bg.png'
    import generalBgWebp from '@/assets/img/general-bg.webp'
</script>

<template>
  <picture class="contents">
    <source type="image/webp" :srcset="generalBgWebp">
    <img
      :src="generalBg"
      class="absolute top-0 left-0 -z-10 w-full h-full"
      alt=""
    />
  </picture>
</template>

<style scoped></style>
