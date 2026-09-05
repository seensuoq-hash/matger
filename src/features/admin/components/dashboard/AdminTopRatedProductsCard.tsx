import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ProductRating {
  id: string;
  name: string;
  rating?: number;
  price?: number;
}

interface AdminTopRatedProductsCardProps {
  products: ProductRating[];
}

export const AdminTopRatedProductsCard: React.FC<AdminTopRatedProductsCardProps> = ({
  products,
}) => {
  return (
    <Card>
      <CardHeader className="pb-1 px-4 pt-3">
        <CardTitle className="text-xs font-semibold">المنتجات الأعلى تقييماً</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 px-4 pb-3">
        {products.length === 0 ? (
          <div className="h-[120px] flex items-center justify-center">
            <p className="text-xs text-muted-foreground">لا توجد منتجات مسجلة في المتجر بعد</p>
          </div>
        ) : (
          products.map((p, i) => (
            <div key={p.id} className="flex items-center gap-2.5">
              <span className="h-6 w-6 rounded-md bg-primary/10 text-primary flex items-center justify-center text-[11px] font-bold">
                {i + 1}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-foreground truncate">{p.name}</p>
                <p className="text-[10px] text-muted-foreground">
                  ⭐ {Number(p.rating || 0).toFixed(1)}
                </p>
              </div>
              <span className="text-xs font-semibold text-foreground">
                {Number(p.price || 0).toLocaleString()} ر.س
              </span>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
};

export default AdminTopRatedProductsCard;
