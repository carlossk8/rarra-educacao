<script setup lang="ts">
defineProps<{ eyebrow: string; title: string; description: string }>()
</script>
<template><header class="rounded-3xl bg-gradient-to-r from-[#073b78] to-[#0877e8] p-7 text-white shadow-lg sm:p-9"><p class="text-xs font-black uppercase tracking-[.2em] text-blue-200">{{ eyebrow }}</p><h1 class="mt-2 text-3xl font-black sm:text-4xl">{{ title }}</h1><p class="mt-3 max-w-3xl text-sm leading-6 text-blue-50/85 sm:text-base">{{ description }}</p></header></template>
