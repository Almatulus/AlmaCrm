export const useGoodsStore = defineStore("goods", () => {
  // const products = ref<Product[]>([
  //   {
  //     id: 1,
  //     name: "Беспроводные наушники",
  //     sku: "PRD-001",
  //     category: "Электроника",
  //     price: 24990,
  //     stock: 24,
  //     status: "in_stock",
  //   },
  //   {
  //     id: 2,
  //     name: "Механическая клавиатура",
  //     sku: "PRD-002",
  //     category: "Аксессуары",
  //     price: 18990,
  //     stock: 5,
  //     status: "low_stock",
  //   },
  //   {
  //     id: 3,
  //     name: "USB-C кабель",
  //     sku: "PRD-003",
  //     category: "Аксессуары",
  //     price: 2990,
  //     stock: 0,
  //     status: "out_of_stock",
  //   },
  //   {
  //     id: 4,
  //     name: "Компьютерная мышь",
  //     sku: "PRD-004",
  //     category: "Периферия",
  //     price: 8990,
  //     stock: 18,
  //     status: "in_stock",
  //   },
  //   {
  //     id: 5,
  //     name: "Внешний SSD 1 ТБ",
  //     sku: "PRD-005",
  //     category: "Накопители",
  //     price: 42990,
  //     stock: 3,
  //     status: "low_stock",
  //   },
  // ]);

  const { apiBase } = useRuntimeConfig().public;

  const products = ref<Product[]>([]);

  const loading = ref(false);
  const search = ref("");
  const status = ref<GoodsStatus | null>(null);
  const error = ref<string | null>(null);

  async function fetchProducts() {
    loading.value = true;
    error.value = null;

    try {
      products.value = await $fetch<Product[]>("/products", {
        baseURL: apiBase,
      });
    } catch (e) {
      console.error(e);
      error.value = "Не удалось загрузить товары";
    } finally {
      loading.value = false;
    }
  }

  function removeProduct(id: number) {
    products.value = products.value.filter((p) => p.id !== id);
  }

  const filteredProducts = computed(() => {
    const query = search.value.toLowerCase().trim();

    return products.value.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(query) ||
        product.sku.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);

      const matchesStatus = !status.value || product.status === status.value;

      return matchesSearch && matchesStatus;
    });
  });

  const stats = computed(() => ({
    total: products.value.length,
    lowStock: products.value.filter((p) => p.status === "low_stock").length,
    outOfStock: products.value.filter((p) => p.status === "out_of_stock")
      .length,
  }));

  return {
    products,
    loading,
    search,
    status,
    filteredProducts,
    stats,
    removeProduct,
    fetchProducts,
  };
});
