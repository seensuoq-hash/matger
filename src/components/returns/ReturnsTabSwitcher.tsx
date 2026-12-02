import React from "react";
import { PlusCircle, Table as TableIcon } from "lucide-react";

interface ReturnsTabSwitcherProps {
  activeTab: "new" | "history";
  setActiveTab: (tab: "new" | "history") => void;
  returnsCount: number;
}

export const ReturnsDesktopHeader: React.FC<ReturnsTabSwitcherProps> = ({
  activeTab,
  setActiveTab,
  returnsCount,
}) => (
  <div
    className="hidden md:flex items-center justify-between pb-6 border-b border-border mb-6"
    dir="rtl"
  >
    <div>
      <h1 className="text-2xl font-black text-foreground">طلب إرجاع أو استبدال منتج</h1>
      <p className="text-sm text-muted-foreground mt-1">
        إدارة طلبات الإرجاع ومتابعة مواعيد الفحص والاسترداد المالي في جدول إكسل تفاعلي
      </p>
    </div>

    {/* Tab switcher: Form vs Grid */}
    <div className="flex items-center gap-1 bg-muted p-1 rounded-xl border border-border">
      <button
        onClick={() => setActiveTab("new")}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
          activeTab === "new"
            ? "bg-card text-foreground shadow-sm"
            : "text-muted-foreground hover:text-foreground"
        }`}
      >
        <PlusCircle className="w-3.5 h-3.5 text-primary" />
        <span>طلب إرجاع جديد</span>
      </button>
      <button
        onClick={() => setActiveTab("history")}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
          activeTab === "history"
            ? "bg-card text-foreground shadow-sm"
            : "text-muted-foreground hover:text-foreground"
        }`}
      >
        <TableIcon className="w-3.5 h-3.5 text-primary" />
        <span>سجل المرتجعات (إكسل)</span>
        {returnsCount > 0 && (
          <span className="text-[10px] bg-primary/10 text-primary px-1.5 py-0.2 rounded-full font-mono">
            {returnsCount}
          </span>
        )}
      </button>
    </div>
  </div>
);

export const ReturnsMobileTabSwitcher: React.FC<ReturnsTabSwitcherProps> = ({
  activeTab,
  setActiveTab,
  returnsCount,
}) => (
  <div className="md:hidden flex gap-2 mb-4 px-4" dir="rtl">
    <button
      onClick={() => setActiveTab("new")}
      className={`flex-1 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border transition-all ${
        activeTab === "new"
          ? "bg-primary text-primary-foreground border-primary shadow-sm"
          : "bg-card text-muted-foreground border-border"
      }`}
    >
      <PlusCircle className="w-3.5 h-3.5" />
      <span>طلب جديد</span>
    </button>
    <button
      onClick={() => setActiveTab("history")}
      className={`flex-1 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border transition-all ${
        activeTab === "history"
          ? "bg-primary text-primary-foreground border-primary shadow-sm"
          : "bg-card text-muted-foreground border-border"
      }`}
    >
      <TableIcon className="w-3.5 h-3.5" />
      <span>المرتجعات ({returnsCount})</span>
    </button>
  </div>
);
