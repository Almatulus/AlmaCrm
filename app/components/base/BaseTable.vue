<script setup lang="ts" generic="T extends { id: string | number }">
import type { DataTableColumns } from "naive-ui";

defineOptions({ inheritAttrs: false });

defineProps<{
  columns: DataTableColumns<T>;
  data: T[];
  title?: string;
  subtitle?: string;
  emptyText?: string;
}>();
</script>

<template>
  <n-card :bordered="false" class="rounded-xl shadow-sm">
    <div
      v-if="title || subtitle || $slots.actions"
      class="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
    >
      <div>
        <h2 v-if="title" class="text-base font-semibold text-gray-800">
          {{ title }}
        </h2>
        <p v-if="subtitle" class="mt-1 text-sm text-gray-500">
          {{ subtitle }}
        </p>
      </div>

      <div v-if="$slots.actions" class="flex flex-col gap-3 sm:flex-row">
        <slot name="actions" />
      </div>
    </div>

    <n-data-table
      v-bind="$attrs"
      :columns="columns"
      :data="data"
      :row-key="(row: T) => row.id"
      :bordered="false"
      :single-line="false"
    >
      <template #empty>
        <span class="text-sm text-gray-500">
          {{ emptyText ?? "Нет данных" }}
        </span>
      </template>
    </n-data-table>
  </n-card>
</template>
