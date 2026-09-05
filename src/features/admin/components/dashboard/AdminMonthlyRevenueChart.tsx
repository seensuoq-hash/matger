import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ResponsiveContainer, LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts";

interface MonthData {
  month: string;
  revenue: number;
}

interface AdminMonthlyRevenueChartProps {
  data: MonthData[];
}

export const AdminMonthlyRevenueChart: React.FC<AdminMonthlyRevenueChartProps> = ({ data }) => {
  return (
    <Card>
      <CardHeader className="pb-1 px-4 pt-3">
        <CardTitle className="text-xs font-semibold">
          الإيرادات الشهرية ({new Date().getFullYear()})
        </CardTitle>
      </CardHeader>
      <CardContent className="px-2 pb-3">
        <ResponsiveContainer width="100%" height={160}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="month" tick={{ fontSize: 10 }} />
            <YAxis tick={{ fontSize: 10 }} />
            <Tooltip
              formatter={(v: number) => `${v.toLocaleString()} ر.س`}
              contentStyle={{ fontSize: 11 }}
            />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="hsl(var(--primary))"
              strokeWidth={2}
              dot={{ r: 3 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default AdminMonthlyRevenueChart;
