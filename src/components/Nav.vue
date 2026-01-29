<script setup>
import { ref, onMounted, onUnmounted } from 'vue'; // 引入生命週期鉤子

import NavBtn from '@/components/NavBtn.vue';
import Logo from '@/assets/img/logo.svg'
import NavBtnPhone from '@/components/NavBtnPhone.vue';
import BannerBgPhone from '@/assets/img/banner-bg-phone.svg'

// --- 共用狀態 ---
const activeTab = ref('');

// --- 電腦版專用 (Desktop) ---
const isAboutOpen = ref(false);
const isRentOpen = ref(false);
const aboutMenuRef = ref(null);
const rentMenuRef = ref(null);
const isTrafficOpen = ref(false);
const trafficMenuRef = ref(null);

// --- 手機版專用 (Mobile) ---
const isMenuOpen = ref(false);      // 側邊欄開關
const isAboutExpanded = ref(false); // 手機版：關於選單展開
const isRentalExpanded = ref(false); // 手機版：租借選單展開

// 電腦版：處理 Nav 點擊
const handleNavClick = (tabName) => {
    activeTab.value = tabName;
    isAboutOpen.value = (tabName === 'about') ? !isAboutOpen.value : false;
    isRentOpen.value = (tabName === 'rental') ? !isRentOpen.value : false;
    isTrafficOpen.value = (tabName === 'traffic') ? !isTrafficOpen.value : false;
};

// 全域點擊偵測：點擊選單「外面」要縮回去
const closeMenus = (e) => {
    if (aboutMenuRef.value && !aboutMenuRef.value.contains(e.target)) isAboutOpen.value = false;
    if (rentMenuRef.value && !rentMenuRef.value.contains(e.target)) isRentOpen.value = false;
    if (trafficMenuRef.value && !trafficMenuRef.value.contains(e.target)) isTrafficOpen.value = false;
};
// 掛載監聽器
onMounted(() => window.addEventListener('click', closeMenus));
onUnmounted(() => window.removeEventListener('click', closeMenus));
</script>

<template>
    <nav class="absolute top-0 left-0 w-full h-[80px] bg-transparent 
            flex items-center justify-between px-0 md:px-5 lg:px-6 py-5 z-20">
        <!-- ----------------logo----------------- -->
        <div class="mt-3">
            <RouterLink to="/" class="block">
                <img :src="Logo" alt="Logo" class="pl-4 w-[210px] lg:w-[180px] xl:w-[200px]">
            </RouterLink>
        </div>
        <!-- -------------------Hamburger Menu------------------- -->
        <section v-if="isMenuOpen" class="fixed inset-0 z-40">
            <div class="md:hidden absolute w-full top-[10px] text-[22px] h-[730px] flex flex-col items-center">
                <!-- 圖片 -->
                <img :src="BannerBgPhone" alt="" class="absolute scale-[1.05] w-full h-full object-cover z-0">
                <!-- 選單 -->
                <div class="relative z-10 mt-[55px] flex flex-col items-center w-full gap-0">
                    <NavBtnPhone @click="handlePhoneClick('news')">最新消息</NavBtnPhone>
                    <NavBtnPhone @click="handlePhoneClick('about')">關於洲際</NavBtnPhone>
                    <NavBtnPhone @click="handlePhoneClick('traffic')">交通資訊</NavBtnPhone>
                    <NavBtnPhone @click="handlePhoneClick('field')">場地介紹</NavBtnPhone>

                    <NavBtnPhone @click="handlePhoneClick('rental')" class="relative">租借服務
                        <i :class="[
                            'fa-solid absolute right-[35%]',
                            isRentalExpanded ? 'fa-angle-up' : 'fa-angle-down'
                        ]"></i>
                    </NavBtnPhone>
                    <div v-if="isRentalExpanded" class="flex flex-col w-full items-center bg-black/10">
                        <NavBtnPhone @click="handlePhoneClick('areaRental')">區域租借</NavBtnPhone>
                        <NavBtnPhone @click="handlePhoneClick('bannerRental')">廣告租借</NavBtnPhone>
                    </div>

                    <NavBtnPhone @click="handlePhoneClick('coop')">合作提案</NavBtnPhone>
                </div>
            </div>
        </section>

        <!-- --------------NAv 中間btn區 ------------------ -->
        <div>
            <div class="z-25 hidden md:flex">
                <NavBtn :isActive="activeTab === 'news'" @click="handleNavClick('news')">最新消息</NavBtn>
                <!-- 關於洲際 + 下拉選單 -->
                <div class="relative shrink-0" ref="rentMenuRef">
                    <NavBtn :isActive="activeTab === 'about'" @click="handleNavClick('about')">
                        關於洲際
                    </NavBtn>
                    <!-- 下拉選單內容 -->
                    <div v-if="isRentOpen"
                        class="absolute top-full left-0 flex flex-col bg-white shadow-xl min-w-full z-40">
                        <NavBtn :isActive="false" class="!text-[#0D2953] custom-active"
                            @click="handleNavClick('areaRental')">球場介紹</NavBtn>
                        <NavBtn :isActive="false" class="!text-[#0D2953] custom-active"
                            @click="handleNavClick('bannerRental')">多功能運動中心</NavBtn>
                    </div>
                </div>

                <NavBtn :isActive="activeTab === 'traffic'" @click="handleNavClick('traffic')">交通資訊</NavBtn>
                <NavBtn :isActive="activeTab === 'field'" @click="handleNavClick('field')">場地介紹</NavBtn>

                <!-- 租借按鈕 + 下拉選單 -->
                <div class="relative shrink-0" ref="rentMenuRef">
                    <NavBtn :isActive="activeTab === 'about'" @click="handleNavClick('about')">
                        關於洲際
                    </NavBtn>
                    <!-- 下拉選單內容 -->
                    <div v-if="isRentOpen"
                        class="absolute top-full left-0 flex flex-col bg-white shadow-xl min-w-full z-40">
                        <NavBtn :isActive="false" class="!text-[#0D2953] custom-active"
                            @click="handleNavClick('areaRental')">球場介紹</NavBtn>
                        <NavBtn :isActive="false" class="!text-[#0D2953] custom-active"
                            @click="handleNavClick('bannerRental')">多功能運動中心</NavBtn>
                    </div>
                </div>

                <NavBtn :isActive="activeTab === 'traffic'" @click="handleNavClick('traffic')">交通資訊</NavBtn>
                <NavBtn :isActive="activeTab === 'field'" @click="handleNavClick('field')">場地介紹</NavBtn>

                <!-- 租借按鈕 + 下拉選單 -->
                <div class="relative shrink-0" ref="rentMenuRef">
                    <NavBtn :isActive="isRentOpen" @click="handleNavClick('rental')">
                        租借服務
                    </NavBtn>
                    <!-- 下拉選單 -->
                    <div v-if="isAboutOpen"
                        class="absolute top-full left-0 flex flex-col bg-white shadow-xl min-w-full z-40">
                        <NavBtn route="/about-field" :isActive="false" class="!text-[#0D2953] custom-active"
                            @click="isAboutOpen = false">球場簡介</NavBtn>
                        <NavBtn route="/about-multi-function" :isActive="false" class="!text-[#0D2953] custom-active"
                            @click="isAboutOpen = false">附屬多功能運動中心</NavBtn>
                    </div>
                </div>
                <!-- 交通資訊區塊 -->
                <div class="relative shrink-0" ref="trafficMenuRef">
                    <NavBtn :isActive="activeTab === 'traffic'" @click.stop="handleNavClick('traffic')">
                        交通資訊
                    </NavBtn>
                    <!-- 下拉選單 -->
                    <div v-if="isTrafficOpen"
                        class="absolute top-full left-0 flex flex-col bg-white shadow-xl min-w-full z-40">
                        <NavBtn route="/traffic-info" :isActive="false" class="!text-[#0D2953] custom-active"
                            @click="isTrafficOpen = false">
                            路線資訊
                        </NavBtn>
                        <NavBtn route="/parking-lots" :isActive="false" class="!text-[#0D2953] custom-active"
                            @click="isTrafficOpen = false">
                            附屬停車場
                        </NavBtn>
                    </div>
                </div>

                <NavBtn :isActive="activeTab === 'field'" @click="handleNavClick('field')">場地介紹</NavBtn>

                <!-- 租借服務區塊 -->
                <div class="relative shrink-0" ref="rentMenuRef">
                    <NavBtn :isActive="activeTab === 'rental'" @click.stop="handleNavClick('rental')">
                        租借服務
                    </NavBtn>
                    <!-- 下拉選單 -->
                    <div v-if="isRentOpen"
                        class="absolute top-full left-0 flex flex-col bg-white shadow-xl min-w-full z-40">
                        <NavBtn route="/area-rental" :isActive="false" class="!text-[#0D2953] custom-active"
                            @click="isRentOpen = false">區域租借</NavBtn>
                        <NavBtn route="/banner-rental" :isActive="false" class="!text-[#0D2953] custom-active"
                            @click="isRentOpen = false">廣告租借</NavBtn>
                    </div>
                </div>
                <NavBtn route="/coop" :isActive="activeTab === 'coop'" @click="handleNavClick('coop')">合作提案</NavBtn>
            </div>
        </div>

        <!-- 右邊尋找+漢堡條 -->
        <div class="flex items-center gap-4 text-white">
            <button @click="toggleMenu"
                class="z-40 md:hidden mr-3 text-2xl hover:opacity-80 transition-opacity duration-200">
                <font-awesome-icon :icon="isMenuOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'" />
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