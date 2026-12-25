<script setup lang="ts">
import { useThemeStore } from "#imports";

const themeStore = useThemeStore();
</script>

<template>
  <nav
    class="sticky top-0 z-30 flex h-(--navbar-h) w-full items-center justify-between border-b border-border bg-background px-6"
  >
    <NuxtLink :to="'/'">
      <logo width="120" />
    </NuxtLink>

    <ul class="inline-flex gap-6 text-sm font-medium text-muted-foreground">
      <li>
        <NuxtLink
          to="/docs"
          class="hover:text-primary transition-colors"
          :class="{ 'text-primary': $route.path.startsWith('/docs') }"
          >Docs</NuxtLink
        >
      </li>
      <li>
        <NuxtLink
          to="/community"
          class="hover:text-primary transition-colors"
          :class="{ 'text-primary': $route.path.startsWith('/community') }"
          >Community</NuxtLink
        >
      </li>
    </ul>

    <div class="flex gap-2">
      <button
        aria-label="Toggle theme"
        class="cursor-pointer text-muted-foreground hover:text-primary transition-colors"
        @click="themeStore.toggleTheme()"
      >
        <!-- shown in light mode -->
        <Icon name="lucide:moon" size="22" class="block dark:hidden" />
        <!-- shown in dark mode -->
        <Icon name="lucide:sun" size="22" class="hidden dark:block" />
      </button>

      <a href="https://github.com/yusuf-codes10/ichikax-core" target="_blank">
        <Icon
          name="lucide:github"
          size="22"
          class="cursor-pointer text-muted-foreground hover:text-primary transition-colors"
        />
      </a>
    </div>
  </nav>
</template>
