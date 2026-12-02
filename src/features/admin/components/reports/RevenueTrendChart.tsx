import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Download } from "lucide-react";
import { ResponsiveContainer, AreaChart, Area, CartesianGrid, XAxis, YAxis, Tooltip } from "recharts";

interface RevenueTrendChartProps {
  period: string;
  data: any[];
  onExport?: () => void;
}

export const RevenueTrendChart: React.FC<RevenueTrendChartProps> = ({ period, data, onExport }) => {
  return (
    <Card>
      <CardHeader className="pb-1 px-3 pt-2 flex flex-row items-center justify-between space-y-0">
        <CardTitle className="text-[11px] font-semibold">
          الإيرادات ({period === "weekly" ? "أسبوعي" : period === "monthly" ? "شهري" : "سنوي"})
        </CardTitle>
        {onExport && (
          <button onClick={onExport} aria-label="تصدير"
            className="text-muted-foreground hover:text-foreground transition-colors">
            <Download className="h-3.5 w-3.5" />
          </button>
        )}
      </CardHeader>
      <CardContent className="px-1 pb-2">
        <ResponsiveContainer width="100%" height={180}>
          <AreaChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="label" tick={{ fontSize: 9 }} />
            <YAxis tick={{ fontSize: 9 }} />
            <Tooltip formatter={(v: number) => `${v.toLocaleString()} ر.س`} contentStyle={{ fontSize: 10 }} />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="hsl(var(--primary))"
              fill="hsl(var(--primary))"
              fillOpacity={0.15}
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default RevenueTrendChart;
