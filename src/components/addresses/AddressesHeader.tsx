import { ArrowRight, Plus, Table as TableIcon, LayoutGrid } from "lucide-react";
import { NavigateFunction } from "react-router-dom";

interface AddressesHeaderProps {
  viewMode: "cards" | "grid";
  onViewModeChange: (mode: "cards" | "grid") => void;
  showForm: boolean;
  onToggleForm: () => void;
  navigate: NavigateFunction;
}

export const AddressesHeader = ({
  viewMode,
  onViewModeChange,
  showForm,
  onToggleForm,
  navigate,
}: AddressesHeaderProps) => {
  return (
    <>
      {/* Mobile Header */}
      <header className="md:hidden bg-primary text-primary-foreground px-4 flex items-center justify-between h-[var(--nav-height)] sticky top-0 z-10">
        <button onClick={() => navigate(-1)} aria-label="رجوع" className="p-2.5 -m-2.5 flex items-center justify-center active:scale-95 transition-transform">
          <ArrowRight className="w-5 h-5" />
        </button>
        <p className="text-base font-bold">عناويني</p>
        <div className="w-5" />
      </header>

      {/* Desktop Header */}
      <div className="hidden md:flex items-center justify-between pb-6 border-b border-border mb-6" dir="rtl">
        <div>
          <h1 className="text-2xl font-black text-foreground">دفتر عناوين الشحن والتوصيل</h1>
          <p className="text-sm text-muted-foreground mt-1">إدارة وتحديد عناوين الاستلام في مختلف المدن والمحافظات اليمنية</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center bg-muted/60 p-1 rounded-xl border border-border">
            <button
              onClick={() => onViewModeChange("cards")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                viewMode === "cards" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5 text-primary" />
              <span>بطاقات</span>
            </button>
            <button
              onClick={() => onViewModeChange("grid")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                viewMode === "grid" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <TableIcon className="w-3.5 h-3.5 text-primary" />
              <span>جدول إكسل</span>
            </button>
          </div>

          <button
            onClick={onToggleForm}
            className="flex items-center gap-2 bg-primary text-primary-foreground font-bold text-sm px-5 py-2.5 rounded-xl hover:bg-primary/90 shadow-sm transition-all"
          >
            <Plus className="w-4 h-4" /> إضافة عنوان جديد
          </button>
          <button
            onClick={() => navigate(-1)}
            className="text-sm font-semibold text-muted-foreground hover:text-foreground flex items-center gap-1.5 transition-colors"
          >
            <ArrowRight className="w-4 h-4" /> رجوع
          </button>
        </div>
      </div>
    </>
  );
};
