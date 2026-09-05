import { toast } from "sonner";
import { logActivity } from "@/hooks/useSupabaseQuery";

export const toCsv = (arr: any[]): string => {
  if (!arr.length) return "";
  const headers = Object.keys(arr[0]);
  const rows = arr.map((item) =>
    headers
      .map((h) => {
        let val = item[h] ?? "";
        if (typeof val === "object") val = JSON.stringify(val);
        const str = String(val).replace(/"/g, '""');
        return `"${str}"`;
      })
      .join(",")
  );
  return [headers.join(","), ...rows].join("\r\n");
};

export const exportSuperAdminData = async (
  filename: string,
  category: string,
  data: any[],
  format: "json" | "csv"
) => {
  if (!data || data.length === 0) {
    toast.error("لا توجد بيانات متاحة للتصدير حالياً");
    return;
  }
  try {
    const content = format === "csv" ? toCsv(data) : JSON.stringify(data, null, 2);
    const mime = format === "csv" ? "text/csv;charset=utf-8" : "application/json";
    const blob = new Blob(["\ufeff" + content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${filename}-${new Date().toISOString().split("T")[0]}.${format}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success(`تم تصدير ${filename} بصيغة ${format.toUpperCase()}`);

    await logActivity(
      "تصدير بيانات",
      "الأمان والصلاحيات",
      `تصدير ${category} بصيغة ${format.toUpperCase()} (${data.length} صف)`
    );
  } catch {
    toast.error("فشل تصدير البيانات");
  }
};
