<script setup lang="ts">
import type { DataTableColumns } from "naive-ui";
import { h } from "vue";
import { NButton, NTag, NSpace, NDropdown } from "naive-ui";
import {
  AddOutline,
  SearchOutline,
  EllipsisHorizontal,
  CubeOutline,
} from "@vicons/ionicons5";

interface Product {
  id: number;
  name: string;
  sku: string;
  category: string;
  price: number;
  stock: number;
  status: GoodsStatus;
}

const products: Product[] = [
  {
    id: 1,
    name: "Беспроводные наушники",
    sku: "PRD-001",
    category: "Электроника",
    price: 24990,
    stock: 24,
    status: "in_stock",
  },
  {
    id: 2,
    name: "Механическая клавиатура",
    sku: "PRD-002",
    category: "Аксессуары",
    price: 18990,
    stock: 5,
    status: "low_stock",
  },
  {
    id: 3,
    name: "USB-C кабель",
    sku: "PRD-003",
    category: "Аксессуары",
    price: 2990,
    stock: 0,
    status: "out_of_stock",
  },
  {
    id: 4,
    name: "Компьютерная мышь",
    sku: "PRD-004",
    category: "Периферия",
    price: 8990,
    stock: 18,
    status: "in_stock",
  },
  {
    id: 5,
    name: "Внешний SSD 1 ТБ",
    sku: "PRD-005",
    category: "Накопители",
    price: 42990,
    stock: 3,
    status: "low_stock",
  },
];

const search = ref("");
const selectedStatus = ref<GoodsStatus | null>(null);

const filteredProducts = computed(() =>
  products.filter((product) => {
    const query = search.value.toLowerCase().trim();

    const matchesSearch =
      product.name.toLowerCase().includes(query) ||
      product.sku.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query);

    const matchesStatus =
      !selectedStatus.value || product.status === selectedStatus.value;

    return matchesSearch && matchesStatus;
  }),
);

const formatPrice = (price: number) =>
  new Intl.NumberFormat("ru-RU").format(price) + " ₸";

const columns: DataTableColumns<Product> = [
  {
    title: "Товар",
    key: "name",
    minWidth: 220,
    render(row) {
      return h("div", { class: "flex items-center gap-3" }, [
        h(
          "div",
          {
            class:
              "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-purple-50 text-purple-600",
          },
          [h(CubeOutline, { class: "h-5 w-5" })],
        ),
        h("div", { class: "min-w-0" }, [
          h("div", { class: "font-medium text-gray-800" }, row.name),
          h("div", { class: "mt-1 text-xs text-gray-400" }, row.sku),
        ]),
      ]);
    },
  },
  {
    title: "Категория",
    key: "category",
    minWidth: 140,
  },
  {
    title: "Цена",
    key: "price",
    minWidth: 120,
    render(row) {
      return h(
        "span",
        { class: "font-medium text-gray-800" },
        formatPrice(row.price),
      );
    },
  },
  {
    title: "Остаток",
    key: "stock",
    minWidth: 100,
    render(row) {
      return h(
        "span",
        {
          class:
            row.stock <= 5 ? "font-medium text-orange-600" : "text-gray-600",
        },
        `${row.stock} шт.`,
      );
    },
  },
  {
    title: "Статус",
    key: "status",
    minWidth: 160,
    render(row) {
      return h(
        NTag,
        {
          type: GOODS_STATUS[row.status].tagType,
          bordered: false,
          round: true,
        },
        { default: () => GOODS_STATUS[row.status].label },
      );
    },
  },
  {
    title: "",
    key: "actions",
    width: 70,
    align: "center",
    render(row) {
      return h(
        NDropdown,
        {
          trigger: "click",
          options: [
            { label: "Редактировать", key: "edit" },
            { label: "Удалить", key: "delete" },
          ],
          onSelect: (key: string) => {
            if (key === "edit") {
              console.log("Редактировать товар", row.id);
            }

            if (key === "delete") {
              console.log("Удалить товар", row.id);
            }
          },
        },
        {
          default: () =>
            h(
              NButton,
              {
                quaternary: true,
                circle: true,
                size: "small",
              },
              { icon: () => h(EllipsisHorizontal, { size: 20 }) },
            ),
        },
      );
    },
  },
];

const totalProducts = computed(() => products.length);
const lowStock = computed(
  () => products.filter((p) => p.stock > 0 && p.stock <= 5).length,
);
const outOfStock = computed(() => products.filter((p) => p.stock === 0).length);

const showModal = ref(false);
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
      <GoodsCard title="Всего товаров" :quantity="5" />

      <GoodsCard title="Заканчиваются" :quantity="2" type="warning" />

      <GoodsCard title="Нет в наличии" :quantity="1" type="danger" />
    </div>

    <!-- Таблица товаров -->
    <BaseTable
      title="Все товары"
      :subtitle="`Найдено: ${filteredProducts.length}`"
      :columns="columns"
      :data="filteredProducts"
      empty-text="Товары не найдены"
      :pagination="{ pageSize: 10 }"
      :scroll-x="850"
    >
      <template #actions>
        <BaseField
          v-model="search"
          placeholder="Поиск товаров..."
          class="sm:w-64"
          :show-feedback="false"
        >
          <template #prefix>
            <SearchOutline class="h-4 w-4 text-gray-400" />
          </template>
        </BaseField>

        <BaseSelectField
          v-model="selectedStatus"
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
