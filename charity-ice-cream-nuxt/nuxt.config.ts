// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  modules: [
    '@nuxt/fonts'
  ],
  fonts: {
    google: {
      families: {
        'Fredoka One': [400],
        'Open Sans': [300, 400, 600]
      }
    }
  },
  app: {
    head: {
      title: 'Sweet Scoops for a Cause - Charity Ice Cream Event',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { 
          name: 'description', 
          content: 'Join us in making a difference, one delicious scoop at a time! Every ice cream purchase helps support our club\'s charitable initiatives.' 
        }
      ],
      link: [
        { 
          rel: 'stylesheet', 
          href: 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css' 
        }
      ]
    }
  }
})