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
    emailReplyTo: '',
    appBaseUrl: ''
  },
  routeRules: {
    // This page does not depend on a logged-in user or live database data.
    // Serve it as a static Vercel asset instead of waking a server function.
    '/': { prerender: true }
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
