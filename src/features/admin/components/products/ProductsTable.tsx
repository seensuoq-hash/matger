import { Product } from "@/data/products";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Edit, Trash2 } from "lucide-react";
import { useCurrency } from "@/contexts/CurrencyContext";
import AdminEmptyState from "../AdminEmptyState";

interface Props {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
}

const ProductsTable = ({ products, onEdit, onDelete }: Props) => {
  const { format } = useCurrency();

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="text-right text-[11px]">المنتج</TableHead>
            <TableHead className="text-right hidden sm:table-cell text-[11px]">SKU</TableHead>
            <TableHead className="text-right text-[11px]">السعر</TableHead>
            <TableHead className="text-right hidden md:table-cell text-[11px]">الفئة</TableHead>
            <TableHead className="text-right text-[11px]">الحالة</TableHead>
            <TableHead className="text-right w-16 text-[11px]">إجراء</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products.length === 0 ? (
            <TableRow><TableCell colSpan={6} className="p-0"><AdminEmptyState title="لا توجد منتجات مطابقة" description="جرب تغيير كلمات البحث أو الفلتر" /></TableCell></TableRow>
          ) : products.map((product) => (
            <TableRow key={product.id} className="hover:bg-muted/40">
              <TableCell className="py-1.5">
                <div className="flex items-center gap-2">
                  <img src={product.image} alt="" className="h-7 w-7 rounded object-cover bg-muted" />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-foreground truncate max-w-[140px]">{product.name}</p>
                    <p className="text-[10px] text-muted-foreground">{product.brand}</p>
                  </div>
                </div>
              </TableCell>
              <TableCell className="hidden sm:table-cell text-[10px] text-muted-foreground font-mono py-1.5">{product.sku}</TableCell>
              <TableCell className="py-1.5">
                <p className="text-xs font-semibold text-foreground">{format(product.price)}</p>
                {product.oldPrice && <p className="text-[9px] text-muted-foreground line-through">{format(product.oldPrice)}</p>}
              </TableCell>
              <TableCell className="hidden md:table-cell py-1.5"><Badge variant="outline" className="text-[9px] h-5">{product.category}</Badge></TableCell>
              <TableCell className="py-1.5">
                <Badge variant={product.inStock ? "default" : "destructive"} className="text-[9px] h-5">
                  {product.inStock ? "متوفر" : "نفد"}
                </Badge>
              </TableCell>
              <TableCell className="py-1.5">
                <div className="flex gap-0.5">
                  <Button variant="ghost" size="icon" className="h-6 w-6" title="تعديل" onClick={() => onEdit(product)}><Edit className="h-3 w-3" /></Button>
                  <Button variant="ghost" size="icon" className="h-6 w-6 text-destructive hover:bg-destructive/10" title="حذف" onClick={() => onDelete(product)}><Trash2 className="h-3 w-3" /></Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default ProductsTable;
