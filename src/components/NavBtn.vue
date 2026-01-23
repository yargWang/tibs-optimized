<script setup>
defineProps({
    isActive: {
        type: Boolean,
        default: false,
    }
});
</script>

<template>

    <button type="button" :class="[
        'relative py-2 md:px-2 lg:px-4 xl:px-7 flex md:top-0 md:text-[16px] lg:text-[18px] xl:text-[22px] shrink-0 transition-all duration-200 cursor-pointer active:bg-white active:text-[#0D2953]',
        isActive
            ? 'bg-white text-[#0D2953]'
            : 'bg-transparent text-white hover:text-[#0D2953] hover:bg-white/30'
    ]">
        <slot></slot>
    </button>

</template>

<style scoped>

</style>