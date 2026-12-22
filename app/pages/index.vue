<script setup lang="ts">
const title = 'Ichika: The class-based web framework for Bun'
const description = 'Explicitly typed classes with built-in validation, built on Bun.serve with zero dependencies.'

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogImage: 'https://ichikajs.vercel.app/images/og.png', // TODO: create 1200×630
  twitterCard: 'summary_large_image'
})
</script>

<template>
  <div class="bg-background">
    <Hero />
    <Features />
  </div>
</template>
