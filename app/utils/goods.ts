export type GoodsStatus = "in_stock" | "low_stock" | "out_of_stock";

export const GOODS_STATUS: Record<
  GoodsStatus,
  { label: string; tagType: "success" | "warning" | "error" }
> = {
  in_stock: { label: "В наличии", tagType: "success" },
  low_stock: { label: "Заканчивается", tagType: "warning" },
  out_of_stock: { label: "Нет в наличии", tagType: "error" },
};

export const goodsStatusOptions = (
  Object.keys(GOODS_STATUS) as GoodsStatus[]
).map((value) => ({ value, label: GOODS_STATUS[value].label }));
