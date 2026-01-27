<script setup>
  defineProps({
    item: {
      type: Object,
      default: () => ({
        date: {
          year: "2026",
          md: "01.13",
        },
        title: "五月天演唱會首場熱力開唱！",
      }),
    },
  })
</script>
<template>
  <div class="w-full bg-white font-oswald ">
    <div class="flex items-center gap-8 px-8 py-6">
      <!-- Date -->
      <div class="w-[110px] leading-none">
        <div class="text-[22px] tracking-wide text-black">
          {{ item.date.year }}
        </div>
        <div class="mt-2 text-[52px] tracking-tight text-black">
          {{ item.date.md }}
        </div>
      </div>
      <!-- Vertical divider -->
      <div class="h-[72px] w-px bg-black/60"></div>
      <!-- Title -->
      <div class="flex-1 min-w-0">
        <div class="text-[34px] tracking-wide text-black truncate">
          {{ item.title }}
        </div>
      </div>
    </div>
  </div>
</template>