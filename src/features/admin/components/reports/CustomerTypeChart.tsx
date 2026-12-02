import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Download } from "lucide-react";
import { ResponsiveContainer, BarChart, Bar, Cell, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts";

interface CustomerTypeChartProps {
  customerTypeRevenue: { type: string; revenue: number; color: string }[];
  onExport?: () => void;
}

export const CustomerTypeChart: React.FC<CustomerTypeChartProps> = ({ customerTypeRevenue, onExport }) => {
  return (
    <Card>
      <CardHeader className="pb-1 px-3 pt-2 flex flex-row items-center justify-between space-y-0">
        <CardTitle className="text-[11px] font-semibold">حسب نوع العميل</CardTitle>
        {onExport && (
          <button onClick={onExport} aria-label="تصدير"
            className="text-muted-foreground hover:text-foreground transition-colors">
            <Download className="h-3.5 w-3.5" />
          </button>
        )}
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
