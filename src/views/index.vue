<script setup>

import BannerBtn from '@/components/BannerBtn.vue';
import BannerVideo from '@/components/BannerVideo.vue';
import BannerPic1 from '@/assets/img/BannerBg.png';
import BannerText from '@/components/BannerText.vue';
</script>

<template>
    <header class="relative overflow-x-hidden">

        <!-- banner區域 -->
        <div class="relative w-full h-250">
            <img :src="BannerPic1" alt="Banner"
                class=" hidden md:block w-full h-auto object-cover  min-h-[600px] md:min-h-[70%] lg:min-h-[78%] xl:min-h-[83%] 2xl:min-h-[90%]">
            <HamburgerMenu></HamburgerMenu>
            <!-- banner 左邊btn -->
            <div class="absolute  flex md:flex-col items-center z-10
            left-[50%] -translate-[50%] md:left-[100px] lg:left-[110px] xl:left-[120px] 2xl:left-[130px]   
            gap-5 top-[65%] sm:top-[65%] md:top-[220px] lg:top-[220px] 2xl:top-[230px]">
                <BannerBtn>租借服務</BannerBtn>
                <BannerBtn>精彩賽事</BannerBtn>
                <BannerBtn>關於場地</BannerBtn>
            </div>
            <BannerText></BannerText>

            <!-- 右邊影片 -->
            <BannerVideo></BannerVideo>

        </div>
    </header>
</template>

<style scoped></style>
