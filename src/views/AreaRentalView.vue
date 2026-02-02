<script setup>
  import GeneralFrame from "@/components/GeneralFrame.vue"
  import RentalCard from "@/components/RentalCard.vue"
  import SearchBar from "@/components/SearchBar.vue"
</script>
<template>
  <!-- bg -->
  <GeneralFrame titleLeft="租借" titleRight="服務" subTitle1="區域租借">
    <div class="relative w-full h-40">
      <div class="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[65%] w-3/4 h-auto shadow-[2px_4px_10px_rgba(0,0,0,0.25)] bg-white flex flex-col items-center justify-center gap-12 py-20 px-10">
        <p class="font-inter font-bold text-[24px]">選擇預定的日期、時段和容納人數，一步一步，把想法變成一個真的會發生的畫面。</p>
        <SearchBar></SearchBar>
      </div>
    </div>
    <!-- Cards -->
    <div class="w-full bg-white rounded-[16px] pt-60 pb-10 px-14 grid rwd place-items-center gap-12 auto-rows-fr">
      <RentalCard></RentalCard>
      <RentalCard></RentalCard>
      <RentalCard></RentalCard>
      <RentalCard></RentalCard>
      <RentalCard img="coop-slider-2.jpg"></RentalCard>
    </div>
  </GeneralFrame>
</template>
<style scoped>
  .rwd {
    grid-template-columns: repeat(1, minmax(0, 1fr));
  }

  @media (min-width: 1260px) {
    .rwd {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (min-width: 1810px) {
    .rwd {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }
</style>