<script setup>
	import footerImg from "@/assets/img/footer.png"
	import BaseIcon from "@/components/BaseIcon.vue"
</script>
<template>
	<footer class="relative w-full h-145 bg-cover bg-center bg-no-repeat text-white font-inter" :style="{ backgroundImage: `url(${footerImg})` }">
		<div class="px-45 pt-50">
			<!-- title -->
			<p class="text-[36px]">臺中洲際棒球場</p>
			<p class="text-[16px]">Taichung Intercontinental Baseball Stadium</p>
			<div class="flex text-[24px] gap-15 mt-8">
				<!-- info -->
				<address class="not-italic">
					<hr class="bg-white w-100 h-1 mb-4" />
					<p>
						406 台中市北屯區崇德路三段835號
					</p>
					<p>
						<BaseIcon name="basil:phone-outline" class="text-[28px]"></BaseIcon>
						(04) 2422-1588
					</p>
					<p>
						<BaseIcon name="material-symbols:mail-outline-rounded" class="text-[28px]"></BaseIcon>
						yuying.tseng@tibs.com.tw
					</p>
				</address>
				<!-- actions -->
				<nav>
					<hr class="bg-white w-100 h-1 mb-4" />
					<button class="block">
						<BaseIcon name="ic:outline-message" class="text-[28px]"></BaseIcon>
						意見回饋表單
					</button>
					<button class="block">
						<BaseIcon name="mingcute:question-fill" class="text-[28px]"></BaseIcon>
						常見問題
					</button>
				</nav>
			</div>
			<div class="mt-10 flex items-center gap-15">
				<div class="flex gap-4 text-[30px]">
					<BaseIcon name="uiw:facebook"></BaseIcon>
					<BaseIcon name="cib:instagram"></BaseIcon>
					<BaseIcon name="mdi:youtube"></BaseIcon>
				</div>
				<hr class=" bg-white w-45 h-1" />
				<p class="font-bold text-[24px]">Follow us</p>
				
			</div>
		</div>
		<p class="absolute left-[50%] -translate-x-[50%] bottom-18">2026 © 臺中洲際棒球場版權所有</p>
	</footer>
</template>
<style scoped></style>