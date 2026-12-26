<script setup lang="ts">
definePageMeta({ layout: 'docs' })

const route = useRoute();
const slug = route.params.slug;
const path = Array.isArray(slug) ? slug.join('/') : slug;

const { data: doc } = await useAsyncData(`community-${path}`, () =>
  queryCollection('community').path(`/community/${path}`).first(),
);

if (!doc.value) {
  throw createError({ statusCode: 404, statusMessage: "Page not found", fatal: true });
}

useSeoMeta({
  title: () => doc.value?.title,
  description: () => doc.value?.description,
});
</script>

<template>
  <div class="w-full max-w-3xl mx-auto px-4 py-8 sm:px-6 sm:py-12">
    <ContentRenderer
      v-if="doc"
      :value="doc"
      class="ichika-prose"
    />
  </div>
</template>
