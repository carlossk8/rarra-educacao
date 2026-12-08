<script setup lang="ts">
import { X } from 'lucide-vue-next'
import type { Course } from '~/types/course'

const emit = defineEmits<{ close: []; save: [course: Omit<Course, 'id'>] }>()
const form = reactive({ title: '', category: 'Educação', workload: '40 horas', level: 'Básico', description: '', url: 'https://moodle.ifrs.edu.br/course/index.php' })
const submit = () => { emit('save', { ...form }); emit('close') }
</script>
<template>
  <div class="fixed inset-0 z-[70] grid place-items-center bg-slate-950/55 p-4" role="dialog" aria-modal="true" aria-labelledby="modal-title" @click.self="emit('close')">
    <form class="w-full max-w-xl rounded-3xl bg-white p-6 shadow-2xl sm:p-8" @submit.prevent="submit">
      <div class="flex items-center justify-between"><div><p class="eyebrow">Demonstração administrativa</p><h2 id="modal-title" class="font-display mt-2 text-2xl font-black">Adicionar curso à vitrine</h2></div><button type="button" class="rounded-xl p-2 hover:bg-slate-100" aria-label="Fechar" @click="emit('close')"><X /></button></div>
      <div class="mt-6 grid gap-4 sm:grid-cols-2">
        <label class="sm:col-span-2"><span class="text-sm font-bold">Nome do curso</span><input v-model="form.title" required class="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3" /></label>
        <label><span class="text-sm font-bold">Categoria</span><input v-model="form.category" required class="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3" /></label>
        <label><span class="text-sm font-bold">Carga horária</span><input v-model="form.workload" required class="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3" /></label>
        <label class="sm:col-span-2"><span class="text-sm font-bold">Descrição</span><textarea v-model="form.description" required rows="3" class="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3" /></label>
        <label class="sm:col-span-2"><span class="text-sm font-bold">Link oficial</span><input v-model="form.url" required type="url" class="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3" /></label>
      </div>
      <button class="mt-6 w-full rounded-xl bg-rarra-700 px-5 py-3 font-bold text-white hover:bg-rarra-800">Salvar no navegador</button>
    </form>
  </div>
</template>
