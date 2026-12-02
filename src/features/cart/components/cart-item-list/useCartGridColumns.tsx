import { useMemo } from "react";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { ClientGridColumn } from "@/components/ui/ClientDataGrid";
import { CartItem } from "@/contexts/CartContext";

export const useCartGridColumns = (
  updateQty: (productId: string, qty: number) => void,
  removeItem: (productId: string) => void
): ClientGridColumn<CartItem>[] =>
  useMemo(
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
              <Link
                to={`/product/${item.product.id}`}
                className="font-bold text-xs text-foreground hover:text-primary cursor-pointer transition-colors block truncate max-w-[220px]"
                title={item.product.name}
              >
                {item.product.name}
              </Link>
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
    [removeItem, updateQty]
  );
