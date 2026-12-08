<script setup lang="ts">
defineProps<{ eyebrow: string; title: string; description?: string; light?: boolean }>()
</script>
<template>
  <div :class="['max-w-3xl', light ? 'text-white' : 'text-slate-900']">
    <p :class="['eyebrow', light && '!text-rarra-200']">{{ eyebrow }}</p>
    <h2 class="font-display mt-3 text-3xl font-black leading-tight sm:text-4xl">{{ title }}</h2>
    <p v-if="description" :class="['mt-4 text-base leading-7 sm:text-lg', light ? 'text-rarra-50/80' : 'text-slate-600']">{{ description }}</p>
  </div>
</template>
