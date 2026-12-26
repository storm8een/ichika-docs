<script setup lang="ts">
import type { NuxtError } from "#app";

const props = defineProps<{ error: NuxtError }>();

const is404 = computed(() => props.error.statusCode === 404);
const heading = computed(() =>
  is404.value ? "Page not found" : "Something went wrong",
);

useSeoMeta({ title: () => `${heading.value} · Ichika` });

const handleClearError = () => clearError({ redirect: "/" });
</script>

<template>
  <div class="min-h-screen bg-background text-foreground">
    <Navbar />
    <main
      class="flex flex-col items-center gap-4 px-6 py-20 sm:py-28 text-center"
    >
      <p class="text-7xl sm:text-8xl font-bold text-secondary">
        {{ error.statusCode }}
      </p>
      <h1 class="text-2xl sm:text-3xl font-bold">{{ heading }}</h1>
      <p class="max-w-md text-muted-foreground">
        {{
          is404
            ? "Sorry, the page you are looking for does not exist."
            : "Please try again in a moment."
        }}
      </p>
      <div class="mt-4 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          class="px-5 py-2.5 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:bg-primary-hover transition-colors cursor-pointer"
          @click="handleClearError"
        >
          Go back home
        </button>
        <NuxtLink
          to="/docs"
          class="px-5 py-2.5 rounded-md border border-border text-sm font-medium hover:bg-accent transition-colors"
        >
          Read the docs
        </NuxtLink>
      </div>
    </main>
  </div>
</template>