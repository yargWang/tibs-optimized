<script setup>
defineProps({
  isActive: {
    type: Boolean,
    default: false,
  },
  route: {
    type: String,
    default: "/",
  },
})
</script>

<template>
  <RouterLink
    :to="route"
    :class="[
      'relative flex shrink-0 cursor-pointer py-2 transition-all duration-200 bg-transparent active:bg-white active:text-[#0D2953]  md:top-0 md:px-2 md:text-[16px] lg:px-4 lg:text-[18px] xl:px-7 xl:text-[24px]',
            isActive
        ? 'bg-white text-[#0D2953]'
        : 'text-white hover:bg-white/30 hover:text-[#0D2953]'
    ]"
  >
    <slot></slot>
  </RouterLink>
</template>

<style scoped></style>
