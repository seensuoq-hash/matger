import React, { useState, useRef, useCallback, ReactNode, KeyboardEvent, useMemo } from "react";
import { cn } from "@/lib/utils";
import {
  ChevronUp,
  ChevronDown,
  ChevronsUpDown,
  Download,
  Search,
  Maximize2,
  Minimize2,
  Table as TableIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

// ─── Types ─────────────────────────────────────────────────────────────────────
export interface ClientGridColumn<T = any> {
  key: string;
  header: ReactNode;
  cell: (row: T, rowIdx: number) => ReactNode;
  width?: string;
  align?: "right" | "left" | "center";
  sortable?: boolean;
  className?: string;
  exportValue?: (row: T) => string | number;
}

export interface ClientDataGridProps<T = any> {
  columns: ClientGridColumn<T>[];
  data: T[];
  rowKey: (row: T) => string | number;
  title?: string;
  subtitle?: string;
  emptyMessage?: string;
  emptyDescription?: string;
  onRowClick?: (row: T) => void;
  rowClassName?: (row: T, idx: number) => string;
  scrollable?: boolean;
  maxHeight?: string;
  loading?: boolean;
  searchable?: boolean;
  searchPlaceholder?: string;
  searchFilter?: (row: T, term: string) => boolean;
  enableExport?: boolean;
  exportFileName?: string;
  showToolbar?: boolean;
  toolbarExtra?: ReactNode;
  footerContent?: ReactNode;
  compact?: boolean;
}

// ─── Skeleton row ──────────────────────────────────────────────────────────────
const SkeletonRow = ({ colCount }: { colCount: number }) => (
  <>
    {Array.from({ length: 5 }).map((_, i) => (
      <tr key={i} className="border-b border-border/50">
        {Array.from({ length: colCount }).map((_, j) => (
          <td key={j} className="px-3.5 py-3 border-r border-border/30 last:border-r-0">
            <div
              className="h-4 rounded bg-muted/60 animate-pulse"
              style={{ width: `${60 + ((j * 17 + i * 11) % 35)}%` }}
            />
          </td>
        ))}
      </tr>
    ))}
  </>
);

// ─── Main Component ────────────────────────────────────────────────────────────
export function ClientDataGrid<T = any>({
  columns,
  data,
  rowKey,
  title,
  subtitle,
  emptyMessage = "لا توجد بيانات متاحة",
  emptyDescription = "لم يتم العثور على أي عناصر مطابقة في الجدول",
  onRowClick,
  rowClassName,
  scrollable = true,
  maxHeight,
  loading = false,
  searchable = false,
  searchPlaceholder = "بحث سريع في الجدول...",
  searchFilter,
  enableExport = true,
  exportFileName = "بيانات_الجدول",
  showToolbar = false,
  toolbarExtra,
  footerContent,
  compact = false,
}: ClientDataGridProps<T>) {
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [searchTerm, setSearchTerm] = useState("");
  const [focusedRow, setFocusedRow] = useState<number | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);

  // Sorting handler
  const handleSort = useCallback((key: string) => {
    setSortKey((prev) => {
      if (prev === key) {
        setSortDir((d) => (d === "asc" ? "desc" : "asc"));
        return key;
      }
      setSortDir("asc");
      return key;
    });
  }, []);

  // Keyboard navigation across rows (Excel feel)
  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLTableRowElement>, rowIdx: number) => {
      const rows = gridRef.current?.querySelectorAll<HTMLTableRowElement>("tbody tr[role='row']");
      if (!rows || rows.length === 0) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        rows[rowIdx + 1]?.focus();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        rows[rowIdx - 1]?.focus();
      } else if (e.key === "Home") {
        e.preventDefault();
        rows[0]?.focus();
      } else if (e.key === "End") {
        e.preventDefault();
        rows[rows.length - 1]?.focus();
      } else if ((e.key === "Enter" || e.key === " ") && onRowClick) {
        e.preventDefault();
        onRowClick(data[rowIdx]);
      }
    },
    [data, onRowClick]
  );

  // Filter by search term
  const filteredData = useMemo(() => {
    if (!searchTerm.trim()) return data;
    const term = searchTerm.toLowerCase().trim();
    if (searchFilter) {
      return data.filter((row) => searchFilter(row, term));
    }
    return data.filter((row: any) =>
      Object.values(row).some((val) =>
        String(val ?? "").toLowerCase().includes(term)
      )
    );
  }, [data, searchTerm, searchFilter]);

  // Sort filtered data
  const sortedData = useMemo(() => {
    if (!sortKey) return filteredData;
    const col = columns.find((c) => c.key === sortKey);
    if (!col?.sortable) return filteredData;

    return [...filteredData].sort((a: any, b: any) => {
      const va = a[sortKey] ?? "";
      const vb = b[sortKey] ?? "";
      const cmp = String(va).localeCompare(String(vb), "ar", { numeric: true });
      return sortDir === "asc" ? cmp : -cmp;
    });
  }, [filteredData, sortKey, sortDir, columns]);

  // Export to CSV with UTF-8 BOM for Microsoft Excel compatibility
  const handleExportCSV = () => {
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
  };

  const alignClass = (col: ClientGridColumn) =>
    col.align === "left"
      ? "text-left"
      : col.align === "center"
      ? "text-center"
      : "text-right";

  return (
    <div
      className={cn(
        "w-full bg-card rounded-2xl border border-border/80 shadow-sm overflow-hidden flex flex-col transition-all",
        isFullscreen && "fixed inset-4 z-50 shadow-2xl rounded-2xl max-w-none max-h-none h-[calc(100vh-2rem)]"
      )}
      dir="rtl"
    >
      {/* ── Optional Toolbar / Title Header ────────────────────────────── */}
      {(title || searchable || enableExport || showToolbar || toolbarExtra) && (
        <div className="p-3.5 sm:p-4 border-b border-border/70 bg-muted/25 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {title && (
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
                <TableIcon className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-bold text-foreground leading-snug">
                  {title}
                </h3>
                {subtitle && (
                  <p className="text-[11px] text-muted-foreground">{subtitle}</p>
                )}
              </div>
            </div>
          )}

          <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap mr-auto sm:mr-0">
            {searchable && (
              <div className="relative w-full sm:w-64">
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder={searchPlaceholder}
                  className="w-full h-8.5 rounded-lg bg-background border border-border/80 pr-8 pl-3 text-xs outline-none focus:border-primary transition-colors"
                />
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm("")}
                    className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground text-xs"
                  >
                    ×
                  </button>
                )}
              </div>
            )}

            {toolbarExtra}

            {enableExport && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleExportCSV}
                className="h-8.5 text-xs font-semibold gap-1.5 border-border hover:bg-background hover:text-primary"
                title="تصدير بصيغة إكسل"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">تصدير إكسل</span>
              </Button>
            )}

            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsFullscreen((prev) => !prev)}
              className="h-8.5 w-8.5 p-0 text-muted-foreground hover:text-foreground"
              title={isFullscreen ? "تصغير" : "ملء الشاشة"}
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </Button>
          </div>
        </div>
      )}

      {/* ── Table Container ────────────────────────────────────────────── */}
      <div
        ref={gridRef}
        className={cn(
          "w-full flex-1",
          scrollable && "overflow-x-auto",
          (maxHeight || isFullscreen) && "overflow-y-auto"
        )}
        style={!isFullscreen && maxHeight ? { maxHeight } : undefined}
      >
        <table
          role="grid"
          aria-label="جدول البيانات"
          className="w-full border-collapse text-xs sm:text-sm select-text"
        >
          {/* ── Table Head: Dark Excel Professional Ribbon ── */}
          <thead className="sticky top-0 z-10">
            <tr className="bg-[#111827] text-slate-100 border-b-2 border-primary/50 shadow-sm">
              {columns.map((col) => (
                <th
                  key={col.key}
                  scope="col"
                  onClick={() => col.sortable && handleSort(col.key)}
                  aria-sort={
                    sortKey === col.key
                      ? sortDir === "asc"
                        ? "ascending"
                        : "descending"
                      : col.sortable
                      ? "none"
                      : undefined
                  }
                  className={cn(
                    "px-3 sm:px-4 font-bold tracking-wide select-none whitespace-nowrap",
                    compact ? "py-2 text-[11px]" : "py-3 text-xs",
                    "border-r border-white/10 last:border-r-0",
                    "text-slate-100/90",
                    alignClass(col),
                    col.sortable && "cursor-pointer hover:bg-white/[0.08] transition-colors",
                    col.width,
                    col.className
                  )}
                >
                  <span className="inline-flex items-center gap-1.5">
                    {col.header}
                    {col.sortable && (
                      <span className="opacity-60 text-slate-300">
                        {sortKey === col.key ? (
                          sortDir === "asc" ? (
                            <ChevronUp className="w-3.5 h-3.5 text-primary" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5 text-primary" />
                          )
                        ) : (
                          <ChevronsUpDown className="w-3.5 h-3.5" />
                        )}
                      </span>
                    )}
                  </span>
                </th>
              ))}
            </tr>
          </thead>

          {/* ── Table Body: Excel Lines & Shading ── */}
          <tbody>
            {loading ? (
              <SkeletonRow colCount={columns.length} />
            ) : sortedData.length === 0 ? (
              <tr>
                <td colSpan={columns.length}>
                  <div className="flex flex-col items-center justify-center py-16 px-4 gap-3 text-center">
                    <div className="w-14 h-14 rounded-2xl bg-muted/40 border border-border/60 flex items-center justify-center text-2xl shadow-inner">
                      📊
                    </div>
                    <p className="font-bold text-sm text-foreground">{emptyMessage}</p>
                    <p className="text-xs text-muted-foreground max-w-sm">{emptyDescription}</p>
                  </div>
                </td>
              </tr>
            ) : (
              sortedData.map((row, ri) => (
                <tr
                  key={rowKey(row)}
                  role="row"
                  tabIndex={0}
                  onClick={() => onRowClick?.(row)}
                  onKeyDown={(e) => handleKeyDown(e, ri)}
                  onFocus={() => setFocusedRow(ri)}
                  onBlur={() => setFocusedRow(null)}
                  aria-rowindex={ri + 2}
                  className={cn(
                    "group border-b border-border/60 outline-none transition-all duration-75",
                    ri % 2 === 0
                      ? "bg-background"
                      : "bg-muted/15 dark:bg-slate-800/15",
                    onRowClick && "cursor-pointer",
                    "hover:bg-primary/[0.05] hover:border-primary/30",
                    focusedRow === ri &&
                      "ring-2 ring-primary/60 ring-inset bg-primary/[0.06]",
                    rowClassName?.(row, ri)
                  )}
                >
                  {columns.map((col, ci) => (
                    <td
                      key={col.key}
                      role="gridcell"
                      aria-colindex={ci + 1}
                      className={cn(
                        "align-middle font-normal text-foreground/90",
                        compact ? "px-2.5 py-2 text-[11px]" : "px-3.5 py-2.5 text-xs sm:text-[13px]",
                        "border-r border-border/50 last:border-r-0",
                        "group-hover:border-primary/20",
                        alignClass(col),
                        col.className
                      )}
                    >
                      {col.cell(row, ri)}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* ── Table Status / Summary Footer ───────────────────────────────── */}
      <div className="px-4 py-2.5 bg-muted/20 border-t border-border/70 flex items-center justify-between text-[11px] text-muted-foreground">
        <div className="flex items-center gap-3">
          <span>
            إجمالي السجلات: <strong className="text-foreground font-mono">{sortedData.length}</strong>
            {filteredData.length !== data.length && (
              <span className="mr-1 text-[10px] text-primary">
                (تمت التصفية من {data.length})
              </span>
            )}
          </span>
          <span className="hidden md:inline-block text-border">•</span>
          <span className="hidden md:inline-block text-[10px] text-muted-foreground/75">
            استخدم الأسهم &uarr; &darr; للتنقل بين الصفوف، واضغط Enter للتفاصيل
          </span>
        </div>

        {footerContent && <div>{footerContent}</div>}
      </div>
    </div>
  );
}

export default ClientDataGrid;
