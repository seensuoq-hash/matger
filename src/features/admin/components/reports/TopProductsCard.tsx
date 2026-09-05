import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface TopProductItem {
  name: string;
  sold: number;
  revenue: number;
}

interface TopProductsCardProps {
  topProducts: TopProductItem[];
}

export const TopProductsCard: React.FC<TopProductsCardProps> = ({ topProducts }) => {
  return (
    <Card>
      <CardHeader className="pb-1 px-3 pt-2">
        <CardTitle className="text-[11px] font-semibold">الأكثر مبيعاً</CardTitle>
      </CardHeader>
      <CardContent className="space-y-1.5 px-3 pb-2">
        {topProducts.length === 0 ? (
          <div className="py-6 text-center">
            <p className="text-xs text-muted-foreground">لا توجد مبيعات منتجات مسجلة حتى الآن</p>
          </div>
        ) : (
          topProducts.map((p, i) => (
            <div
              key={p.name}
              className="flex items-center gap-2 p-2 rounded-lg hover:bg-muted/50 transition-colors"
            >
              <span className="h-6 w-6 rounded bg-primary/10 text-primary flex items-center justify-center text-[10px] font-bold">
                {i + 1}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-foreground truncate">{p.name}</p>
                <p className="text-[9px] text-muted-foreground">{p.sold} وحدة</p>
              </div>
              <span className="text-xs font-semibold text-foreground">
                {p.revenue.toLocaleString()} ر.س
              </span>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
};

export default TopProductsCard;
