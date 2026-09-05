import React from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowUpRight, ArrowDownRight, DollarSign, ShoppingCart, Users, Package } from "lucide-react";

interface KpiItem {
  label: string;
  value: string;
  change: string;
  up: boolean;
  icon: typeof DollarSign;
  href: string;
}

interface AdminKpiGridProps {
  kpis: KpiItem[];
}

export const AdminKpiGrid: React.FC<AdminKpiGridProps> = ({ kpis }) => {
  const navigate = useNavigate();

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
      {kpis.map((kpi) => (
        <Card
          key={kpi.label}
          className="overflow-hidden hover:shadow-sm transition-all cursor-pointer"
          onClick={() => navigate(kpi.href)}
        >
          <CardContent className="p-2 flex items-center gap-2">
            <div className="h-8 w-8 rounded-md bg-primary/10 flex items-center justify-center text-primary shrink-0">
              <kpi.icon className="h-4 w-4" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-1">
                <p className="text-sm font-bold text-foreground leading-tight truncate">
                  {kpi.value}
                </p>
                <span
                  className={`flex items-center gap-0.5 text-[9px] font-medium shrink-0 ${
                    kpi.up ? "text-primary" : "text-destructive"
                  }`}
                >
                  {kpi.up ? (
                    <ArrowUpRight className="h-2.5 w-2.5" />
                  ) : (
                    <ArrowDownRight className="h-2.5 w-2.5" />
                  )}
                  {kpi.change}
                </span>
              </div>
              <p className="text-[9px] text-muted-foreground leading-tight mt-0.5 truncate">
                {kpi.label}
              </p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default AdminKpiGrid;
