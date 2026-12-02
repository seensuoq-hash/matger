import React from "react";
import ClientDataGrid from "@/components/ui/ClientDataGrid";
import { CartItem } from "@/contexts/CartContext";
import { useCartGridColumns } from "./cart-item-list/useCartGridColumns";
import { CartItemCard } from "./cart-item-list/CartItemCard";

interface CartItemListProps {
  items: CartItem[];
  viewMode: "cards" | "grid";
  updateQty: (productId: string, qty: number) => void;
  removeItem: (productId: string) => void;
}

export const CartItemList: React.FC<CartItemListProps> = ({
  items,
  viewMode,
  updateQty,
  removeItem,
}) => {
  const gridColumns = useCartGridColumns(updateQty, removeItem);

  if (viewMode === "grid") {
    return (
      <div className="px-4 md:px-0">
        <ClientDataGrid
          title="كشف قطع السلة والمواصفات"
          subtitle="جدول إكسل تفاعلي يتيح تعديل الكميات وتصدير الفاتورة المبدئية"
          columns={gridColumns}
          data={items}
          rowKey={(item) => item.product.id}
          searchable={true}
          searchPlaceholder="بحث في قطع السلة أو أرقام OEM..."
          searchFilter={(item, term) =>
            item.product.name.toLowerCase().includes(term) ||
            String(item.product.oem || "").toLowerCase().includes(term) ||
            String(item.product.sku || "").toLowerCase().includes(term) ||
            String(item.product.brand || "").toLowerCase().includes(term)
          }
          enableExport={true}
          exportFileName={`سلة_المشتريات_${new Date().toISOString().slice(0, 10)}`}
          compact={true}
        />
      </div>
    );
  }

  return (
    <div className="px-4 md:px-0 space-y-3">
      {items.map((item, i) => (
        <CartItemCard
          key={item.product.id}
          item={item}
          index={i}
          updateQty={updateQty}
          removeItem={removeItem}
        />
      ))}
    </div>
  );
};

export default CartItemList;
