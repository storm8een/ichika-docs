import { defineContentConfig, defineCollection } from "@nuxt/content";
import { defineSitemapSchema } from "@nuxtjs/sitemap/content";
import { z } from "zod";

export default defineContentConfig({
  collections: {
    docs: defineCollection({
      type: "page",
      source: {
        include: "docs/**",
        prefix: "/docs",
      },
      schema: z.object({
        sitemap: defineSitemapSchema(),
      }),
    }),
    community: defineCollection({
      type: "page",
      source: {
        include: "community/**",
        prefix: "/community",
      },
      schema: z.object({
        sitemap: defineSitemapSchema(),
      }),
    }),
    snippets: defineCollection({
      type: "page",
      source: "snippets/**/*.md",
    }),
  },
});
