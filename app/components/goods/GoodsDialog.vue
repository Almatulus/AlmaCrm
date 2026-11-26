<script setup lang="ts">
const showModal = defineModel<boolean>();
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

        <n-form-item label="Статус"><n-select /> </n-form-item>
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
