import { Card, CardContent } from "@/components/ui/card";
import { Package, TrendingUp, TrendingDown, AlertTriangle } from "lucide-react";

interface InventoryStatsCardsProps {
  totalValue: number;
  availableCount: number;
  lowStockCount: number;
  outOfStockCount: number;
}

export const InventoryStatsCards = ({
  totalValue,
  availableCount,
  lowStockCount,
  outOfStockCount,
}: InventoryStatsCardsProps) => {
  return (
    <>
      {(outOfStockCount > 0 || lowStockCount > 0) && (
        <div className="p-2 rounded-lg border border-destructive/30 bg-destructive/5 flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 text-destructive shrink-0" />
          <div className="flex-1">
            <p className="text-xs font-medium text-foreground">تنبيه المخزون</p>
            <p className="text-[10px] text-muted-foreground">
              {outOfStockCount > 0 && `${outOfStockCount} نفد`}
              {outOfStockCount > 0 && lowStockCount > 0 && " • "}
              {lowStockCount > 0 && `${lowStockCount} منخفض`}
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
        <Card>
          <CardContent className="p-2 text-center">
            <Package className="h-4 w-4 text-primary mx-auto mb-0.5" />
            <p className="text-base font-bold text-foreground">{totalValue.toLocaleString()}</p>
            <p className="text-[9px] text-muted-foreground">إجمالي القطع</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-2 text-center">
            <TrendingUp className="h-4 w-4 text-primary mx-auto mb-0.5" />
            <p className="text-base font-bold text-foreground">{availableCount}</p>
            <p className="text-[9px] text-muted-foreground">متوفرة</p>
          </CardContent>
        </Card>
        <Card className={lowStockCount > 0 ? "border-warning/40" : ""}>
          <CardContent className="p-2 text-center">
            <TrendingDown className="h-4 w-4 text-warning mx-auto mb-0.5" />
            <p className="text-base font-bold text-foreground">{lowStockCount}</p>
            <p className="text-[9px] text-muted-foreground">منخفض</p>
          </CardContent>
        </Card>
        <Card className={outOfStockCount > 0 ? "border-destructive/50" : ""}>
          <CardContent className="p-2 text-center">
            <AlertTriangle className="h-4 w-4 text-destructive mx-auto mb-0.5" />
            <p className="text-base font-bold text-foreground">{outOfStockCount}</p>
            <p className="text-[9px] text-muted-foreground">نفد</p>
          </CardContent>
        </Card>
      </div>
    </>
  );
};

export default InventoryStatsCards;
