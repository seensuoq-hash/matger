import React, { useMemo } from "react";
import { ExternalLink, Trash2 } from "lucide-react";
import ClientDataGrid, { ClientGridColumn } from "@/components/ui/ClientDataGrid";
import { AppNotification, notificationTypeConfig } from "./notificationTypes";

interface NotificationGridProps {
  notifications: AppNotification[];
  isItemUnread: (n: AppNotification) => boolean;
  onNavigate: (link: string) => void;
  onRemove: (notification: AppNotification) => void;
}

export const NotificationGrid: React.FC<NotificationGridProps> = ({
  notifications,
  isItemUnread,
  onNavigate,
  onRemove,
}) => {
  const gridColumns: ClientGridColumn<AppNotification>[] = useMemo(
    () => [
      {
        key: "index",
        header: "#",
        width: "w-12",
        align: "center",
        cell: (_, i) => <span className="font-mono text-xs text-muted-foreground">{i + 1}</span>,
      },
      {
        key: "type",
        header: "النوع",
        width: "w-28",
        align: "center",
        sortable: true,
        exportValue: (n) => notificationTypeConfig[n.type]?.label || n.type || "إشعار",
        cell: (n) => {
          const cfg = notificationTypeConfig[n.type] || notificationTypeConfig.info;
          const Icon = cfg.icon;
          return (
            <span
              className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-bold ${cfg.color}`}
            >
              <Icon className="w-3 h-3" />
              <span>{cfg.label}</span>
            </span>
          );
        },
      },
      {
        key: "title",
        header: "عنوان الإشعار",
        sortable: true,
        exportValue: (n) => n.title,
        cell: (n) => (
          <div className="flex items-center gap-1.5 py-1">
            <span
              className={`text-xs ${
                isItemUnread(n)
                  ? "font-bold text-foreground"
                  : "font-medium text-foreground/80"
              }`}
            >
              {n.title}
            </span>
            {n.link && <ExternalLink className="w-3 h-3 text-primary shrink-0" />}
          </div>
        ),
      },
      {
        key: "body",
        header: "التفاصيل",
        exportValue: (n) => n.body || "",
        cell: (n) => (
          <span
            className="text-xs text-muted-foreground line-clamp-1 max-w-[320px]"
            title={n.body}
          >
            {n.body || "-"}
          </span>
        ),
      },
      {
        key: "created_at",
        header: "التاريخ والوقت",
        width: "w-36",
        sortable: true,
        exportValue: (n) => new Date(n.created_at).toLocaleString("ar-YE"),
        cell: (n) => (
          <span className="font-mono text-[11px] text-muted-foreground">
            {new Date(n.created_at).toLocaleDateString("ar-YE")}
          </span>
        ),
      },
      {
        key: "status",
        header: "الحالة",
        width: "w-24",
        align: "center",
        sortable: true,
        exportValue: (n) => (isItemUnread(n) ? "جديد" : "مقروء"),
        cell: (n) => {
          const unread = isItemUnread(n);
          return (
            <span
              className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                unread
                  ? "bg-primary/10 text-primary border-primary/20"
                  : "bg-muted text-muted-foreground border-border/50"
              }`}
            >
              {unread ? "جديد" : "مقروء"}
            </span>
          );
        },
      },
      {
        key: "actions",
        header: "إجراءات",
        width: "w-28",
        align: "center",
        cell: (n) => (
          <div className="flex items-center justify-center gap-1">
            {n.link && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate(n.link!);
                }}
                className="p-1 text-primary hover:bg-primary/10 rounded transition-colors text-xs font-bold"
                title="فتح الرابط"
              >
                عرض
              </button>
            )}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onRemove(n);
              }}
              className="p-1 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded transition-colors"
              title="حذف"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        ),
      },
    ],
    [isItemUnread, onNavigate, onRemove]
  );

  return (
    <div className="max-w-5xl mx-auto pb-10" dir="rtl">
      <ClientDataGrid
        title="سجل وتاريخ الإشعارات"
        subtitle="جدول إكسل كامل لتتبع الإشعارات والتحقق منها مع التصدير"
        columns={gridColumns}
        data={notifications}
        rowKey={(n) => n.id}
        searchable={true}
        searchPlaceholder="بحث في عنوان الإشعار أو التفاصيل..."
        searchFilter={(n, term) =>
          n.title.toLowerCase().includes(term) ||
          String(n.body || "").toLowerCase().includes(term) ||
          String(n.type || "").toLowerCase().includes(term)
        }
        enableExport={true}
        exportFileName={`سجل_الإشعارات_${new Date().toISOString().slice(0, 10)}`}
        compact={true}
        onRowClick={(n) => n.link && onNavigate(n.link)}
      />
    </div>
  );
};

export default NotificationGrid;
