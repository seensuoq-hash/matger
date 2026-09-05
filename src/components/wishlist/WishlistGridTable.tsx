import { useMemo } from "react";
import { Star, ShoppingCart, Trash2 } from "lucide-react";
import ClientDataGrid, { ClientGridColumn } from "@/components/ui/ClientDataGrid";

interface WishlistGridTableProps {
  items: any[];
  onNavigate: (path: string) => void;
  onRemove: (wishlistId: string) => void;
  onAddToCart: (item: any) => void;
}

export const WishlistGridTable = ({
  items,
  onNavigate,
  onRemove,
  onAddToCart,
}: WishlistGridTableProps) => {
  const gridColumns: ClientGridColumn<any>[] = useMemo(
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
        header: "القطعة المحفوظة",
        sortable: true,
        exportValue: (item) => item.name,
        cell: (item) => (
          <div className="flex items-center gap-3 py-1">
            <img
              src={item.image}
              alt={item.name}
              className="w-10 h-10 object-contain rounded-lg border border-border/60 bg-secondary shrink-0"
            />
            <div className="min-w-0">
              <span
                onClick={() => onNavigate(`/product/${item.id}`)}
                className="font-bold text-xs text-foreground hover:text-primary cursor-pointer transition-colors block truncate max-w-[200px]"
                title={item.name}
              >
                {item.name}
              </span>
              <span className="text-[10px] text-muted-foreground block truncate">
                {item.brand || "قطع غيار"}
              </span>
            </div>
          </div>
        ),
      },
      {
        key: "brand",
        header: "الماركة",
        width: "w-28",
        sortable: true,
        exportValue: (item) => item.brand || "-",
        cell: (item) => (
          <span className="text-xs font-medium text-muted-foreground">
            {item.brand || "-"}
          </span>
        ),
      },
      {
        key: "sku",
        header: "رقم OEM / SKU",
        width: "w-36",
        sortable: true,
        exportValue: (item) => item.oem || item.sku || "-",
        cell: (item) => (
          <span className="font-mono text-xs font-semibold text-muted-foreground">
            {item.oem || item.sku || "-"}
          </span>
        ),
      },
      {
        key: "price",
        header: "السعر",
        width: "w-28",
        align: "right",
        sortable: true,
        exportValue: (item) => Number(item.price).toFixed(2),
        cell: (item) => (
          <span className="font-mono font-bold text-xs text-primary">
            SAR {Number(item.price).toFixed(2)}
          </span>
        ),
      },
      {
        key: "in_stock",
        header: "التوفر",
        width: "w-28",
        align: "center",
        sortable: true,
        exportValue: (item) => (item.in_stock ? "متوفر" : "غير متوفر"),
        cell: (item) => (
          <span
            className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
              item.in_stock !== false
                ? "bg-success/10 text-success border-success/20"
                : "bg-destructive/10 text-destructive border-destructive/20"
            }`}
          >
            {item.in_stock !== false ? "متوفر" : "غير متوفر"}
          </span>
        ),
      },
      {
        key: "rating",
        header: "التقييم",
        width: "w-20",
        align: "center",
        sortable: true,
        exportValue: (item) => item.rating || "-",
        cell: (item) =>
          item.rating > 0 ? (
            <span className="inline-flex items-center gap-1 text-xs font-bold text-warning">
              <Star className="w-3 h-3 fill-warning text-warning" />
              {item.rating}
            </span>
          ) : (
            <span className="text-xs text-muted-foreground">-</span>
          ),
      },
      {
        key: "actions",
        header: "الإجراءات",
        width: "w-36",
        align: "center",
        cell: (item) => (
          <div className="flex items-center justify-center gap-1.5">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart(item);
              }}
              className="bg-primary text-primary-foreground text-[11px] font-semibold px-2.5 py-1 rounded-md hover:bg-primary/90 flex items-center gap-1 active:scale-95 transition-all"
              title="إضافة إلى السلة"
            >
              <ShoppingCart className="w-3 h-3" />
              <span>أضف</span>
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onRemove(item.wishlistId);
              }}
              className="p-1 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-md transition-colors"
              title="حذف من المفضلة"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        ),
      },
    ],
    [onNavigate, onAddToCart, onRemove]
  );

  return (
    <div className="px-4 md:px-0 pb-10" dir="rtl">
      <ClientDataGrid
        title="جدول القطع المفضلة والمواصفات"
        subtitle="جدول إكسل تفاعلي مع إمكانية الترتيب والبحث والتصدير المباشر"
        columns={gridColumns}
        data={items}
        rowKey={(item) => item.wishlistId}
        searchable={true}
        searchPlaceholder="بحث في المنتجات المفضلة أو الماركة..."
        searchFilter={(item, term) =>
          item.name.toLowerCase().includes(term) ||
          String(item.brand || "").toLowerCase().includes(term) ||
          String(item.oem || "").toLowerCase().includes(term) ||
          String(item.sku || "").toLowerCase().includes(term)
        }
        enableExport={true}
        exportFileName={`المفضلة_${new Date().toISOString().slice(0, 10)}`}
        compact={true}
      />
    </div>
  );
};

export default WishlistGridTable;
