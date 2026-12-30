export const useGoodsStore = defineStore("goods", () => {
  const { apiBase } = useRuntimeConfig().public;

  const products = ref<Product[]>([]);
  const current = ref<Product | null>();

  const loading = ref(false);
  const search = ref("");
  const status = ref<GoodsStatus | null>(null);
  const error = ref<string | null>(null);
  const errorStatus = ref<number | null>(null);

  async function fetchProducts() {
    loading.value = true;
    error.value = null;
    errorStatus.value = null;
    current.value = null;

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

  async function getProductById(id: number) {
    current.value = null;
    error.value = null;
    loading.value = true;

    try {
      current.value = await $fetch<Product>(`/products/${id}`, {
        baseURL: apiBase,
      });
    } catch (e) {
      console.error(e);
      error.value =
        errorStatus.value === 404
          ? "Товар не найден"
          : "Не удалось загрузить товар";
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
    current,
    loading,
    search,
    status,
    filteredProducts,
    stats,
    error,
    errorStatus,
    removeProduct,
    fetchProducts,
    getProductById,
  };
});
