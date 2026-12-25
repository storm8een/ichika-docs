<script setup lang="ts">
const { section, items } = useSidebar();

// groups start open, so only track the ones you close
const closed = ref<Record<string, boolean>>({});

const toggle = (path: string): void => {
  closed.value[path] = !closed.value[path];
};

// Mobile drawer state — owned by the docs layout via v-model:open
const open = defineModel<boolean>("open", { default: false });

// Close the drawer on navigation, otherwise it covers the page you just opened
const route = useRoute();
watch(
  () => route.path,
  (): void => {
    open.value = false;
  },
);
</script>

<template>
  <aside
    class="fixed inset-y-0 left-0 z-40 w-72 max-w-[85vw] overflow-y-auto border-r border-border bg-background px-4 py-6 transition-transform duration-200 ease-out lg:sticky lg:inset-y-auto lg:top-(--navbar-h) lg:z-auto lg:h-[calc(100vh-var(--navbar-h))] lg:w-64 lg:max-w-none lg:shrink-0 lg:translate-x-0"
    :class="open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'"
  >
    <!-- Drawer header, mobile only -->
    <div class="mb-4 flex items-center justify-between lg:hidden">
      <span class="px-3 text-sm font-semibold text-foreground capitalize">{{
        section
      }}</span>
      <button
        class="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-primary"
        aria-label="Close navigation"
        @click="open = false"
      >
        <Icon name="lucide:x" size="18" />
      </button>
    </div>

    <nav>
      <ul class="flex flex-col gap-1">
        <li v-for="item in items" :key="item.path">
          <!-- folder: collapsible group -->
          <template v-if="item.children?.length">
            <button
              class="flex w-full items-center justify-between rounded-md px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
              @click="toggle(item.path)"
            >
              {{ item.title }}
              <Icon
                name="lucide:chevron-right"
                size="16"
                class="text-muted-foreground transition-transform duration-200"
                :class="{ 'rotate-90': !closed[item.path] }"
              />
            </button>

            <ul
              v-show="!closed[item.path]"
              class="ml-3 mt-1 flex flex-col gap-0.5 border-l border-border pl-3"
            >
              <li v-for="child in item.children" :key="child.path">
                <NuxtLink
                  :to="child.path"
                  class="block rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-primary"
                  active-class="text-primary bg-accent font-medium"
                >
                  {{ child.title }}
                </NuxtLink>
              </li>
            </ul>
          </template>

          <!-- single page: plain link -->
          <NuxtLink
            v-else
            :to="item.path"
            class="block rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-primary"
            active-class="text-primary bg-accent font-medium"
          >
            {{ item.title }}
          </NuxtLink>
        </li>
      </ul>
    </nav>
  </aside>
</template>
