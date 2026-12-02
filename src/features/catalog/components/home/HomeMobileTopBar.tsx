import { Search, Camera, ShoppingCart, Bell, GitCompare } from "lucide-react";

interface HomeMobileTopBarProps {
  compareCount: number;
  cartCount: number;
  onNavigate: (path: string) => void;
}

export const HomeMobileTopBar = ({
  compareCount,
  cartCount,
  onNavigate,
}: HomeMobileTopBarProps) => {
  return (
    <>
      {/* Mobile Top Header */}
      <header className="md:hidden bg-primary text-primary-foreground px-3 pt-2 pb-4 rounded-b-2xl animate-fade-in promo-header">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5">
            <img src="/logo-mark.png" alt="سين" className="w-7 h-7 rounded-lg" />
            <span className="text-sm font-black">سين</span>
            <span className="text-[10px] opacity-70 font-medium">SAR</span>
          </div>
          <div className="flex items-center gap-3">
            {compareCount > 0 && (
              <button
                onClick={() => onNavigate("/compare")}
                aria-label="المقارنة"
                className="relative w-10 h-10 -m-1 flex items-center justify-center active:scale-95 transition-transform"
              >
                <GitCompare className="w-5 h-5" />
                <span className="absolute -top-1.5 -right-1.5 bg-warning text-[9px] font-bold rounded-full w-3.5 h-3.5 flex items-center justify-center text-warning-foreground">
                  {compareCount}
                </span>
              </button>
            )}
            <button
              onClick={() => onNavigate("/notifications")}
              aria-label="الإشعارات"
              className="relative w-10 h-10 -m-1 flex items-center justify-center active:scale-95 transition-transform"
            >
              <Bell className="w-5 h-5" />
            </button>
            <button
              onClick={() => onNavigate("/cart")}
              aria-label="سلة المشتريات"
              className="relative w-10 h-10 -m-1 flex items-center justify-center active:scale-95 transition-transform"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-destructive text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
        <div className="flex gap-2">
          <div
            className="flex-1 relative"
            onClick={() => onNavigate("/search")}
            role="button"
            aria-label="البحث عن قطعة"
          >
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <div
              className="w-full h-9 rounded-lg bg-card text-muted-foreground pr-9 pl-3 text-sm flex items-center cursor-pointer"
              dir="rtl"
            >
              ادخل اسم القطعة او OEM / SKU
            </div>
          </div>
          <button
            onClick={() => onNavigate("/search")}
            aria-label="البحث بالصورة" className="w-9 h-9 rounded-lg bg-primary-foreground/20 flex items-center justify-center shrink-0 active:scale-95 transition-transform"
          >
            <Camera className="w-5 h-5" />
          </button>
        </div>
      </header>
    </>
  );
};

export default HomeMobileTopBar;
