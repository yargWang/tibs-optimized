<script setup>

</script>

<template>
  <button 
    type="button" 
    class="
    w-[130px] sm:w-[150px] md:w-[160px] lg:w-[165px] xl:w-[180px]  2xl:w-[190px] 
    h-[60px] md:h-[65px] lg:h-[70px] xl:h-[75px] 2xl:h-[80px]
    text-[16px] lg:text-[18px] xl:text-[22px]
    transition-all duration-300
     bg-white hover:bg-white/50 active:bg-white
     shadow-md border-8 border-gray-300 hover:border-gray-300/50 text-[#0D2953] cursor-pointer
    text-lg font-bold flex items-center justify-center">
    <slot></slot>
  </button>
</template>

<style scoped></style>