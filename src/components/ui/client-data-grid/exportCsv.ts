import { toast } from "sonner";
import type { ClientGridColumn } from "./types";

// Export to CSV with UTF-8 BOM for Microsoft Excel compatibility
export function exportGridToCSV<T>(
  columns: ClientGridColumn<T>[],
  sortedData: T[],
  exportFileName: string
) {
  if (sortedData.length === 0) {
    toast.error("لا توجد بيانات لتصديرها");
    return;
  }

  try {
    const headers = columns.map((col) =>
      typeof col.header === "string" ? col.header : col.key
    );

    const rows = sortedData.map((row) =>
      columns.map((col) => {
        let val: any = "";
        if (col.exportValue) {
          val = col.exportValue(row);
        } else {
          val = (row as any)[col.key] ?? "";
        }
        const str = String(val).replace(/"/g, '""');
        return `"${str}"`;
      }).join(",")
    );

    const csvContent = "\uFEFF" + [headers.map((h) => `"${h}"`).join(","), ...rows].join("\r\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `${exportFileName}_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast.success("تم تصدير الجدول إلى ملف Excel (CSV) بنجاح");
  } catch (err) {
    toast.error("حدث خطأ أثناء تصدير الملف");
  }
}
