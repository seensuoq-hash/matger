import React from "react";
import { ArrowRight, Bell, Table as TableIcon, LayoutGrid } from "lucide-react";

interface NotificationsHeaderProps {
  viewMode: "cards" | "grid";
  setViewMode: (mode: "cards" | "grid") => void;
  unreadCount: number;
  totalCount: number;
  onMarkAllRead: () => void;
  onBack: () => void;
}

export const NotificationsMobileHeader: React.FC<NotificationsHeaderProps> = ({
  viewMode,
  setViewMode,
  unreadCount,
  totalCount,
  onMarkAllRead,
  onBack,
}) => (
  <header className="md:hidden bg-primary text-primary-foreground px-4 flex items-center justify-between h-[var(--nav-height)] sticky top-0 z-10">
    <button onClick={onBack} aria-label="رجوع" className="p-2.5 -m-2.5 flex items-center justify-center active:scale-95 transition-transform">
      <ArrowRight className="w-5 h-5" />
    </button>
    <p className="text-base font-bold">الإشعارات</p>
    <div className="flex items-center gap-1.5">
      <button
        onClick={() => setViewMode(viewMode === "grid" ? "cards" : "grid")}
        className="p-1 bg-primary-foreground/20 rounded-lg text-primary-foreground text-xs font-semibold flex items-center gap-1"
        title="تبديل العرض"
      >
        {viewMode === "grid" ? (
          <LayoutGrid className="w-3.5 h-3.5" />
        ) : (
          <TableIcon className="w-3.5 h-3.5" />
        )}
      </button>
      {unreadCount > 0 ? (
        <button
          onClick={onMarkAllRead}
          className="text-xs font-medium bg-primary-foreground/20 px-2 py-0.5 rounded-full"
        >
          قراءة الكل
        </button>
      ) : (
        <span className="text-xs font-medium bg-primary-foreground/20 px-2 py-0.5 rounded-full">
          {totalCount}
        </span>
      )}
    </div>
  </header>
);

export const NotificationsDesktopHeader: React.FC<NotificationsHeaderProps> = ({
  viewMode,
  setViewMode,
  unreadCount,
  onMarkAllRead,
  onBack,
}) => (
  <div
    className="hidden md:flex items-center justify-between pb-6 border-b border-border mb-6"
    dir="rtl"
  >
    <div className="flex items-center gap-3">
      <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center">
        <Bell className="w-6 h-6 text-primary" />
      </div>
      <div>
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-black text-foreground">مركز الإشعارات</h1>
          {unreadCount > 0 && (
            <span className="bg-primary/10 text-primary text-xs font-bold px-2.5 py-1 rounded-full">
              {unreadCount} غير مقروء
            </span>
          )}
        </div>
        <p className="text-sm text-muted-foreground mt-0.5">
          تابع تحديثات طلباتك والشحنات والعروض الترويجية في كشف إكسل أو بطاقات
        </p>
      </div>
    </div>
    <div className="flex items-center gap-3">
      {/* View Switcher */}
      <div className="flex items-center gap-1 bg-muted p-1 rounded-xl border border-border">
        <button
          onClick={() => setViewMode("cards")}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
            viewMode === "cards"
              ? "bg-card text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <LayoutGrid className="w-3.5 h-3.5" />
          <span>بطاقات</span>
        </button>
        <button
          onClick={() => setViewMode("grid")}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
            viewMode === "grid"
              ? "bg-card text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <TableIcon className="w-3.5 h-3.5 text-primary" />
          <span>جدول إكسل</span>
        </button>
      </div>

      {unreadCount > 0 && (
        <button
          onClick={onMarkAllRead}
          className="text-sm font-bold text-primary hover:bg-primary/10 px-4 py-2 rounded-xl transition-colors border border-primary/20"
        >
          تحديد الكل كمقروء
        </button>
      )}
      <button
        onClick={onBack}
        className="text-sm font-semibold text-muted-foreground hover:text-foreground flex items-center gap-1.5 transition-colors"
      >
        <ArrowRight className="w-4 h-4" /> رجوع
      </button>
    </div>
  </div>
);
