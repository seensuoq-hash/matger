import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts";

interface CategoryData {
  name: string;
  value: number;
  count: number;
  color: string;
}

interface AdminCategoryPieChartProps {
  data: CategoryData[];
}

export const AdminCategoryPieChart: React.FC<AdminCategoryPieChartProps> = ({ data }) => {
  return (
    <Card>
      <CardHeader className="pb-1 px-4 pt-3">
        <CardTitle className="text-xs font-semibold">حسب الفئة</CardTitle>
      </CardHeader>
      <CardContent className="px-2 pb-3">
        {data.length === 0 ? (
          <div className="h-[140px] flex items-center justify-center text-center p-4">
            <p className="text-xs text-muted-foreground">لا توجد منتجات مسجلة في الفئات بعد</p>
          </div>
        ) : (
          <>
            <ResponsiveContainer width="100%" height={140}>
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={35}
                  outerRadius={55}
                  dataKey="value"
                >
                  {data.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(v: number) => `${v}%`} contentStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap gap-1.5 mt-1 justify-center">
              {data.map((c) => (
                <span
                  key={c.name}
                  className="flex items-center gap-0.5 text-[9px] text-muted-foreground"
                >
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: c.color }} />
                  {c.name} ({c.count})
                </span>
              ))}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default AdminCategoryPieChart;
