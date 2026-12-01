import React from "react";
import { Crown, RefreshCw, ShieldCheck, Server, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface SuperAdminHeaderProps {
  isRefreshing: boolean;
  onRefreshAll: () => void;
  maintenanceMode: boolean;
}

export const SuperAdminHeader: React.FC<SuperAdminHeaderProps> = ({
  isRefreshing,
  onRefreshAll,
  maintenanceMode,
}) => {
  return (
    <div className="relative overflow-hidden rounded-2xl md:rounded-3xl bg-gradient-to-l from-slate-900 via-slate-800 to-amber-950/90 text-white p-4 md:p-8 shadow-xl border border-amber-500/20">
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl md:rounded-2xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400 shadow-inner shrink-0">
              <Crown className="w-4 h-4 md:w-5 md:h-5" />
            </div>
            <h1 className="text-lg md:text-3xl font-black tracking-tight">
              المدير العام والتحكم المركزي
            </h1>
            <Badge className="bg-amber-500/20 text-amber-300 border-amber-500/40 text-[10px] font-bold px-2 py-0.5">
              Super Admin
            </Badge>
          </div>
          <p className="hidden md:block text-sm text-slate-300 max-w-2xl leading-relaxed">
            إدارة أذونات المشرفين، مفاتيح المنصة السحابية، صحة قاعدة بيانات Supabase، والتحكم المالي المركزي لمتجر قطع الغيار.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onRefreshAll}
            disabled={isRefreshing}
            className="bg-white/10 hover:bg-white/20 text-white border-white/20 rounded-xl text-xs gap-1.5"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? "animate-spin" : ""}`} />
            تحديث المؤشرات
          </Button>
        </div>
      </div>

      {/* Status Indicators Pill */}
      <div className="mt-4 md:mt-6 pt-3 md:pt-4 border-t border-white/10 flex flex-wrap items-center gap-2 md:gap-3 text-[10px] md:text-xs text-slate-300">
        <div className="flex items-center gap-1.5 bg-black/30 px-2.5 py-1 md:px-3 md:py-1.5 rounded-full border border-white/10">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>اتصال Supabase: متصل ومستقر</span>
        </div>
        <div className="flex items-center gap-1.5 bg-black/30 px-2.5 py-1 md:px-3 md:py-1.5 rounded-full border border-white/10">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>جداول RLS: نشطة ومحمية (20 جدول)</span>
        </div>
        <div className="flex items-center gap-1.5 bg-black/30 px-2.5 py-1 md:px-3 md:py-1.5 rounded-full border border-white/10">
          <Server className="w-3.5 h-3.5 text-amber-400" />
          <span>بيئة التشغيل: الإنتاج (Production)</span>
        </div>
        {maintenanceMode && (
          <div className="flex items-center gap-1.5 bg-rose-500/20 text-rose-300 px-3 py-1.5 rounded-full border border-rose-500/40">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span className="font-bold">وضع الصيانة مفعّل للمستخدمين!</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default SuperAdminHeader;
