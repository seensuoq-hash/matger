import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ResponsiveContainer, BarChart, Bar, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts";

interface SalesDayData {
  day: string;
  sales: number;
}

interface AdminWeeklySalesChartProps {
  data: SalesDayData[];
}

export const AdminWeeklySalesChart: React.FC<AdminWeeklySalesChartProps> = ({ data }) => {
  return (
    <Card className="lg:col-span-2">
      <CardHeader className="pb-1 px-4 pt-3">
        <CardTitle className="text-xs font-semibold">المبيعات الأسبوعية</CardTitle>
      </CardHeader>
      <CardContent className="px-2 pb-3">
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="day" tick={{ fontSize: 10 }} />
            <YAxis tick={{ fontSize: 10 }} />
            <Tooltip
              formatter={(v: number) => `${v.toLocaleString()} ر.س`}
              contentStyle={{ fontSize: 11 }}
            />
            <Bar dataKey="sales" fill="hsl(var(--primary))" radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default AdminWeeklySalesChart;
