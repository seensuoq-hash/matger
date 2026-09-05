import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ResponsiveContainer, BarChart, Bar, Cell, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts";

interface CustomerTypeChartProps {
  customerTypeRevenue: { type: string; revenue: number; color: string }[];
}

export const CustomerTypeChart: React.FC<CustomerTypeChartProps> = ({ customerTypeRevenue }) => {
  return (
    <Card>
      <CardHeader className="pb-1 px-3 pt-2">
        <CardTitle className="text-[11px] font-semibold">حسب نوع العميل</CardTitle>
      </CardHeader>
      <CardContent className="px-1 pb-2">
        <ResponsiveContainer width="100%" height={150}>
          <BarChart data={customerTypeRevenue} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis type="number" tick={{ fontSize: 9 }} />
            <YAxis type="category" dataKey="type" tick={{ fontSize: 10 }} width={40} />
            <Tooltip formatter={(v: number) => `${v.toLocaleString()} ر.س`} contentStyle={{ fontSize: 10 }} />
            <Bar dataKey="revenue" radius={[0, 3, 3, 0]}>
              {customerTypeRevenue.map((e, i) => (
                <Cell key={i} fill={e.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default CustomerTypeChart;
