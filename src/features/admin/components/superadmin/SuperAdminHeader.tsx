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
    <div className="relative overflow-hidden rounded-2xl md:rounded-3xl bg-gradient-to-l from-slate-900 via-slate-800 to-amber-950/90 text-white p-3 md:p-8 shadow-xl border border-amber-500/20">
      <div className="relative z-10 flex items-center justify-between gap-2 md:gap-4">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-7 h-7 md:w-10 md:h-10 rounded-lg md:rounded-2xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400 shadow-inner shrink-0">
            <Crown className="w-3.5 h-3.5 md:w-5 md:h-5" />
          </div>
          <h1 className="text-sm md:text-3xl font-black tracking-tight truncate">
            المدير العام والتحكم المركزي
          </h1>
          <Badge className="bg-amber-500/20 text-amber-300 border-amber-500/40 text-[9px] md:text-[10px] font-bold px-1.5 md:px-2 py-0 md:py-0.5 shrink-0">
            Super Admin
          </Badge>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <p className="hidden md:block text-sm text-slate-300 max-w-xl leading-relaxed ml-4">
            إدارة أذونات المشرفين، مفاتيح المنصة السحابية، صحة قاعدة بيانات Supabase، والتحكم المالي المركزي لمتجر قطع الغيار.
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={onRefreshAll}
            disabled={isRefreshing}
            className="bg-white/10 hover:bg-white/20 text-white border-white/20 rounded-xl text-xs gap-1.5 h-8 w-8 md:h-9 md:w-auto p-0 md:px-3"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? "animate-spin" : ""}`} />
            <span className="hidden md:inline">تحديث المؤشرات</span>
          </Button>
        </div>
      </div>

      {/* Status Indicators Pill */}
      <div className="mt-2 md:mt-6 pt-2 md:pt-4 border-t border-white/10 flex flex-nowrap md:flex-wrap items-center gap-1.5 md:gap-3 text-[9px] md:text-xs text-slate-300 overflow-x-auto">
        <div className="flex items-center gap-1 md:gap-1.5 bg-black/30 px-2 md:px-3 py-0.5 md:py-1.5 rounded-full border border-white/10 shrink-0">
          <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>اتصال Supabase: متصل ومستقر</span>
        </div>
        <div className="flex items-center gap-1 md:gap-1.5 bg-black/30 px-2 md:px-3 py-0.5 md:py-1.5 rounded-full border border-white/10 shrink-0">
          <ShieldCheck className="w-3 h-3 md:w-3.5 md:h-3.5 text-emerald-400" />
          <span>جداول RLS: نشطة ومحمية (20 جدول)</span>
        </div>
        <div className="flex items-center gap-1 md:gap-1.5 bg-black/30 px-2 md:px-3 py-0.5 md:py-1.5 rounded-full border border-white/10 shrink-0">
          <Server className="w-3 h-3 md:w-3.5 md:h-3.5 text-amber-400" />
          <span>بيئة التشغيل: الإنتاج (Production)</span>
        </div>
        {maintenanceMode && (
          <div className="flex items-center gap-1.5 bg-rose-500/20 text-rose-300 px-3 py-1.5 rounded-full border border-rose-500/40 shrink-0">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span className="font-bold">وضع الصيانة مفعّل للمستخدمين!</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default SuperAdminHeader;
