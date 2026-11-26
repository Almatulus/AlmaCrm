<script setup lang="ts">
const showModal = defineModel<boolean>();

type GoodsStatus = "active" | "draft" | "archived";

const statusOptions: { label: string; value: GoodsStatus }[] = [
  { label: "В наличии", value: "active" },
  { label: "Заканчивается", value: "draft" },
  { label: "Нет в наличии", value: "archived" },
];
const status = ref<GoodsStatus | null>(null);
</script>

<template>
  <n-modal v-model:show="showModal">
    <n-card
      title="Довабить товар"
      class="w-[500px]"
      :bordered="false"
      size="huge"
      role="dialog"
      aria-modal="true"
    >
      <n-form>
        <BaseField label="Наименование" placeholder="Legacy black" />

        <n-form-item label="Стоимость"
          ><n-input-number label="Цена">
            <template #suffix> ₸ </template>
          </n-input-number>
        </n-form-item>

        <BaseField label="Остаток" />

        <BaseSelectField
          v-model="status"
          label="Статус"
          placeholder="Выберите статус"
          :options="statusOptions"
        />
      </n-form>

      <template #footer>
        <div class="flex justify-end">
          <BaseButton @click="showModal = false">Отменить</BaseButton>
          <BaseButton class="ml-2" type="primary" @click="showModal = false"
            >Сохранить</BaseButton
          >
        </div>
      </template>
    </n-card>
  </n-modal>
</template>
