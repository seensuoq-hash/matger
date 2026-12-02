import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Download } from "lucide-react";

interface TopProductItem {
  name: string;
  sold: number;
  revenue: number;
}

interface TopProductsCardProps {
  topProducts: TopProductItem[];
  onExport?: () => void;
}

export const TopProductsCard: React.FC<TopProductsCardProps> = ({ topProducts, onExport }) => {
  return (
    <Card>
      <CardHeader className="pb-1 px-3 pt-2 flex flex-row items-center justify-between space-y-0">
        <CardTitle className="text-[11px] font-semibold">الأكثر مبيعاً</CardTitle>
        {onExport && (
          <button onClick={onExport} aria-label="تصدير"
            className="text-muted-foreground hover:text-foreground transition-colors">
            <Download className="h-3.5 w-3.5" />
          </button>
        )}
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
