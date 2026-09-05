import React, { useMemo } from "react";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ClientDataGrid, { ClientGridColumn } from "@/components/ui/ClientDataGrid";
import { CartItem } from "@/contexts/CartContext";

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
  const navigate = useNavigate();

  const gridColumns: ClientGridColumn<CartItem>[] = useMemo(
    () => [
      {
        key: "index",
        header: "#",
        width: "w-12",
        align: "center",
        cell: (_, i) => <span className="font-mono text-xs text-muted-foreground">{i + 1}</span>,
      },
      {
        key: "product",
        header: "القطعة المطلوبة",
        sortable: true,
        exportValue: (item) => item.product.name,
        cell: (item) => (
          <div className="flex items-center gap-3 py-1">
            <img
              src={item.product.image || "/placeholder.svg"}
              alt={item.product.name}
              className="w-10 h-10 object-contain rounded-lg border border-border/60 bg-secondary shrink-0"
            />
            <div className="min-w-0">
              <span
                onClick={() => navigate(`/product/${item.product.id}`)}
                className="font-bold text-xs text-foreground hover:text-primary cursor-pointer transition-colors block truncate max-w-[220px]"
                title={item.product.name}
              >
                {item.product.name}
              </span>
              <span className="text-[10px] text-muted-foreground block truncate">
                {item.product.brand || "قطع أصلية"}
              </span>
            </div>
          </div>
        ),
      },
      {
        key: "oem",
        header: "رقم OEM / SKU",
        width: "w-36",
        sortable: true,
        exportValue: (item) => item.product.oem || item.product.sku || "-",
        cell: (item) => (
          <span className="font-mono text-xs font-semibold text-muted-foreground">
            {item.product.oem || item.product.sku || "-"}
          </span>
        ),
      },
      {
        key: "price",
        header: "سعر الوحدة",
        width: "w-28",
        align: "right",
        sortable: true,
        exportValue: (item) => Number(item.product.price).toFixed(2),
        cell: (item) => (
          <span className="font-mono text-xs font-semibold text-foreground">
            SAR {Number(item.product.price).toFixed(2)}
          </span>
        ),
      },
      {
        key: "qty",
        header: "الكمية",
        width: "w-32",
        align: "center",
        sortable: true,
        exportValue: (item) => item.qty,
        cell: (item) => (
          <div className="inline-flex items-center border border-border rounded-lg overflow-hidden bg-muted/40 h-7">
            <button
              onClick={(e) => {
                e.stopPropagation();
                updateQty(item.product.id, item.qty - 1);
              }}
              className="w-6 h-full flex items-center justify-center hover:bg-muted active:bg-muted/80 text-muted-foreground hover:text-foreground transition-colors"
              title="تقليل الكمية"
            >
              <Minus className="w-3 h-3" />
            </button>
            <span className="w-7 text-center text-xs font-bold font-mono text-foreground">
              {item.qty}
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                updateQty(item.product.id, item.qty + 1);
              }}
              className="w-6 h-full flex items-center justify-center hover:bg-muted active:bg-muted/80 text-muted-foreground hover:text-foreground transition-colors"
              title="زيادة الكمية"
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>
        ),
      },
      {
        key: "total",
        header: "الإجمالي",
        width: "w-32",
        align: "right",
        sortable: true,
        exportValue: (item) => (item.product.price * item.qty).toFixed(2),
        cell: (item) => (
          <span className="font-mono font-bold text-xs text-primary">
            SAR {(item.product.price * item.qty).toFixed(2)}
          </span>
        ),
      },
      {
        key: "actions",
        header: "حذف",
        width: "w-16",
        align: "center",
        cell: (item) => (
          <button
            onClick={(e) => {
              e.stopPropagation();
              removeItem(item.product.id);
            }}
            className="p-1.5 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-md transition-colors"
            title="حذف من السلة"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        ),
      },
    ],
    [navigate, removeItem, updateQty]
  );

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
        <div
          key={item.product.id}
          className={`bg-card border border-border rounded-xl p-4 flex gap-4 shadow-sm animate-fade-in-up stagger-${Math.min(
            i + 1,
            5
          )}`}
        >
          <div className="w-24 h-24 bg-secondary rounded-lg flex items-center justify-center shrink-0">
            <img
              src={item.product.image}
              alt={item.product.name}
              className="w-16 h-16 object-contain"
            />
          </div>
          <div className="flex-1 min-w-0 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm md:text-base font-bold text-foreground truncate">
                  {item.product.name}
                </h3>
                <button
                  onClick={() => removeItem(item.product.id)}
                  className="text-muted-foreground hover:text-destructive transition-colors p-1"
                  title="حذف من السلة"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">
                OEM: {item.product.oem} | سعر الوحدة: SAR {item.product.price.toFixed(2)}
              </p>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-border/60 mt-2">
              <span className="text-base font-black text-foreground">
                SAR {(item.product.price * item.qty).toFixed(2)}
              </span>
              <div className="flex items-center border border-border rounded-lg overflow-hidden bg-muted/30">
                <button
                  onClick={() => updateQty(item.product.id, item.qty - 1)}
                  className="w-8 h-8 flex items-center justify-center hover:bg-muted active:bg-muted/80"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-8 text-center text-xs font-bold text-foreground">
                  {item.qty}
                </span>
                <button
                  onClick={() => updateQty(item.product.id, item.qty + 1)}
                  className="w-8 h-8 flex items-center justify-center hover:bg-muted active:bg-muted/80"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CartItemList;
