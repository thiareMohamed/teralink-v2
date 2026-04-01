export default defineNuxtConfig({
  compatibilityDate: "2025-01-15",
  devtools: { enabled: true },
  modules: ["@nuxtjs/tailwindcss", "@nuxtjs/i18n", "@nuxtjs/color-mode"],
  css: ["~/assets/css/main.css", "@fontsource/inter/latin.css"],
  app: {
    head: {
      title: "Teralink",
      meta: [
        {
          name: "description",
          content:
            "Premium reservation experiences for modern businesses and service-first teams."
        }
      ]
    },
    pageTransition: { name: "page", mode: "out-in" },
    layoutTransition: { name: "layout", mode: "out-in" }
  },
  colorMode: {
    classSuffix: "",
    preference: "system",
    fallback: "light"
  },
  i18n: {
    defaultLocale: "en",
    strategy: "no_prefix",
    locales: [
      { code: "en", file: "en.json", name: "English" },
      { code: "fr", file: "fr.json", name: "Francais" }
    ],
    lazy: true,
    langDir: "../locales"
  },
  tailwindcss: {
    viewer: false
  }
});
