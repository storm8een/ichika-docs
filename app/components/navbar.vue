<script setup lang="ts">
import { useThemeStore } from "#imports";

const themeStore = useThemeStore();
const route = useRoute();
const menuOpen = ref<boolean>(false);

// one list for both desktop and mobile
const links = [
  { label: "Docs", to: "/docs" },
  { label: "Community", to: "/community" },
];

watch(
  () => route.path,
  (): void => {
    menuOpen.value = false;
  },
);
</script>

<template>
  <nav
    class="sticky top-0 z-30 flex h-(--navbar-h) w-full items-center justify-between border-b border-border bg-background px-4 sm:px-6"
  >
    <NuxtLink to="/" @click="menuOpen = false">
      <logo width="120" />
    </NuxtLink>

    <ul class="hidden gap-6 text-sm font-medium text-muted-foreground md:flex">
      <li v-for="link in links" :key="link.to">
        <NuxtLink
          :to="link.to"
          class="transition-colors hover:text-primary"
          :class="{ 'text-primary': route.path.startsWith(link.to) }"
        >
          {{ link.label }}
        </NuxtLink>
      </li>
    </ul>

    <div class="flex items-center gap-2">
      <button
        aria-label="Toggle theme"
        class="flex cursor-pointer rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-primary"
        @click="themeStore.toggleTheme()"
      >
        <Icon name="lucide:moon" size="22" class="block dark:hidden" />
        <Icon name="lucide:sun" size="22" class="hidden dark:block" />
      </button>

      <a
        href="https://github.com/storm8een/ichika"
        target="_blank"
        aria-label="GitHub repository"
        class="flex rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-primary"
      >
        <Icon name="lucide:github" size="22" />
      </a>

      <button
        class="flex cursor-pointer rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-primary md:hidden"
        :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
        :aria-expanded="menuOpen"
        @click="menuOpen = !menuOpen"
      >
        <Icon :name="menuOpen ? 'lucide:x' : 'lucide:menu'" size="22" />
      </button>
    </div>

    <!-- Mobile menu -->
    <ul
      v-if="menuOpen"
      class="absolute inset-x-0 top-full flex flex-col gap-1 border-b border-border bg-background px-4 py-3 shadow-md md:hidden"
    >
      <li v-for="link in links" :key="link.to">
        <NuxtLink
          :to="link.to"
          class="block rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-primary"
          :class="{ 'bg-accent text-primary': route.path.startsWith(link.to) }"
          @click="menuOpen = false"
        >
          {{ link.label }}
        </NuxtLink>
      </li>
    </ul>
  </nav>
</template>