export default defineNuxtConfig({
  css: [
    '@fontsource/poppins/latin-300.css',
    '@fontsource/poppins/latin-400.css',
    '@fontsource/poppins/latin-500.css',
    '@fontsource/poppins/latin-600.css',
    '~/assets/css/style.css',
    '~/assets/css/portfolio.css',
  ],
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      link: [{ rel: 'icon', href: '/favicon.ico' }],
      meta: [{ name: 'theme-color', content: '#121212' }],
    },
  },
})
