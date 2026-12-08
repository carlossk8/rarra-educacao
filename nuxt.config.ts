export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      title: 'Rarrá Educação | Eirunepé',
      meta: [
        { name: 'description', content: 'Educação, cidadania e atuação parlamentar mais perto da população de Eirunepé.' },
        { name: 'theme-color', content: '#08783f' }
      ]
    }
  }
})
