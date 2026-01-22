<script setup>

import BannerBtn from '@/components/BannerBtn.vue';
import BannerPic1 from '@/assets/img/bannerbg.png';
import BannerText from '@/assets/img/BannerText.svg'

</script>

<template>
    <header class="relative overflow-x-hidden">
       
        <!-- banner區域 -->
        <div class="relative w-full h-250">
            <img :src="BannerPic1" alt="Banner"
                class=" hidden md:block w-full h-auto object-cover  min-h-[600px] md:min-h-[700px]">

            <!-- banner 左邊btn -->
            <div class="absolute  flex md:flex-col items-center z-10
            left-[50%] -translate-[50%] md:left-[100px] lg:left-[110px] xl:left-[120px] 2xl:left-[130px]   
            gap-5 top-[65%] sm:top-[65%] md:top-[220px] lg:top-[220px] 2xl:top-[230px]">
                <BannerBtn>租借服務</BannerBtn>
                <BannerBtn>精彩賽事</BannerBtn>
                <BannerBtn>關於場地</BannerBtn>
            </div>
            <div class="absolute 
                bottom-[400px] sm:bottom-[400px] md:bottom-[350px] lg:bottom-[370px] xl:bottom-[235px] 2xl:bottom-[165px] 
                left-3 md:left-5 z-10 ">
                <img :src="BannerText" alt="洲際棒球場標題" class="w-full h-auto 
                w-[600px] sm:w-[680px] md:w-[650px] lg:w-[730px] xl:w-[900px] 2xl:w-[1000px]">
            </div>

            <!-- 右邊影片 -->
            <div class="absolute md:top-[85px] top-0 
            right-0 md:right-5 lg:right-7 xl:right-8  2xl:right-10 
            sm:w-full md:w-[740px] lg:w-[990px] xl:w-[1195px] 2xl:w-[1300px] 
            h-[765px] sm:h-[800px] md:h-[570px] xl:h-[680px] 2xl:h-[750px]
             overflow-hidden  home-plate">
                <video class="w-full h-full sm:h-[800px] object-cover scale-105" autoplay muted loop playsinline
                    preload="metadata">
                    <source src="/video/video.mp4" type="video/mp4">
                </video>
            </div>
        </div>
    </header>
</template>


<style scoped>
.home-plate {
    clip-path: polygon(0% 0%, 100% 0%, 100% 90%, 50% 100%, 0% 90%);
}

@media (min-width: 640px) {
    .home-plate {
        clip-path: polygon(0% 0%, 100% 0%, 100% 85%, 50% 100%, 0% 85%);
    }
}

@media (min-width: 768px) {
    .home-plate {
        clip-path: polygon(0% 0%, 100% 0%, 100% 75%, 50% 100%, 0% 75%);
    }
}

@media (min-width: 1024px) {
    .home-plate {
        clip-path: polygon(0% 0%, 100% 0%, 100% 70%, 50% 100%, 0% 70%);
    }
}
</style>
