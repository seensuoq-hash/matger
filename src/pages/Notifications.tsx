import React, { useState, useEffect, useCallback } from "react";
import { ArrowRight, Bell, Loader2, Table as TableIcon, LayoutGrid } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import { useNotifications } from "@/hooks/useSupabaseQuery";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { AppNotification } from "@/components/notifications/notificationTypes";
import { NotificationCard } from "@/components/notifications/NotificationCard";
import { NotificationGrid } from "@/components/notifications/NotificationGrid";

const Notifications: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const { data: dbNotifications, isLoading } = useNotifications();
  const [readIds, setReadIds] = useState<Set<string>>(new Set());
  const [viewMode, setViewMode] = useState<"cards" | "grid">("cards");

  const fetchReadIds = useCallback(async () => {
    if (!user) return;
    try {
      const { data } = await supabase
        .from("user_notification_reads")
        .select("notification_id")
        .eq("user_id", user.id);
      if (data) {
        setReadIds(new Set(data.map((d) => d.notification_id)));
      }
    } catch (e) {
      console.error("Failed to load read notifications", e);
    }
  }, [user]);

  useEffect(() => {
    fetchReadIds();
  }, [fetchReadIds]);

  const removeNotification = async (notif: AppNotification) => {
    if (!user) return;
    if (notif.user_id === user.id) {
      await supabase.from("notifications").delete().eq("id", notif.id);
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
      toast.success("تم حذف الإشعار");
    } else {
      // For broadcast notifications, record read status
      await supabase.from("user_notification_reads").insert({
        user_id: user.id,
        notification_id: notif.id,
      });
      setReadIds((prev) => new Set([...prev, notif.id]));
      toast.success("تم إخفاء الإشعار");
    }
  };

  const markAllRead = async () => {
    if (!user) return;
    // 1. Mark individual notifications
    await supabase
      .from("notifications")
      .update({ read_at: new Date().toISOString() })
      .eq("user_id", user.id)
      .is("read_at", null);

    // 2. Mark broadcast notifications
    const unreadBroadcasts = (dbNotifications || []).filter(
      (n: any) => !n.user_id && !readIds.has(n.id)
    );

    if (unreadBroadcasts.length > 0) {
      const inserts = unreadBroadcasts.map((n: any) => ({
        user_id: user.id,
        notification_id: n.id,
      }));
      await supabase.from("user_notification_reads").insert(inserts);
      setReadIds((prev) => {
        const next = new Set(prev);
        unreadBroadcasts.forEach((n: any) => next.add(n.id));
        return next;
      });
    }

    queryClient.invalidateQueries({ queryKey: ["notifications"] });
    toast.success("تم تحديد كافة الإشعارات كمقروءة");
  };

  const userNotifications: AppNotification[] = (dbNotifications || []).filter(
    (n: any) => n.target === "all" || n.user_id === user?.id
  );

  const isItemUnread = (n: AppNotification) => {
    if (n.user_id === user?.id) return !n.read_at;
    return !readIds.has(n.id);
  };

  const unreadCount = userNotifications.filter(isItemUnread).length;

  if (isLoading) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      {/* Mobile Header */}
      <header className="md:hidden bg-primary text-primary-foreground px-4 flex items-center justify-between h-[var(--nav-height)] sticky top-0 z-10">
        <button onClick={() => navigate(-1)} aria-label="رجوع" className="p-2.5 -m-2.5 flex items-center justify-center active:scale-95 transition-transform">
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
              onClick={markAllRead}
              className="text-xs font-medium bg-primary-foreground/20 px-2 py-0.5 rounded-full"
            >
              قراءة الكل
            </button>
          ) : (
            <span className="text-xs font-medium bg-primary-foreground/20 px-2 py-0.5 rounded-full">
              {userNotifications.length}
            </span>
          )}
        </div>
      </header>

      {/* Desktop Header */}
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
              onClick={markAllRead}
              className="text-sm font-bold text-primary hover:bg-primary/10 px-4 py-2 rounded-xl transition-colors border border-primary/20"
            >
              تحديد الكل كمقروء
            </button>
          )}
          <button
            onClick={() => navigate(-1)}
            className="text-sm font-semibold text-muted-foreground hover:text-foreground flex items-center gap-1.5 transition-colors"
          >
            <ArrowRight className="w-4 h-4" /> رجوع
          </button>
        </div>
      </div>

      {userNotifications.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center py-20 px-6 text-center"
          dir="rtl"
        >
          <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-4">
            <Bell className="w-9 h-9 text-muted-foreground" />
          </div>
          <h2 className="text-xl font-bold mb-1">لا توجد إشعارات حالياً</h2>
          <p className="text-sm text-muted-foreground">
            ستصلك إشعارات وتنبيهات بمجرد توفر تحديثات على طلباتك أو عروض جديدة
          </p>
        </div>
      ) : viewMode === "grid" ? (
        <NotificationGrid
          notifications={userNotifications}
          isItemUnread={isItemUnread}
          onNavigate={(link) => navigate(link)}
          onRemove={removeNotification}
        />
      ) : (
        <div className="max-w-4xl mx-auto space-y-3 pb-10" dir="rtl">
          {userNotifications.map((notif) => (
            <NotificationCard
              key={notif.id}
              notification={notif}
              isUnread={isItemUnread(notif)}
              onNavigate={(link) => navigate(link)}
              onRemove={removeNotification}
            />
          ))}
        </div>
      )}
    </AppLayout>
  );
};

export default Notifications;
