import React from "react";
import { Bell, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import { NotificationCard } from "@/components/notifications/NotificationCard";
import { NotificationGrid } from "@/components/notifications/NotificationGrid";
import { useNotificationsPage } from "@/components/notifications/useNotificationsPage";
import {
  NotificationsMobileHeader,
  NotificationsDesktopHeader,
} from "@/components/notifications/NotificationsHeader";

const Notifications: React.FC = () => {
  const navigate = useNavigate();
  const {
    isLoading,
    userNotifications,
    isItemUnread,
    unreadCount,
    viewMode,
    setViewMode,
    removeNotification,
    markAllRead,
  } = useNotificationsPage();

  if (isLoading) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
        </div>
      </AppLayout>
    );
  }

  const headerProps = {
    viewMode,
    setViewMode,
    unreadCount,
    totalCount: userNotifications.length,
    onMarkAllRead: markAllRead,
    onBack: () => navigate(-1),
  };

  return (
    <AppLayout>
      <NotificationsMobileHeader {...headerProps} />
      <NotificationsDesktopHeader {...headerProps} />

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
