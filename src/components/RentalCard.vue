<script setup>
	import BookmarkBtn from "@/components/BookmarkBtn.vue"
	import BaseIcon from "@/components/BaseIcon.vue"
	import { computed } from "vue"

	const props = defineProps({
		id: { type: String, required: true },
		name: { type: String, default: "辦公室-138" },
		tags: { type: Array, default: () => ["辦公室", "需要桌椅"] },
		floor: { type: String, default: "1F" },
		img: { type: String, default: "coop-slider-1.jpg" },
	})


	const imgSrc = computed(() =>
		`/json-image/${props.img}`
	)
	// const imgSrc = computed(() =>
	// 	new URL(`../assets/img/coop-slider/${props.img}`,
	// 		import.meta.url).href
	// )
</script>
<template>
	<div class="group hover:bg-[#214F83] hover:text-white flex flex-col shadow-[2px_4px_10px_rgba(0,0,0,0.25)] font-inter sm:py-[30px] py-3 px-8 w-full h-auto aspect-94/130">
		<div class="flex justify-between items-center font-bold sm:mb-11 mb-2">
			<p class="text-[24px]">球場外圍</p>
			<BookmarkBtn :id="props.id" />
		</div>
		<img class="w-full h-auto aspect-11/7 object-cover sm:mb-6 mb-2 group-hover:rounded-[100px]" :src="imgSrc" :alt="name">
		<p class="sm:text-[32px] text-[20px] font-bold sm:mb-6 mb-2 tracking-[4px]"> {{ name }} </p>
		<div class="flex flex-wrap gap-3">
			<div v-for="t in tags" :key="t" class="bg-black group-hover:bg-white group-hover:text-[#214F83] tracking-[4px]
               sm:text-[24px] text-[16px] font-bold inline-block text-white
               sm:px-6 sm:py-3 px-3 py-1 sm:rounded-[16px] rounded-[8px]">
				# {{ t }}
			</div>
		</div>
		<div class="flex justify-between items-center mt-auto text-[24px]">
			<div class="w-15 h-15 flex items-center justify-center border-3 group-hover:border-white rounded-full font-bold tracking-[4px] text-[16px]">
				{{ floor }}</div>
			<RouterLink :to="{ name: 'area-rental-inner', params: { id: props.id } }" class="font-bold group-hover:text-[#FF0000] cursor-pointer flex items-center no-underline">
				Read more
				<BaseIcon name="mingcute:arrow-right-fill" class="ml-1" />
			</RouterLink>
		</div>
	</div>
</template>
<style scoped></style>