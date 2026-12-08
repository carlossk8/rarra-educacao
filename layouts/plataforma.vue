<script setup lang="ts">
import { ArrowLeft, BookOpen, Bot, GraduationCap, Home, Landmark, MapPin, Menu, UserRound, Users, X } from 'lucide-vue-next'
const menuOpen = ref(false)
const items = [
  { label: 'Dashboard', icon: Home, href: '/plataforma' }, { label: 'Cursos Gratuitos', icon: GraduationCap, href: '/plataforma/cursos' },
  { label: 'História de Eirunepé', icon: BookOpen, href: '/plataforma/historia' }, { label: 'Cidadania', icon: Users, href: '/plataforma/cidadania' },
  { label: 'Comunidades', icon: MapPin, href: '/plataforma/comunidades' }, { label: 'Assistente IA', icon: Bot, href: '/plataforma/assistente' },
  { label: 'Área do Aluno', icon: UserRound, href: '/plataforma/aluno' }
]
const route = useRoute()
</script>

<template>
  <div class="min-h-screen bg-[#eef4fb] text-[#071d43]">
    <button class="fixed left-4 top-4 z-[70] rounded-xl bg-[#063263] p-3 text-white shadow-xl lg:hidden" aria-label="Abrir menu" @click="menuOpen = !menuOpen"><X v-if="menuOpen"/><Menu v-else/></button>
    <div v-if="menuOpen" class="fixed inset-0 z-50 bg-slate-950/50 lg:hidden" @click="menuOpen = false"/>
    <aside :class="['fixed inset-y-0 left-0 z-[60] flex w-[262px] flex-col overflow-y-auto bg-gradient-to-b from-[#052a55] to-[#001a3c] text-white transition-transform duration-300 lg:!translate-x-0', menuOpen ? 'translate-x-0' : '-translate-x-full']">
      <div class="flex min-h-[170px] flex-col items-center justify-center border-b border-white/10 px-5 py-6"><div class="rounded-2xl bg-white p-2 shadow-lg"><img src="/images/logo-provisorio.jpeg" alt="Vereador Rarrá" class="h-20 w-44 rounded-xl object-cover"/></div><strong class="mt-3 text-sm tracking-wide text-[#ffd220]">RARRÁ EDUCAÇÃO</strong><span class="mt-1 text-xs italic text-white/75">Conhecimento que transforma vidas.</span><NuxtLink to="/" class="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm font-bold text-white transition hover:bg-white/20" @click="menuOpen=false"><ArrowLeft :size="18"/>Voltar ao site do vereador</NuxtLink></div>
      <nav class="flex-1 py-4" aria-label="Menu principal"><NuxtLink v-for="item in items" :key="item.label" :to="item.href" :class="['mx-2 flex items-center gap-4 rounded-xl px-5 py-3 text-[15px] font-semibold transition', route.path === item.href ? 'bg-gradient-to-r from-[#1185f4] to-[#005dc8] shadow-lg' : 'text-white/90 hover:bg-white/10']" @click="menuOpen=false"><component :is="item.icon" :size="21"/>{{ item.label }}</NuxtLink></nav>
      <div class="m-4 rounded-2xl border border-white/15 bg-white/5 p-4"><div class="flex items-center gap-3"><Landmark class="text-[#ffd220]"/><div><div class="text-sm font-bold">Câmara Municipal</div><div class="text-xs text-white/65">de Eirunepé AM</div></div></div></div>
    </aside>
    <div class="min-h-screen lg:pl-[262px]">
      <header class="relative h-[164px] overflow-hidden bg-gradient-to-r from-[#062b58] via-[#0b4d73] to-[#dbeafe]"><img src="/images/dashboard-referencia.png" alt="" class="absolute inset-0 h-full w-full object-cover object-[50%_0%] opacity-30 mix-blend-luminosity"/><div class="absolute inset-0 bg-gradient-to-r from-[#052a55] via-[#063b66]/80 to-white/10"/><div class="relative flex h-full items-center px-6 pl-20 lg:px-10"><div class="max-w-2xl text-white"><h1 class="text-3xl font-black italic sm:text-4xl">Vereador <span class="text-[#ffd220]">Rarrá</span></h1><p class="mt-2 text-lg font-bold italic leading-snug sm:text-2xl">Por uma Eirunepé mais educada,<br class="hidden sm:block"/> conectada e com oportunidades para todos.</p></div></div></header>
      <main><slot/></main>
      <footer class="flex flex-col items-center justify-between gap-3 bg-[#052a55] px-7 py-4 text-xs text-white/85 sm:flex-row"><div><strong>Rarrá Educação</strong><span class="mx-3">•</span>Câmara Municipal de Eirunepé AM</div><NuxtLink to="/" class="font-bold text-[#ffd220]">Voltar ao site do vereador</NuxtLink><div>Plataforma demonstrativa segura</div></footer>
    </div>
  </div>
</template>
