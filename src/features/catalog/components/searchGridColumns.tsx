import React from "react";
import { Star, ShoppingCart } from "lucide-react";
import { ClientGridColumn } from "@/components/ui/ClientDataGrid";
import { Link } from "react-router-dom";

interface SearchGridColumnsOptions {
  onNavigate: (path: string) => void;
  onAddToCart?: (item: any, e?: React.MouseEvent) => void;
}

export const getSearchGridColumns = ({
  onNavigate,
  onAddToCart,
}: SearchGridColumnsOptions): ClientGridColumn<any>[] => [
  {
    key: "index",
    header: "#",
    width: "w-12",
    align: "center",
    cell: (_, i) => <span className="font-mono text-xs text-muted-foreground">{i + 1}</span>,
  },
  {
    key: "product",
    header: "القطعة",
    sortable: true,
    exportValue: (item) => item.name,
    cell: (item) => (
      <div className="flex items-center gap-3 py-1">
        <img loading="lazy" decoding="async"
          src={item.image}
          alt={item.name}
          className="w-10 h-10 object-contain rounded-lg border border-border/60 bg-secondary shrink-0"
        />
        <div className="min-w-0">
          <Link
            to={`/product/${item.id}`}
            className="font-bold text-xs text-foreground hover:text-primary cursor-pointer transition-colors block truncate max-w-[200px]"
            title={item.name}
          >
            {item.name}
          </Link>
          <span className="text-[10px] text-muted-foreground block truncate">
            {item.category || "قطع غيار"}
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
    cell: (item) => <span className="text-xs text-foreground">{item.brand || "-"}</span>,
  },
  {
    key: "oem",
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
      <div>
        <span className="font-mono font-bold text-xs text-primary block">
          SAR {Number(item.price).toFixed(2)}
        </span>
        {item.oldPrice && (
          <span className="text-[10px] text-muted-foreground line-through block">
            SAR {item.oldPrice}
          </span>
        )}
      </div>
    ),
  },
  {
    key: "inStock",
    header: "التوفر",
    width: "w-28",
    align: "center",
    sortable: true,
    exportValue: (item) => (item.inStock ? "متوفر" : "غير متوفر"),
    cell: (item) => (
      <span
        className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
          item.inStock
            ? "bg-success/10 text-success border-success/20"
            : "bg-destructive/10 text-destructive border-destructive/20"
        }`}
      >
        {item.inStock ? "متوفر" : "غير متوفر"}
      </span>
    ),
  },
  {
    key: "rating",
    header: "التقييم",
    width: "w-24",
    align: "center",
    sortable: true,
    exportValue: (item) => item.rating || "-",
    cell: (item) => (
      <div className="inline-flex items-center gap-1 text-xs font-bold text-warning">
        <Star className="w-3 h-3 fill-warning text-warning" />
        <span>{item.rating}</span>
        <span className="text-[10px] text-muted-foreground font-normal">({item.reviews})</span>
      </div>
    ),
  },
  {
    key: "actions",
    header: "إجراءات",
    width: "w-32",
    align: "center",
    cell: (item) => (
      <div className="flex items-center justify-center gap-1.5">
        {onAddToCart && (
          <button
            onClick={(e) => onAddToCart(item, e)}
            disabled={!item.inStock}
            className={`text-[11px] font-semibold px-2.5 py-1 rounded-md flex items-center gap-1 active:scale-95 transition-all ${
              item.inStock
                ? "bg-primary text-primary-foreground hover:bg-primary/90"
                : "bg-muted text-muted-foreground cursor-not-allowed opacity-60"
            }`}
            title="إضافة إلى السلة"
          >
            <ShoppingCart className="w-3 h-3" />
            <span>أضف</span>
          </button>
        )}
      </div>
    ),
  },
];
