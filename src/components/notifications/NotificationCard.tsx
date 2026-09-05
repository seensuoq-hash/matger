import React from "react";
import { ExternalLink, Trash2 } from "lucide-react";
import { AppNotification, notificationTypeConfig } from "./notificationTypes";

interface NotificationCardProps {
  notification: AppNotification;
  isUnread: boolean;
  onNavigate: (link: string) => void;
  onRemove: (notification: AppNotification) => void;
}

export const NotificationCard: React.FC<NotificationCardProps> = ({
  notification,
  isUnread,
  onNavigate,
  onRemove,
}) => {
  const config = notificationTypeConfig[notification.type] ?? notificationTypeConfig.info;
  const Icon = config.icon;

  return (
    <div
      onClick={() => notification.link && onNavigate(notification.link)}
      className={`bg-card rounded-2xl p-4 md:p-5 flex gap-4 shadow-sm border border-border transition-all hover:border-primary/40 ${
        notification.link ? "cursor-pointer" : ""
      } ${isUnread ? "border-r-4 border-r-primary bg-primary/[0.02]" : ""}`}
    >
      <div
        className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${config.color}`}
      >
        <Icon className="w-6 h-6" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-2">
            <h3
              className={`text-sm md:text-base truncate ${
                isUnread ? "font-bold text-foreground" : "font-medium text-foreground/80"
              }`}
            >
              {notification.title}
            </h3>
            {notification.link && <ExternalLink className="w-3.5 h-3.5 text-muted-foreground" />}
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-muted-foreground">
              {new Date(notification.created_at).toLocaleString("ar-YE")}
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onRemove(notification);
              }}
              className="text-muted-foreground hover:text-destructive active:scale-90 shrink-0 transition-colors p-1"
              title="حذف الإشعار"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
        {notification.body && (
          <p className="text-sm text-muted-foreground leading-relaxed">{notification.body}</p>
        )}
      </div>
    </div>
  );
};

export default NotificationCard;
