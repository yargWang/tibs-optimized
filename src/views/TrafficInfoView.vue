<script setup>
import GeneralFrame from '@/components/GeneralFrame.vue';
import trafficmap from '@/assets/img/trafficmap.svg';
import BaseIcon from '@/components/BaseIcon.vue';
const mapUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3639.2270988614146!2d120.68275282534987!3d24.19882467836711!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x346917951156a4fd%3A0x4e48010d8fbdf059!2z6Ie65Lit5rSy6Zqb5qOS55CD5aC0!5e0!3m2!1szh-TW!2stw!4v1769610278605!5m2!1szh-TW!2stw";
</script>

<template>
    <GeneralFrame titleLeft="交通" titleRight="資訊" subTitle1="路線資訊">
        <div class="w-full h-auto bg-white rounded-[16px] mb-10">
            <div class="p-10 md:p-15">
                <!-- 第一部分：路線圖 -->
                <div class="mb-12">
                    <div class="text-[28px] md:text-[36px] border-l-2 border-black pl-3 leading-none block font-bold">
                        路線資訊
                    </div>
                    <div class="mt-10">
                        <img :src="trafficmap" alt="交通路線圖" class="w-full h-auto object-contain">
                    </div>
                </div>

                <!-- 第二部分：Google Map -->
                <div class="mt-10">
                    <div class="text-[36px] border-l-2 border-black pl-3 leading-none block font-bold">
                        Google Map
                    </div>
                    <div class="w-full h-[600px] rounded-xl overflow-hidden shadow-lg border-none mt-8">
                        <iframe :src="mapUrl" class="w-full h-full border-0" allowfullscreen="" loading="lazy"
                            referrerpolicy="no-referrer-when-downgrade">
                        </iframe>
                    </div>
                </div>
                <div class="mt-10">
                  <div class="text-[36px] border-l-2 border-black pl-3 leading-none block font-bold">
                       周邊平面圖
                    </div>
                    <div class="flex justify-center items-center w-[350px] mt-5">
                        <BaseIcon name="ic:baseline-place" class="ml-2 text-2xl"></BaseIcon>
                    <span>406臺中市北屯區崇德路三段835號</span>
                    </div> 
                    
                </div>
            </div>
        </div>
    </GeneralFrame>
</template>


<style scoped></style>