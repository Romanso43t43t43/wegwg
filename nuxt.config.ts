// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    'usebootstrap'
  ],


  app: { //new
    head: {
      title: 'Romanson',
      meta: [
        {name: 'charset', content: 'utf-8'} //кодировка
      ]
  /*     link: {'stylesheet', href: 'css'} */
    }
  }

})
