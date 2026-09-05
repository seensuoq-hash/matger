import { Card, CardContent } from "@/components/ui/card";
import { Package, Eye, AlertTriangle } from "lucide-react";

interface ProductStatsCardsProps {
  totalCount: number;
  inStockCount: number;
  lowStockCount: number;
}

export const ProductStatsCards = ({
  totalCount,
  inStockCount,
  lowStockCount,
}: ProductStatsCardsProps) => {
  return (
    <div className="grid grid-cols-3 gap-2">
      <Card>
        <CardContent className="p-2 text-center">
          <Package className="h-4 w-4 text-primary mx-auto mb-0.5" />
          <p className="text-base font-bold text-foreground">{totalCount}</p>
          <p className="text-[9px] text-muted-foreground">إجمالي المنتجات</p>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-2 text-center">
          <Eye className="h-4 w-4 text-primary mx-auto mb-0.5" />
          <p className="text-base font-bold text-foreground">{inStockCount}</p>
          <p className="text-[9px] text-muted-foreground">متوفر</p>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-2 text-center">
          <AlertTriangle className="h-4 w-4 text-destructive mx-auto mb-0.5" />
          <p className="text-base font-bold text-foreground">{lowStockCount}</p>
          <p className="text-[9px] text-muted-foreground">نفد المخزون</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProductStatsCards;
