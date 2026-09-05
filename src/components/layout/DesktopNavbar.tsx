import { useState, FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  ShoppingCart,
  GitCompare,
  Bell,
  Heart,
  Car,
  ChevronDown,
} from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useCompare } from "@/contexts/CompareContext";
import { useCurrency } from "@/contexts/CurrencyContext";
import DesktopTopUtilityBar from "./DesktopTopUtilityBar";
import DesktopUserMenu from "./DesktopUserMenu";
import DesktopNavLinks from "./DesktopNavLinks";

const DesktopNavbar = () => {
  const navigate = useNavigate();
  const { totalItems, subtotal } = useCart();
  const { items: compareItems } = useCompare();
  const { format } = useCurrency();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate("/search");
    }
  };

  return (
    <header className="hidden md:block w-full bg-card border-b border-border sticky top-0 z-40" dir="rtl">
      {/* Top Utility Bar */}
      <DesktopTopUtilityBar />

      {/* Main Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex items-center justify-between gap-6">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 shrink-0 group">
            <div className="w-10 h-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg shadow-sm group-hover:opacity-95 transition-opacity">
              <Car className="w-5 h-5" />
            </div>
            <div>
              <div className="text-lg font-black tracking-tight text-foreground flex items-center gap-1">
                <span>قطع غيار</span>
                <span className="text-primary text-xs font-bold bg-primary/10 px-1.5 py-0.5 rounded">HUB</span>
              </div>
              <p className="text-[10px] text-muted-foreground font-medium">المنصة الشاملة لقطع السيارات</p>
            </div>
          </Link>

          {/* Vehicle Selector Quick Button */}
          <button
            onClick={() => navigate("/vehicle-select")}
            className="hidden lg:flex items-center gap-2.5 px-3.5 py-2 rounded-lg border border-border bg-secondary/50 hover:bg-secondary transition-colors text-right shrink-0"
          >
            <div className="w-7 h-7 rounded bg-primary/10 text-primary flex items-center justify-center">
              <Car className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[11px] font-bold text-foreground">اختر مركبتك</p>
              <p className="text-[10px] text-muted-foreground">لتأكيد توافق القطع بدقة</p>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-muted-foreground mr-1" />
          </button>

          {/* Search Bar */}
          <form onSubmit={handleSearchSubmit} className="flex-1 max-w-xl relative">
            <div className="relative flex items-center">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث باسم القطعة، رقم OEM، أو رمز SKU..."
                className="w-full h-10 pr-10 pl-24 bg-muted/40 hover:bg-muted/60 focus:bg-background border border-border focus:border-primary rounded-lg text-sm text-foreground placeholder:text-muted-foreground transition-all outline-none"
              />
              <Search className="w-4 h-4 text-muted-foreground absolute right-3 pointer-events-none" />
              <button
                type="submit"
                className="absolute left-1.5 px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-md hover:bg-primary/90 transition-colors"
              >
                بحث
              </button>
            </div>
          </form>

          {/* Right Action Icons */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Compare */}
            <Link
              to="/compare"
              className="relative flex items-center justify-center w-10 h-10 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
              title="مقارنة المنتجات"
            >
              <GitCompare className="w-5 h-5" />
              {compareItems.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-warning text-warning-foreground text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {compareItems.length}
                </span>
              )}
            </Link>

            {/* Wishlist */}
            <Link
              to="/wishlist"
              className="relative flex items-center justify-center w-10 h-10 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
              title="المفضلة"
            >
              <Heart className="w-5 h-5" />
            </Link>

            {/* Notifications */}
            <Link
              to="/notifications"
              className="relative flex items-center justify-center w-10 h-10 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
              title="الإشعارات"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full" />
            </Link>

            {/* Cart Button */}
            <Link
              to="/cart"
              className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-all font-medium text-xs shadow-sm"
            >
              <div className="relative">
                <ShoppingCart className="w-4 h-4" />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-destructive text-destructive-foreground text-[9px] font-bold rounded-full w-3.5 h-3.5 flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </div>
              <div className="text-right">
                <p className="text-[10px] leading-tight text-primary-foreground/80">السلة ({totalItems})</p>
                <p className="font-bold leading-tight">{format(subtotal)}</p>
              </div>
            </Link>

            {/* User Profile / Auth Menu */}
            <DesktopUserMenu />
          </div>
        </div>
      </div>

      {/* Secondary Navigation Bar (Links) */}
      <DesktopNavLinks />
    </header>
  );
};

export default DesktopNavbar;
