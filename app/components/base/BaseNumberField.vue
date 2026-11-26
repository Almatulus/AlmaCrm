<script setup lang="ts">
defineProps<{
  label?: string;
  placeholder?: string;
  path?: string;
  min?: number;
  max?: number;
  suffix?: string;
}>();
const model = defineModel<number | null>();
</script>

<template>
  <n-form-item :label="label" :path="path">
    <n-input-number
      v-model:value="model"
      :min="min"
      :max="max"
      :placeholder="placeholder"
      class="w-full"
      clearable
    >
      <template v-if="suffix" #suffix>{{ suffix }}</template>
    </n-input-number>
  </n-form-item>
</template>
