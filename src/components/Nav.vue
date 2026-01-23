<script setup>
import { ref } from 'vue';

import NavBtn from '@/components/NavBtn.vue';
import Logo from '@/assets/img/logo.svg'
import BannerBgPhone from '@/assets/img/BannerBgPhone.svg'

const activeTab = ref(''); // 記錄當前白底的按鈕
const isRentOpen = ref(false);// 控制下拉選單顯示
const handleNavClick = (tabName) => {
    // 2. 選單開關邏輯
    if (tabName === 'rental') {
        isRentOpen.value = !isRentOpen.value;
    } else {
        isRentOpen.value = false;
    }
};
</script>

<template>
    <nav class="absolute top-0 left-0 w-full h-[80px] bg-transparent 
            flex items-center justify-between px-0 md:px-5 lg:px-6 py-5 z-20">

        <!-- Logo -->
        <div class="mt-3">
            <a href="#"><img :src="Logo" alt="Logo" class="pl-4 w-[210px] lg:w-[180px] xl:w-[200px]"></a>
        </div>

        <!-- 中間btn區 -->
        <div>

            <div class="z-25 md:flex">
                <NavBtn :isActive="activeTab === 'news'" @click="handleNavClick('news')">最新消息</NavBtn>
                <NavBtn :isActive="activeTab === 'about'" @click="handleNavClick('about')">關於洲際</NavBtn>
                <NavBtn :isActive="activeTab === 'traffic'" @click="handleNavClick('traffic')">交通資訊</NavBtn>
                <NavBtn :isActive="activeTab === 'field'" @click="handleNavClick('field')">場地介紹</NavBtn>

                <!-- 租借按鈕+下拉選單 -->
                <div class="relative shrink-0">
                    <NavBtn :isActive="isRentOpen" @click="handleNavClick('rental')">
                        租借服務
                    </NavBtn>

                    <!-- 下拉選單內容 -->
                    <div v-if="isRentOpen"
                        class="absolute top-full left-0 flex flex-col bg-white shadow-xl min-w-full z-40">
                        <NavBtn :isActive="false" class="!text-[#0D2953] custom-active"
                            @click="handleNavClick('areaRental')">區域租借</NavBtn>
                        <NavBtn :isActive="false" class="!text-[#0D2953] custom-active"
                            @click="handleNavClick('bannerRental')">廣告租借</NavBtn>
                    </div>
                </div>
                <NavBtn :isActive="activeTab === 'coop'" @click="handleNavClick('coop')">合作提案</NavBtn>
            </div>
        </div>

        <!-- 右邊尋找+漢堡條 -->
        <div class="flex items-center gap-4 text-white">
            <font-awesome-icon icon="fa-solid fa-magnifying-glass"
                class="!hidden md:!inline-block xl:text-lg cursor-pointer hover:opacity-80 transition-opacity duration-200" />
            <button class="md:hidden text-2xl hover:opacity-80 transition-opacity duration-200">
                <font-awesome-icon icon="fa-solid fa-bars" />
            </button>
            <div class="hidden md:block">
                <NavBtn :isActive="activeTab === 'English'" @click="handleNavClick('English')">EN</NavBtn>
            </div>
        </div>
    </nav>
</template>

<style scoped>
.custom-active:hover::after {
    content: '';
    position: absolute;
    bottom: 4px;
    /* 距離底部的距離 */
    left: 10%;
    /* 左右各留 20% 使其不全滿 (寬度 60%) */
    width: 80%;
    /* 底線寬度 */
    height: 2px;
    /* 底線厚度 */
    background-color: #0D2953;
    transition: all 0.3s;
}
</style>