<script setup lang="ts">
type ArticleDoc = {
  path: string;
  title?: string;
  description?: string;
};

defineProps<{ doc: ArticleDoc }>();
</script>

<template>
  <NuxtLink
    :to="doc.path"
    class="group mb-4 flex items-center gap-4 rounded-lg border border-border bg-card p-5 transition-all duration-200 last:mb-0 hover:-translate-y-0.5 hover:border-secondary/50 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transform-none motion-reduce:transition-none"
  >
    <span
      class="flex size-10 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground"
      aria-hidden="true"
    >
      <Icon name="lucide:file-text" size="18" />
    </span>

    <span class="min-w-0 flex-1">
      <span
        class="block text-base font-semibold text-foreground transition-colors font-(family-name:--font-heading) group-hover:text-primary"
      >
        {{ doc.title ?? "Untitled" }}
      </span>
      <span
        v-if="doc.description"
        class="mt-1 line-clamp-2 text-sm leading-relaxed text-muted-foreground"
      >
        {{ doc.description }}
      </span>
    </span>

    <Icon
      name="lucide:arrow-right"
      size="18"
      class="shrink-0 text-muted-foreground transition-all duration-200 group-hover:translate-x-1 group-hover:text-secondary motion-reduce:transform-none"
      aria-hidden="true"
    />
  </NuxtLink>
</template>