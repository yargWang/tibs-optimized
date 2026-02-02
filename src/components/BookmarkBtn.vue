<script setup>
import { ref } from 'vue';
import BaseIcon from "@/components/BaseIcon.vue";
import Swal from 'sweetalert2';

// 建立響應式狀態，紀錄是否已收藏
const isBookmarked = ref(false);

const handleBookmark = () => {
  // 切換狀態
  isBookmarked.value = !isBookmarked.value;

  if (isBookmarked.value) {
    // 只有在變成「已加入」時才跳出視窗
    Swal.fire({
      title: "已加入合作提案",
      text: "您可以在上方【合作提案】中查看已收藏的內容",
      icon: "success",
      confirmButtonText: "確定",
      confirmButtonColor: "#0D2953",
      showCloseButton: true,
      allowOutsideClick: false,
    });
  }
};
</script>

<template>
  <!-- 外層黑框：如果已收藏，背景也可以改色或保持黑色 -->
  <div 
    @click="handleBookmark"
    class="relative w-7 h-9 bg-black bookmark-clip cursor-pointer transition-all active:scale-95"
    :class="{ 'bg-[#C62828]': isBookmarked }"
  >
    <div 
      class="absolute top-[1px] left-[1px] w-[26px] h-[34px] bookmark-clip transition-colors flex justify-center pt-1"
      :class="isBookmarked ? 'bg-[#C62828]' : 'bg-white hover:bg-gray-100'"
    >
      <BaseIcon 
        :name="isBookmarked ? 'material-symbols:check' : 'material-symbols:add'" 
        class="text-xs scale-75 transition-colors"
        :class="isBookmarked ? 'text-white' : 'text-black'"
      />
    </div>
  </div>
</template>

<style scoped>
  .bookmark-clip {
    clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 80%, 0 100%);
  }
</style>
