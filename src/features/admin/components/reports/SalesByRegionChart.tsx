import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts";

interface SalesByRegionChartProps {
  regionSales: { region: string; value: number; color: string }[];
}

export const SalesByRegionChart: React.FC<SalesByRegionChartProps> = ({ regionSales }) => {
  return (
    <Card>
      <CardHeader className="pb-1 px-3 pt-2">
        <CardTitle className="text-[11px] font-semibold">حسب المنطقة</CardTitle>
      </CardHeader>
      <CardContent className="px-1 pb-2">
        {regionSales.length === 0 ? (
          <div className="h-[150px] flex items-center justify-center text-center p-4">
            <p className="text-xs text-muted-foreground">لا توجد مبيعات موزعة على المناطق بعد</p>
          </div>
        ) : (
          <>
            <ResponsiveContainer width="100%" height={150}>
              <PieChart>
                <Pie
                  data={regionSales}
                  cx="50%"
                  cy="50%"
                  innerRadius={35}
                  outerRadius={55}
                  dataKey="value"
                >
                  {regionSales.map((e, i) => (
                    <Cell key={i} fill={e.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(v: number) => `${v}%`} contentStyle={{ fontSize: 10 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap gap-1.5 mt-1 justify-center">
              {regionSales.map((r) => (
                <span
                  key={r.region}
                  className="flex items-center gap-0.5 text-[9px] text-muted-foreground"
                >
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: r.color }} />
                  {r.region}
                </span>
              ))}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default SalesByRegionChart;
