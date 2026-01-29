<script setup>
defineProps({
  left: { type: String, default: '最新' },
  right: { type: String, default: '消息' },
  color: { type: String, default: "text-black"},
})
</script>

<template>
  <div class="flex font-bold mb-6 items-stretch" :class="color">
    <!-- Left -->
    <div class="text-[96px] tracking-[15px] leading-none">
      <slot name="left">{{ left }}</slot>
    </div>

    <!-- Right (match height + center) -->
    <div class="h-full grid place-items-center">
      <div class="text-[40px] tracking-[12px] [writing-mode:vertical-rl]">
        <slot name="right">{{ right }}</slot>
      </div>
    </div>
  </div>
</template>
