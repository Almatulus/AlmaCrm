import type { DataTableColumns } from "naive-ui";
import { NTag, NDropdown, NButton } from "naive-ui";
import { CubeOutline, EllipsisHorizontal } from "@vicons/ionicons5";
import { NuxtLink } from "#components";

interface Handlers {
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
}

export function useGoodsColumns({
  onEdit,
  onDelete,
}: Handlers): DataTableColumns<Product> {
  return [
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
            h(
              NuxtLink,
              {
                to: `/products/${row.id}`,
                class: "font-medium text-gray-800 hover:text-purple-600",
              },
              () => row.name,
            ),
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
              if (key === "edit") onEdit(row);
              if (key === "delete") onDelete(row);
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
}
