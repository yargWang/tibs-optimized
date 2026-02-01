<script setup>
  import BaseIcon from "@/components/BaseIcon.vue"
</script>
<template>
  <!-- blackborder -->
  <div class="relative w-7 h-9 bg-black bookmark-clip cursor-pointer">
    <!-- 內層：白色內容（縮小一圈形成邊框） -->
    <div class="absolute top-[1px] left-[1px] w-[26px] h-[33px] bg-white hover:bg-gray-400 bookmark-clip"></div>
  </div>
</template>
<style scoped>
  .bookmark-clip {
    clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 50%, 0 100%);
  }
</style>