<script setup lang="ts">
import type { MenuOption } from "naive-ui";

defineProps<{
  menuOptions: MenuOption[];
}>();

const route = useRoute();

const activeKey = computed(() => route.path.split("/")[1] || "home");
</script>

<template>
  <n-menu :options="menuOptions" :value="activeKey"></n-menu>
</template>
