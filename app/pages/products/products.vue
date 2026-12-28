<script setup lang="ts">
import { SearchOutline } from "@vicons/ionicons5";
import { useGoodsStore } from "~/store/useGoodsStore";

const store = useGoodsStore();

const showModal = ref(false);
const editingProduct = ref<Product | null>(null);

function openEditDialog(product: Product) {
  editingProduct.value = product;
  showModal.value = true;
}

const columns = useGoodsColumns({
  onEdit: (product) => openEditDialog(product),
  onDelete: (product) => store.removeProduct(product.id),
});

await callOnce("goods", () => store.fetchProducts(), { mode: "navigation" });
</script>

<template>
  <GoodsDialog v-model="showModal" />
  <div class="flex min-h-full flex-col gap-6">
    <AppPageHeader title="Список товаров" subtitle="Управление списком товаров">
      <BaseButton type="primary" icon="add" @click="showModal = true">
        Добавить товар
      </BaseButton>
    </AppPageHeader>

    <!-- Статистика -->
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      <GoodsCard title="Всего товаров" :quantity="store.stats.total" />

      <GoodsCard
        title="Заканчиваются"
        :quantity="store.stats.lowStock"
        type="warning"
      />

      <GoodsCard
        title="Нет в наличии"
        :quantity="store.stats.outOfStock"
        type="danger"
      />
    </div>

    <!-- Таблица товаров -->
    <BaseTable
      title="Все товары"
      :subtitle="`Найдено: ${store.filteredProducts.length}`"
      :columns="columns"
      :data="store.filteredProducts"
      empty-text="Товары не найдены"
      :pagination="{ pageSize: 10 }"
      :scroll-x="850"
    >
      <template #actions>
        <BaseField
          v-model="store.search"
          placeholder="Поиск товаров..."
          class="sm:w-64"
          :show-feedback="false"
        >
          <template #prefix>
            <BaseIcon name="search" />
          </template>
        </BaseField>

        <BaseSelectField
          v-model="store.status"
          placeholder="Все статусы"
          class="sm:w-48"
          clearable
          :options="goodsStatusOptions"
          :show-feedback="false"
        />
      </template>
    </BaseTable>
  </div>
</template>
