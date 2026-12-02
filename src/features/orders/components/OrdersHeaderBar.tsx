import { ArrowRight, Table as TableIcon, LayoutGrid } from "lucide-react";
import { NavigateFunction } from "react-router-dom";

interface OrdersHeaderBarProps {
  ordersCount: number;
  viewMode: "grid" | "cards";
  onViewModeChange: (mode: "grid" | "cards") => void;
  navigate: NavigateFunction;
}

export const OrdersHeaderBar = ({
  ordersCount,
  viewMode,
  onViewModeChange,
  navigate,
}: OrdersHeaderBarProps) => {
  return (
    <>
      {/* Mobile Header */}
      <header className="md:hidden bg-primary text-primary-foreground promo-header px-4 flex items-center justify-between h-[var(--nav-height)] sticky top-0 z-10">
        <button
          onClick={() => navigate(-1)}
          aria-label="رجوع" className="p-2.5 -m-2.5 flex items-center justify-center active:scale-95 transition-transform"
        >
          <ArrowRight className="w-5 h-5" />
        </button>
        <p className="text-base font-bold">طلباتي</p>
        <span className="text-xs font-medium bg-primary-foreground/20 px-2 py-0.5 rounded-full">
          {ordersCount}
        </span>
      </header>

      {/* Desktop Header */}
      <div
        className="hidden md:flex items-center justify-between mb-6 pb-4 border-b border-border"
        dir="rtl"
      >
        <div>
          <h1 className="text-2xl font-black text-foreground">
            سجل الطلبات والشحنات
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            جدول إكسل تفاعلي لتتبع حالة طلباتك ومواعيد الشحن ومراجعة الفواتير
          </p>
        </div>

        {/* View Switcher: Excel Table vs Cards */}
        <div className="flex items-center gap-1 bg-muted p-1 rounded-xl border border-border">
          <button
            onClick={() => onViewModeChange("grid")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              viewMode === "grid"
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <TableIcon className="w-3.5 h-3.5 text-primary" />
            <span>جدول إكسل</span>
          </button>
          <button
            onClick={() => onViewModeChange("cards")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              viewMode === "cards"
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>بطاقات</span>
          </button>
        </div>
      </div>
    </>
  );
};
