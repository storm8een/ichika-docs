export const useSidebar = () => {
  const route = useRoute();
  const section = computed(() =>
    route.path.startsWith("/community") ? "community" : "docs",
  );

  const { data: items } = useAsyncData(
    () => `nav-${section.value}`,
    async () => {
      const tree = await queryCollectionNavigation(section.value);
      // unwrap the "/docs" or "/community"
      return tree[0]?.path === `/${section.value}` ? tree[0].children ?? [] : tree;
    },
  );

  return { section, items };
}