// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  devtools: { enabled: true },
  srcDir: '.',
  serverDir: 'server/',
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()]
  },
  modules: [],
  runtimeConfig: {
    mongodbUri: '',
    mongodbDb: 'SURHUM-AGRO',
    resendApiKey: '',
    emailFrom: '',
    emailReplyTo: ''
  },
  app: {
    head: {
      title: 'SURHUM-AGRO',
      meta: [{
        name: 'description',
        content: 'Growing agriculture, creating opportunities. Your trusted agriculture partner in Zambia.'
      }]
    }
  }
})