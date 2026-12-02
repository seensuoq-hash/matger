import { useState, useEffect, useCallback } from "react";
import { useNotifications } from "@/hooks/useSupabaseQuery";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { AppNotification } from "@/components/notifications/notificationTypes";

export const useNotificationsPage = () => {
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

  return {
    isLoading,
    userNotifications,
    isItemUnread,
    unreadCount,
    viewMode,
    setViewMode,
    removeNotification,
    markAllRead,
  };
};
