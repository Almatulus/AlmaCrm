<script setup lang="ts">
import { ArrowBackOutline } from "@vicons/ionicons5";

defineProps<{
  to: string;
}>();
</script>

<template>
  <NuxtLink
    :to="to"
    class="inline-flex items-center gap-2 self-start text-sm text-gray-500 transition-colors hover:text-purple-600"
  >
    <BaseIcon :size="18" name="back" />
    <slot></slot>
  </NuxtLink>
</template>
