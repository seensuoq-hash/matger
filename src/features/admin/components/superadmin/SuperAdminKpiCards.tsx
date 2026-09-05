import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { DollarSign, KeyRound, Database, ShieldAlert, CheckCircle2, ArrowUpRight } from "lucide-react";

interface SuperAdminKpiCardsProps {
  totalVolume: number;
  staffCount: number;
  sensitiveLogsCount: number;
}

export const SuperAdminKpiCards: React.FC<SuperAdminKpiCardsProps> = ({
  totalVolume,
  staffCount,
  sensitiveLogsCount,
}) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <Card className="bg-card border-border/80 shadow-sm rounded-2xl">
        <CardContent className="p-4 md:p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground font-semibold">إجمالي حجم المبيعات</span>
            <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl md:text-2xl font-black text-foreground font-mono">
            SAR {totalVolume.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <p className="text-[10px] text-muted-foreground mt-1 flex items-center gap-1">
            <span className="text-emerald-500 font-bold flex items-center">
              <ArrowUpRight className="w-3 h-3" /> حي
            </span>
            من كافة الطلبات المسجلة
          </p>
        </CardContent>
      </Card>

      <Card className="bg-card border-border/80 shadow-sm rounded-2xl">
        <CardContent className="p-4 md:p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground font-semibold">مسؤولو النظام (Staff)</span>
            <div className="w-8 h-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
              <KeyRound className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl md:text-2xl font-black text-foreground font-mono">
            {staffCount}
          </div>
          <p className="text-[10px] text-muted-foreground mt-1">
            يحملون صلاحيات إشراف نشطة
          </p>
        </CardContent>
      </Card>

      <Card className="bg-card border-border/80 shadow-sm rounded-2xl">
        <CardContent className="p-4 md:p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground font-semibold">قاعدة البيانات السحابية</span>
            <div className="w-8 h-8 rounded-xl bg-indigo-500/10 text-indigo-600 flex items-center justify-center">
              <Database className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl md:text-2xl font-black text-foreground font-mono">
            20 جدول
          </div>
          <p className="text-[10px] text-emerald-600 mt-1 font-semibold flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" /> متزامنة مع Supabase
          </p>
        </CardContent>
      </Card>

      <Card className="bg-card border-border/80 shadow-sm rounded-2xl">
        <CardContent className="p-4 md:p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground font-semibold">عمليات التدقيق الحساسة</span>
            <div className="w-8 h-8 rounded-xl bg-rose-500/10 text-rose-600 flex items-center justify-center">
              <ShieldAlert className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl md:text-2xl font-black text-foreground font-mono">
            {sensitiveLogsCount}
          </div>
          <p className="text-[10px] text-muted-foreground mt-1">
            عملية تتطلب رقابة عليا
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default SuperAdminKpiCards;
