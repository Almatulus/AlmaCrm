<script setup lang="ts" generic="T extends string | number">
import type { SelectOption } from "naive-ui";

defineProps<{
  label?: string;
  placeholder?: string;
  path?: string;
  options: (SelectOption & { value: T })[];
  clearable?: boolean;
  filterable?: boolean;
}>();

const model = defineModel<T | null>();
</script>

<template>
  <n-form-item :label="label" :path="path">
    <n-select
      v-model:value="model"
      :options="options"
      :placeholder="placeholder"
      :clearable="clearable"
      :filterable="filterable"
    />
  </n-form-item>
</template>
