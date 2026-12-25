import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  modules: ["@nuxtjs/sitemap", "@nuxt/content", "@nuxt/ui", "@pinia/nuxt"],
  site: { url: "https://ichikajs.vercel.app" },
  nitro: { prerender: { routes: ["/sitemap.xml"] } },
  content: {
    build: {
      markdown: {
        highlight: {
          theme: {
            light: "rose-pine-dawn",
            default: "rose-pine-dawn",
            dark: "rose-pine",
          },
        },
      },
    },
  },
  devtools: { enabled: true },
  compatibilityDate: "2024-04-03",
  vite: {
    plugins: [tailwindcss()],
  },
  css: ["~/assets/css/main.css"],
  app: {
    head: {
      htmlAttrs: { lang: "en" },
      link: [{ rel: "icon", type: "image/png", href: "/images/favicon.png" }],
      meta: [
        {
          name: "description",
          content: "A class-based, explicitly-typed web framework for Bun.",
        },
        {
          name: "google-site-verification",
          content: "HcJS9NVzovLcdyVw51Q2WuNdqpHhmE1UiBbyMiBRV6M",
        },
      ],
    },
  },
  fonts: {
    defaults: {
      subsets: ["latin", "latin-ext"],
    },
  },
});
