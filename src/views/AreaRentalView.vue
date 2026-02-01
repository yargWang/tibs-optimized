<script setup>
  import GeneralFrame from "@/components/GeneralFrame.vue"
  import RentalCard from "@/components/RentalCard.vue"
</script>
<template>
  <!-- bg -->
  <GeneralFrame titleLeft="租借" titleRight="服務" subTitle1="區域租借">
    <div class="w-full bg-white rounded-[16px] py-10 px-14 grid rwd place-items-center gap-12 auto-rows-fr">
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