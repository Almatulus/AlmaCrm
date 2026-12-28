<script setup lang="ts">
import { ArrowBackOutline } from "@vicons/ionicons5";
import { useGoodsStore } from "~/store/useGoodsStore";

definePageMeta({
  validate: (route) => /^[1-9]\d*$/.test(String(route.params.id)),
});

const store = useGoodsStore();
const route = useRoute();
const { current: product } = storeToRefs(store);
const id = Number(route.params.id);

await callOnce(`product-${id}`, () => store.getProductById(id), {
  mode: "navigation",
});

// if (store.error) {
//   throw createError({
//     statusCode: store.errorStatus ?? 500,
//     message: store.error,
//     fatal: true,
//   });
// }

const STATUS_VIEW: Record<GoodsStatus, { hint: string; stockClass: string }> = {
  in_stock: {
    hint: "Товара достаточно",
    stockClass: "text-gray-900",
  },
  low_stock: {
    hint: "Пора пополнить запас",
    stockClass: "text-yellow-600",
  },
  out_of_stock: {
    hint: "Товар закончился",
    stockClass: "text-red-600",
  },
};

const details = computed(() =>
  product.value
    ? [
        { label: "Наименование", value: product.value.name },
        { label: "Артикул", value: product.value.sku },
        { label: "Категория", value: product.value.category },
      ]
    : [],
);
</script>

<template>
  <div v-if="product" class="flex flex-col gap-6">
    <NuxtLink
      to="/products"
      class="inline-flex items-center gap-2 self-start text-sm text-gray-500 transition-colors hover:text-purple-600"
    >
      <n-icon :size="18" :component="ArrowBackOutline" />
      Все товары
    </NuxtLink>

    <!-- Основное -->
    <n-card :bordered="false" class="rounded-xl shadow-sm">
      <div class="flex flex-col gap-5 lg:flex-row lg:items-center">
        <div
          class="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-purple-50 text-purple-600"
        >
          <BaseIcon name="cube" :size="48" />
        </div>

        <div class="min-w-0 flex-1">
          <p class="text-sm text-gray-500">{{ product.category }}</p>
          <h1
            class="mt-1 break-words text-2xl font-bold tracking-tight text-gray-900"
          >
            {{ product.name }}
          </h1>
          <p class="mt-1 text-sm text-gray-400">{{ product.sku }}</p>
        </div>

        <n-tag
          :type="GOODS_STATUS[product.status].tagType"
          :bordered="false"
          round
          class="self-start"
        >
          {{ GOODS_STATUS[product.status].label }}
        </n-tag>
      </div>
    </n-card>

    <!-- Показатели -->
    <div class="grid grid-cols-1 gap-4 lg:grid-cols-3">
      <n-card :bordered="false" class="rounded-xl shadow-sm">
        <p class="text-sm text-gray-500">Цена</p>
        <p class="mt-2 text-2xl font-semibold text-gray-900">
          {{ formatPrice(product.price) }}
        </p>
        <p class="mt-1 text-xs text-gray-400">За одну штуку</p>
      </n-card>

      <n-card :bordered="false" class="rounded-xl shadow-sm">
        <p class="text-sm text-gray-500">Остаток</p>
        <p
          class="mt-2 text-2xl font-semibold"
          :class="STATUS_VIEW[product.status].stockClass"
        >
          {{ product.stock }} шт.
        </p>
        <p class="mt-1 text-xs text-gray-400">
          {{ STATUS_VIEW[product.status].hint }}
        </p>
      </n-card>

      <n-card :bordered="false" class="rounded-xl shadow-sm">
        <p class="text-sm text-gray-500">Стоимость остатка</p>
        <p class="mt-2 text-2xl font-semibold text-gray-900">
          {{ formatPrice(product.price * product.stock) }}
        </p>
        <p class="mt-1 text-xs text-gray-400">Цена × остаток</p>
      </n-card>
    </div>

    <!-- Информация -->
    <n-card :bordered="false" class="rounded-xl shadow-sm">
      <h2 class="text-base font-semibold text-gray-800">Информация о товаре</h2>

      <dl class="mt-3 divide-y divide-gray-100">
        <div
          v-for="item in details"
          :key="item.label"
          class="flex flex-col gap-1 py-3 lg:flex-row lg:gap-4"
        >
          <dt class="text-sm text-gray-500 lg:w-48 lg:shrink-0">
            {{ item.label }}
          </dt>
          <dd class="min-w-0 break-words text-sm font-medium text-gray-800">
            {{ item.value }}
          </dd>
        </div>
      </dl>
    </n-card>
  </div>
</template>
