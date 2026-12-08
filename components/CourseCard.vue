<script setup lang="ts">
import { BookOpen, Clock, ExternalLink } from 'lucide-vue-next'
import type { Course } from '~/types/course'
defineProps<{ course: Course }>()
</script>
<template>
  <article class="group flex h-full flex-col overflow-hidden rounded-3xl border border-rarra-100 bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:border-rarra-300">
    <div class="h-2 bg-gradient-to-r from-rarra-600 to-rarra-400" />
    <div class="flex flex-1 flex-col p-6">
      <div class="flex items-start justify-between gap-4">
        <span class="rounded-full bg-rarra-50 px-3 py-1 text-xs font-bold text-rarra-700">{{ course.category }}</span>
        <BookOpen class="text-rarra-500" :size="24" />
      </div>
      <h3 class="font-display mt-5 text-xl font-extrabold leading-snug text-slate-900">{{ course.title }}</h3>
      <p class="mt-3 flex-1 text-sm leading-6 text-slate-600">{{ course.description }}</p>
      <div class="mt-5 flex items-center gap-4 border-t border-slate-100 pt-4 text-xs font-semibold text-slate-500">
        <span class="flex items-center gap-1.5"><Clock :size="15" /> {{ course.workload }}</span><span>{{ course.level }}</span>
      </div>
      <a :href="course.url" target="_blank" rel="noopener noreferrer" class="mt-5 flex items-center justify-center gap-2 rounded-xl bg-rarra-700 px-4 py-3 text-sm font-bold text-white transition hover:bg-rarra-800">
        Acessar no IFRS <ExternalLink :size="17" />
      </a>
    </div>
  </article>
</template>
