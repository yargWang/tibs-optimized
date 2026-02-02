<script setup>
	import BannerBtn from '@/components/BannerBtn.vue'
	import BannerVideo from '@/components/BannerVideo.vue'
	import BannerPic1 from '@/assets/img/banner-bg.png'
	import BannerText from '@/components/BannerText.vue'
	import Footer from '@/components/Footer.vue'
	import SectionTitle from '@/components/SectionTitle.vue'
	import BaseIcon from "@/components/BaseIcon.vue"
	import searchBg from "@/assets/img/search-bg.png"
	import SearchBar from '@/components/SearchBar.vue'
	import NewsItem from "@/components/NewsItem.vue"
	import baseballField from "@/assets/img/baseball-stadium.png"
	import baseballFieldSvg from "@/assets/img/baseball-stadium.svg"
	import Swiper from "@/components/Swiper.vue"
	import MarqueeSwiper from "@/components/MarqueeSwiper.vue"
	import FieldSvg from "@/components/FieldSvg.vue"
	import ParallaxSection from '@/components/ParallaxSection.vue'
	import calendarPng from "@/assets/img/calendar.png"
</script>
<template>
	<header class="relative">
		<!-- banner區域 -->
		<div class="relative w-full max-h-300">
			<img :src="BannerPic1" alt="Banner" 
			class="hidden md:block w-full h-auto object-cover  
			min-h-[600px] md:min-h-[720px] lg:min-h-[800px] xl:h-[98%]">

			<!-- banner 左邊btn -->
			<div class="absolute flex md:flex-col items-center z-10
            left-[50%] -translate-[50%] md:left-[100px] lg:left-[110px] xl:left-[120px] 2xl:left-[130px]   
            gap-5 top-170 sm:top-160 md:top-[205px] lg:top-[210px] 2xl:top-[230px]">
				<BannerBtn>租借服務</BannerBtn>
				<BannerBtn>精彩賽事</BannerBtn>
				<BannerBtn>關於場地</BannerBtn>
			</div>
			<BannerText></BannerText>
			<!-- 右邊影片 -->
			<BannerVideo></BannerVideo>
		</div>
	</header>
	<!-- image slider -->
	<div class="hidden md:block w-full h-100 mt-10 overflow-hidden">
		<MarqueeSwiper></MarqueeSwiper>
	</div>

	<div class="relative w-full py-220 md:py-50 px-[13px] sm:px-[clamp(13px,10vw,180px)] font-inter">
		<!-- ParallaxSection -->
		<ParallaxSection></ParallaxSection>
		<SectionTitle left="場地" right="介紹" />
		<!-- field -->
		<div class="w-full h-500 shadow-2xl p-10 z-10 bg-white">
			<div class="w-full min-w-[100px] h-[50%] flex flex-col items-center">
				<div class="relative flex">
					<div class="w-18 h-18 flex items-center justify-center rounded-full bg-secondary font-bold text-[48px] absolute -left-9">1</div>
					<span class="text-[40px] bg-[#D9D9D9] font-bold pl-20 pr-10 py-2 tracking-[12px] mb-10">棒球場 內場</span>
				</div>
				<div class="relative">
					<img :src="baseballField" alt="球場平面圖">
					<FieldSvg></FieldSvg>
				</div>
			</div>
			<hr class="w-full border-t border-2 border-dashed border-gray-400 mb-10" />
			<div class="w-full h-[50%] flex flex-col items-center">
				<div class="relative flex">
					<div class="w-18 h-18 flex items-center justify-center rounded-full bg-secondary font-bold text-[48px] absolute -left-9">2</div>
					<span class="text-[40px] bg-[#D9D9D9] font-bold pl-20 pr-10 py-2 tracking-[12px] mb-10">棒球場 外場</span>
				</div>
				<img :src="baseballField" alt="球場平面圖">
			</div>
		</div>
		<div class="w-full bg-white shadow-2xl mt-20 mb-40 flex flex-col items-center px-20 py-10">
			<div class="relative flex">
				<div class="w-18 h-18 flex items-center justify-center rounded-full bg-secondary font-bold text-[48px] absolute -left-9">3</div>
				<span class="text-[40px] bg-[#D9D9D9] font-bold pl-20 pr-10 py-2 tracking-[12px]">附屬多功能運動中心</span>
			</div>
			<p class="indent-[72px] text-[24px] tracking-[4px] leading-[50px] font-medium mt-10">
				臺中洲際棒球場附屬多功能運動中心由「好運來洲際婚宴中心」營運，為結合運動、活動與城市地標功能的複合式場館。建築採用極具特色的薄殼結構工法，直徑約 70 公尺、高約 29 公尺，外型宛如一顆蛋殼，因此被稱為「台中迷你蛋」。此工法透過充氣成型、鋼筋與噴灌水泥打造薄型殼體，兼具結構強度與輕盈視覺。雪梨歌劇院、倫敦大英博物館、北京奧運羽毛球館等世界級建築，亦皆運用相同的薄殼結構工法。
			</p>
			<button type="button" class="flex items-center justify-center self-end mt-2">
				<a href="http://www.lilo-park.com.tw/home.php?lang=tw" target="_blank" ><img src="@/assets/img/lilo-center.png" alt="好運來Logo"></a>
				<div class="bg-[#C30D23] h-18 flex items-center pr-5 -translate-x-1">
					<BaseIcon name="mingcute:arrow-right-fill" class="text-[40px] text-white"></BaseIcon>
				</div>
			</button>
		</div>
		<!-- rental -->
		<SectionTitle left="租借" right="服務" />
		<div class="w-full h-[450px] bg-cover bg-center bg-no-repeat text-white font-inter flex flex-col items-center py-20 px-10 mb-40" :style="{ backgroundImage: `url(${searchBg})` }">
			<p class="font-bold text-[48px] mb-5">為每一個重要時刻，提供最到位的舞台！</p>
			<p class="text-[24px] mb-15">從現在開始，選擇你心中的日期、時段和容納人數，一步一步，把想法變成一個真的會發生的畫面。</p>
			<SearchBar></SearchBar>
		</div>
		<!-- News and Calendar -->
		<div class="relative w-full h-250 flex gap-30 pb-20 font-inter">
			<!-- News -->
			<div class="pt-25 w-[50%]">
				<SectionTitle />
				<div class="flex flex-col gap-10">
					<NewsItem></NewsItem>
					<NewsItem :item="{
							date: { year: '2026', md: '01.10' },
    						title: '洲際棒球場場館升級，迎接國際賽事！！'
  					}"></NewsItem>
  					<NewsItem :item="{
							date: { year: '2025', md: '12.29' },
    						title: '跨年音樂與棒球慶典熱力登場'
  					}"></NewsItem>
  					<NewsItem :item="{
							date: { year: '2025', md: '12.12' },
    						title: '優化觀眾動線、提升球場照明與 LED 大螢幕顯示效果'
  					}"></NewsItem>
				</div>
			</div>
			<!-- Calendar -->
			<div class="pt-25 pb-40 w-[50%]">
				<p class="font-bold text-[35px]">
					<span class="text-[96px] leading-none">場地租借</span>
					行事曆
				</p>
				<div class="w-full h-full bg-contain bg-center bg-no-repeat" :style="{ backgroundImage: `url(${calendarPng})` }"></div>
			</div>
		</div>
		<!-- 精彩賽事 -->
		<div class="h-185 pt-30 flex">
			<div class="w-[30%] h-full">
				<hr class="bg-black w-70 h-1 mb-4" />
				<div class="flex font-bold mb-6 items-stretch">
					<div class="h-full grid place-items-center">
						<div class="text-[40px] tracking-[12px] [writing-mode:vertical-rl] mr-3">
							精彩
						</div>
					</div>
					<div class="text-[96px] tracking-[15px] leading-none">
						賽事
					</div>
				</div>
			</div>
			<div class="w-[70%] h-full rounded-2xl overflow-hidden">
				<Swiper></Swiper>
			</div>
		</div>
		<!-- videos -->
		<div class="flex w-full py-20 gap-20">
			<div class="w-[50%] aspect-video">
				<iframe class="w-full h-full rounded-xl" src="https://www.youtube.com/embed/ELg8zHp5q0A?si=lc3Edny6WtjeowPG" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
			</div>
			<div class="w-[50%] aspect-video ">
				<iframe class="w-full h-full rounded-xl" src="https://www.youtube.com/embed/ZI0yye2yhjg?si=LtL3UJlhE372Eu48" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
			</div>
		</div>
	</div>
</template>
<style scoped></style>