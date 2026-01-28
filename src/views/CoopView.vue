<script setup>
import HashTag from '@/components/HashTag.vue';
import GeneralFrame from '@/components/GeneralFrame.vue';
</script>

<template>
    <!-- ----------背景部分--------- -->
    <GeneralFrame titleLeft="合作" titleRight="提案">
        <div class="w-full h-690 bg-white rounded-[16px]">
            <!-- 2. 內容層 -->
            <div class="z-10">
                <div class="relative bg-white h-[1330px] w-[90%] mt-5 m-auto rounded-xl p-10">
                    <div>
                        <div class="text-[36px] font-bold tracking-widest">
                            基本資料
                            <span class="text-[#C62828] ">*</span>
                            <span class="text-[18px]">為必填資料，請填寫後送出</span>
                        </div>

                        <div class="mt-10 flex items-start gap-5 ">
                            <div class="flex flex-col w-[45%]">
                                <label for="name" class="text-[22px] border-l-2 border-black pl-3">
                                    申請人姓名 <span class="text-[#C62828]">*</span>
                                </label>
                                <input type="text" name="name" id="name"
                                    class="mt-3 border border-gray-300 rounded px-2 py-1 w-full">
                            </div>

                            <div class="flex flex-col flex-1">
                                <label for="company" class="text-[22px] border-l-2 border-black pl-3">
                                    公司行號 / 單位名稱<span class="text-[#C62828]">*</span>
                                </label>
                                <input type="text" name="company" id="company"
                                    class="mt-3 border border-gray-300 rounded px-2 py-1 w-full">
                            </div>
                        </div>
                        <div class="flex mt-10 gap-3">
                            <div class="flex flex-col w-[35%]">
                                <label for="mail" class="text-[22px] border-l-2 border-black pl-3">
                                    聯絡信箱 <span class="text-[#C62828] ">*</span>
                                </label>
                                <div class="flex items-center gap-2 mt-2">
                                    <input type="checkbox" name="copy" id="copy" class="w-4 h-4">
                                    <label for="copy" class="text-[16px] cursor-pointer">副本到此信箱</label>
                                </div>
                                <input type="text" name="mail" id="mail"
                                    class="mt-3 border border-gray-300 rounded px-2 py-1 w-full">
                            </div>
                            <div class="flex flex-col flex-1 mt-8">
                                <label for="taxID" class="text-[22px] border-l-2 border-black pl-3">
                                    統一標號
                                </label>
                                <input type="text" name="taxID" id="taxID"
                                    class="mt-3 border border-gray-300 rounded px-2 py-1 w-full">
                            </div>
                            <div class="flex flex-col flex-1 mt-8">
                                <label for="tel" class="text-[22px] border-l-2 border-black pl-3">
                                    聯絡電話<span class="text-[#C62828] ">*</span>
                                </label>
                                <input type="text" name="tel" id="tel"
                                    class="mt-3 border border-gray-300 rounded px-2 py-1 w-full">
                            </div>
                        </div>
                        <div class="flex flex-col flex-1 mt-8">
                            <label for="address" class="text-[22px] border-l-2 border-black pl-3">
                                通訊地址<span class="text-[#C62828] ">*</span>
                            </label>
                            <input type="text" name="address" id="address"
                                class="mt-3 border border-gray-300 rounded px-2 py-1 w-full">
                        </div>
                    </div>
                    <div class="bg-blue-100">
                        <div class="text-[36px] font-bold tracking-widest">
                            租借資料
                        </div>
                        <div class="mt-10 flex items-start gap-5 ">
                            <div class="flex flex-col w-[45%]">
                                <label for="date" class="text-[22px] border-l-2 border-black pl-3">
                                    預估租借日期
                                </label>
                                <input type="text" name="date" id="date"
                                    class="mt-3 border border-gray-300 rounded px-2 py-1 w-full">
                            </div>

                            <div class="flex flex-col flex-1">
                                <label for="time" class="text-[22px] border-l-2 border-black pl-3">
                                    預估租借時間
                                </label>
                                <input type="text" name="time" id="time"
                                    class="mt-3 border border-gray-300 rounded px-2 py-1 w-full">
                            </div>
                        </div>
                        <div class="mt-10 flex items-start gap-5 ">
                            <div class="flex flex-col w-[35%]">
                                <label for="name" class="text-[22px] border-l-2 border-black pl-3">
                                    預估人數
                                </label>
                                <input type="text" name="name" id="name"
                                    class="mt-3 border border-gray-300 rounded px-2 py-1 w-full">
                            </div>

                            <div class="flex flex-col flex-1">
                                <label for="company" class="text-[22px] border-l-2 border-black pl-3">
                                    預估用途
                                </label>
                                <div class="mt-2 flex gap-3 ">
                                    <HashTag>辦公室</HashTag>
                                    <HashTag>會議室</HashTag>
                                </div>
                            </div>
                        </div>

                    </div>
                    <div>手冊說明+送出</div>
                </div>
            </div>
        </div>
    </GeneralFrame>
</template>

<style scoped>
/* 徹底移除 body 預設邊距 */
body {
    margin: 0;
    padding: 0;
}
</style>
