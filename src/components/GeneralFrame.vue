<script setup>
  import GeneralBg from "@/components/GeneralBg.vue"
  import SectionTitle from "@/components/SectionTitle.vue"

  defineProps({
    titleLeft: { type: String, default: '最新' },
    titleRight: { type: String, default: '消息' },
    color: { type: String, default: "text-white" },
    subTitle1: { type: String, default: "" },
    subTitle2: { type: String, default: "" },
  })
</script>
<template>
  <!-- bg -->
  <div class="relative">
    <GeneralBg></GeneralBg>
    <div class="w-full mb-80 py-40 px-[90px]">
      <div class="flex items-center gap-6 mb-30">
        <SectionTitle :left="titleLeft" :right="titleRight" :color="color"></SectionTitle>
        <hr v-if="subTitle1" class="w-12 h-[6px] bg-white mb-6">
        <div class="text-[40px] mb-6 font-bold" :class="color"> {{ subTitle1 }}</div>
        <hr v-if="subTitle2" class="w-12 h-[6px] bg-white mb-6">
        <div class="text-[40px] mb-6 font-bold" :class="color"> {{ subTitle2 }}</div>
      </div>
      <slot></slot>
    </div>
  </div>
</template>