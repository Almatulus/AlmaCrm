export type GoodsStatus = "in_stock" | "low_stock" | "out_of_stock";

export interface Product {
  id: number;
  name: string;
  sku: string;
  category: string;
  price: number;
  stock: number;
  status: GoodsStatus;
  /** Ссылка на фото. Бэкенд её пока не отдаёт. */
  image?: string | null;
}
