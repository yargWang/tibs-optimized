<script setup>
import SearchBar from '@/components/SearchBar.vue'
import { useRentalStore } from '@/composables/useRentalStore.js'

const { state, filteredList, selectFilters } = useRentalStore()
</script>

<template>
  <SearchBar
    v-model:guests="state.guests"
    v-model:hashtag="state.hashtag"
    @search="selectFilters"
  />

  <!-- filteredList 就是你要渲染的清單 -->
  <div v-for="[id, item] in filteredList" :key="id">
    {{ id }} - {{ item.caption }} (max: {{ item.max_capacity }}) / {{ item.tag }}
  </div>
</template>
