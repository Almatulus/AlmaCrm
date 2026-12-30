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

const imageRef = useTemplateRef<HTMLImageElement>("image");
const imageFailed = ref(false);

// При SSR фото может не загрузиться раньше, чем Vue подпишется на @error
onMounted(() => {
  const image = imageRef.value;
  if (image?.complete && image.naturalWidth === 0) imageFailed.value = true;
});

const details = computed(() =>
  product.value
    ? [
        { label: "Артикул", value: product.value.sku },
        { label: "Категория", value: product.value.category },
        {
          label: "Стоимость остатка",
          value: formatPrice(product.value.price * product.value.stock),
        },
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

    <n-card :bordered="false" class="rounded-xl shadow-sm">
      <div
        class="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-10"
      >
        <!-- Фото -->
        <div
          class="flex h-64 items-center justify-center overflow-hidden rounded-2xl bg-purple-50 text-purple-600 lg:h-96"
        >
          <img
            v-if="product.image && !imageFailed"
            ref="image"
            :src="product.image"
            :alt="product.name"
            class="h-full w-full object-contain"
            @error="imageFailed = true"
          />
          <BaseIcon v-else name="cube" :size="120" />
        </div>

        <!-- Информация -->
        <div class="flex min-w-0 flex-col">
          <n-tag
            :type="GOODS_STATUS[product.status].tagType"
            :bordered="false"
            round
            class="self-start"
          >
            {{ GOODS_STATUS[product.status].label }}
          </n-tag>

          <h1
            class="mt-3 break-words text-2xl font-bold tracking-tight text-gray-900"
          >
            {{ product.name }}
          </h1>

          <p class="mt-4 text-3xl font-bold text-gray-900">
            {{ formatPrice(product.price) }}
          </p>

          <dl
            class="mt-6 divide-y divide-gray-100 border-t border-gray-100 text-sm"
          >
            <div class="flex items-start justify-between gap-4 py-3">
              <dt class="text-gray-500">Остаток</dt>
              <dd class="text-right">
                <p
                  class="font-medium"
                  :class="STATUS_VIEW[product.status].stockClass"
                >
                  {{ product.stock }} шт.
                </p>
                <p class="mt-1 text-xs text-gray-400">
                  {{ STATUS_VIEW[product.status].hint }}
                </p>
              </dd>
            </div>

            <div
              v-for="item in details"
              :key="item.label"
              class="flex items-start justify-between gap-4 py-3"
            >
              <dt class="text-gray-500">{{ item.label }}</dt>
              <dd
                class="min-w-0 break-words text-right font-medium text-gray-800"
              >
                {{ item.value }}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </n-card>
  </div>
</template>
