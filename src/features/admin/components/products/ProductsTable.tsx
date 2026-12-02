import { Product } from "@/data/products";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Edit, Trash2 } from "lucide-react";
import { useCurrency } from "@/contexts/CurrencyContext";
import AdminDataGrid, { GridColumn } from "../AdminDataGrid";

interface Props {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
  loading?: boolean;
}

const ProductsTable = ({ products, onEdit, onDelete, loading }: Props) => {
  const { format } = useCurrency();

  const columns: GridColumn<Product>[] = [
    {
      key: "name",
      header: "المنتج",
      sortable: true,
      width: "min-w-[180px]",
      cell: (product) => (
        <div className="flex items-center gap-2">
          <img
            src={product.image}
            alt=""
            className="h-8 w-8 rounded-md object-cover bg-muted border border-border/40 flex-shrink-0"
          />
          <div className="min-w-0">
            <p className="text-[11px] font-semibold text-foreground truncate max-w-[160px]">
              {product.name}
            </p>
            <p className="text-[10px] text-muted-foreground">{product.brand}</p>
          </div>
        </div>
      ),
    },
    {
      key: "sku",
      header: "SKU",
      width: "min-w-[100px]",
      cell: (product) => (
        <span className="font-mono text-[10px] text-muted-foreground bg-muted/50 px-1.5 py-0.5 rounded">
          {product.sku}
        </span>
      ),
    },
    {
      key: "price",
      header: "السعر",
      sortable: true,
      align: "left",
      width: "min-w-[90px]",
      cell: (product) => (
        <div>
          <p className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
            {format(product.price)}
          </p>
          {product.oldPrice && (
            <p className="text-[9px] text-muted-foreground line-through tabular-nums">
              {format(product.oldPrice)}
            </p>
          )}
        </div>
      ),
    },
    {
      key: "category",
      header: "الفئة",
      sortable: true,
      width: "min-w-[100px]",
      cell: (product) => (
        <Badge variant="outline" className="text-[9px] h-5 font-normal border-primary/30 text-primary/80">
          {product.category}
        </Badge>
      ),
    },
    {
      key: "inStock",
      header: "المخزون",
      align: "center",
      width: "min-w-[80px]",
      cell: (product) => (
        <Badge
          variant={product.inStock ? "default" : "destructive"}
          className={`text-[9px] h-5 ${
            product.inStock
              ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-300/30 hover:bg-emerald-500/20"
              : "bg-red-500/15 text-red-600 dark:text-red-400 border border-red-300/30 hover:bg-red-500/20"
          }`}
        >
          {product.inStock ? "✓ متوفر" : "✗ نفد"}
        </Badge>
      ),
    },
    {
      key: "_actions",
      header: "إجراء",
      align: "center",
      width: "w-20",
      cell: (product) => (
        <div className="flex gap-0.5 justify-center">
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6 text-muted-foreground hover:text-primary hover:bg-primary/10"
            title="تعديل"
            onClick={(e) => { e.stopPropagation(); onEdit(product); }}
          >
            <Edit className="h-3 w-3" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
            title="حذف"
            onClick={(e) => { e.stopPropagation(); onDelete(product); }}
          >
            <Trash2 className="h-3 w-3" />
          </Button>
        </div>
      ),
    },
  ];

  const mobileCard = (product: Product) => (
    <div className="flex items-start gap-3">
      <img
        src={product.image}
        alt=""
        className="h-12 w-12 rounded-lg object-cover bg-muted border border-border/40 flex-shrink-0"
      />
      <div className="flex-1 min-w-0">
        <p className="text-xs font-bold text-foreground leading-snug">{product.name}</p>
        <p className="text-[10px] text-muted-foreground mt-0.5">{product.brand} • <span className="font-mono">{product.sku}</span></p>
        <div className="flex items-center gap-2 mt-1.5 flex-wrap">
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">{format(product.price)}</span>
          {product.oldPrice && (
            <span className="text-[10px] text-muted-foreground line-through tabular-nums">{format(product.oldPrice)}</span>
          )}
          <Badge variant="outline" className="text-[9px] h-5 font-normal border-primary/30 text-primary/80">{product.category}</Badge>
          <Badge
            variant={product.inStock ? "default" : "destructive"}
            className={`text-[9px] h-5 ${
              product.inStock
                ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-300/30 hover:bg-emerald-500/20"
                : "bg-red-500/15 text-red-600 dark:text-red-400 border border-red-300/30 hover:bg-red-500/20"
            }`}
          >
            {product.inStock ? "✓ متوفر" : "✗ نفد"}
          </Badge>
        </div>
      </div>
      <div className="flex flex-col gap-1 shrink-0">
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-muted-foreground hover:text-primary hover:bg-primary/10"
          title="تعديل"
          onClick={(e) => { e.stopPropagation(); onEdit(product); }}
        >
          <Edit className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
          title="حذف"
          onClick={(e) => { e.stopPropagation(); onDelete(product); }}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );

  return (
    <AdminDataGrid<Product>
      columns={columns}
      data={products}
      rowKey={(p) => p.id}
      mobileCard={mobileCard}
      emptyMessage="لا توجد منتجات مطابقة"
      emptyDescription="جرب تغيير كلمات البحث أو الفلتر"
      loading={loading}
    />
  );
};

export default ProductsTable;
