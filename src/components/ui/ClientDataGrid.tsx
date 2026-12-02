import React, { useState, useRef, useCallback, KeyboardEvent, useMemo } from "react";
import { cn } from "@/lib/utils";
import { ChevronUp, ChevronDown, ChevronsUpDown } from "lucide-react";
import type { ClientGridColumn, ClientDataGridProps } from "./client-data-grid/types";
import { exportGridToCSV } from "./client-data-grid/exportCsv";
import { SkeletonRow } from "./client-data-grid/SkeletonRow";
import { GridToolbar } from "./client-data-grid/GridToolbar";

export type { ClientGridColumn, ClientDataGridProps };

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

  const handleExportCSV = () => exportGridToCSV(columns, sortedData, exportFileName);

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
        <GridToolbar
          title={title}
          subtitle={subtitle}
          searchable={searchable}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          searchPlaceholder={searchPlaceholder}
          toolbarExtra={toolbarExtra}
          enableExport={enableExport}
          onExport={handleExportCSV}
          isFullscreen={isFullscreen}
          onToggleFullscreen={() => setIsFullscreen((prev) => !prev)}
        />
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
