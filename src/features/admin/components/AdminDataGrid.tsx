import React, { useState, useRef, useCallback, ReactNode, KeyboardEvent } from "react";
import { cn } from "@/lib/utils";
import { ChevronUp, ChevronDown, ChevronsUpDown } from "lucide-react";

// ─── Types ─────────────────────────────────────────────────────────────────────
export interface GridColumn<T = any> {
  key: string;
  header: ReactNode;
  cell: (row: T, rowIdx: number) => ReactNode;
  width?: string;
  align?: "right" | "left" | "center";
  sortable?: boolean;
  className?: string;
}

export interface AdminDataGridProps<T = any> {
  columns: GridColumn<T>[];
  data: T[];
  rowKey: (row: T) => string | number;
  emptyMessage?: string;
  emptyDescription?: string;
  onRowClick?: (row: T) => void;
  rowClassName?: (row: T, idx: number) => string;
  mobileCard?: (row: T, rowIdx: number) => ReactNode;
  scrollable?: boolean;
  maxHeight?: string;
  loading?: boolean;
}

// ─── Skeleton row ──────────────────────────────────────────────────────────────
const SkeletonRow = ({ colCount }: { colCount: number }) => (
  <>
    {Array.from({ length: 6 }).map((_, i) => (
      <tr key={i} className="border-b border-border/50">
        {Array.from({ length: colCount }).map((_, j) => (
          <td key={j} className="px-3 py-3 border-r border-border/30 last:border-r-0">
            <div
              className="h-4 rounded bg-muted/60 animate-pulse"
              style={{ width: `${55 + (j * 13 + i * 7) % 40}%` }}
            />
          </td>
        ))}
      </tr>
    ))}
  </>
);

// ─── Main component ────────────────────────────────────────────────────────────
function AdminDataGrid<T = any>({
  columns,
  data,
  rowKey,
  emptyMessage = "لا توجد بيانات",
  emptyDescription = "لا توجد عناصر مطابقة للبحث أو الفلتر",
  onRowClick,
  rowClassName,
  mobileCard,
  scrollable = true,
  maxHeight,
  loading = false,
}: AdminDataGridProps<T>) {
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [focusedRow, setFocusedRow] = useState<number | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const handleSort = useCallback((key: string) => {
    setSortKey(prev => {
      if (prev === key) {
        setSortDir(d => (d === "asc" ? "desc" : "asc"));
        return key;
      }
      setSortDir("asc");
      return key;
    });
  }, []);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLTableRowElement>, rowIdx: number) => {
      const rows = gridRef.current?.querySelectorAll<HTMLTableRowElement>("tbody tr");
      if (!rows) return;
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

  const sortedData = React.useMemo(() => {
    if (!sortKey) return data;
    const col = columns.find(c => c.key === sortKey);
    if (!col?.sortable) return data;
    return [...data].sort((a: any, b: any) => {
      const va = a[sortKey] ?? "";
      const vb = b[sortKey] ?? "";
      const cmp = String(va).localeCompare(String(vb), "ar", { numeric: true });
      return sortDir === "asc" ? cmp : -cmp;
    });
  }, [data, sortKey, sortDir, columns]);

  const alignClass = (col: GridColumn) =>
    col.align === "left"
      ? "text-left"
      : col.align === "center"
      ? "text-center"
      : "text-right";

  const emptyBlock = (
    <div className="flex flex-col items-center justify-center py-16 gap-3 text-center">
      <div className="w-14 h-14 rounded-2xl bg-muted/30 flex items-center justify-center text-3xl">
        📭
      </div>
      <p className="font-semibold text-sm text-foreground">{emptyMessage}</p>
      <p className="text-xs text-muted-foreground">{emptyDescription}</p>
    </div>
  );

  return (
    <>
    {mobileCard && (
      <div className="md:hidden space-y-2.5">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="rounded-xl border border-border/60 bg-card p-3.5 space-y-2">
              <div className="h-4 rounded bg-muted/60 animate-pulse w-2/3" />
              <div className="h-3 rounded bg-muted/60 animate-pulse w-1/2" />
              <div className="h-3 rounded bg-muted/60 animate-pulse w-1/3" />
            </div>
          ))
        ) : sortedData.length === 0 ? (
          <div className="rounded-lg border border-border/60 bg-card">{emptyBlock}</div>
        ) : (
          sortedData.map((row, ri) => (
            <div
              key={rowKey(row)}
              onClick={() => onRowClick?.(row)}
              className={cn(
                "rounded-xl border border-border/60 bg-card p-3.5 shadow-sm",
                onRowClick && "cursor-pointer active:scale-[0.99] transition-transform",
                rowClassName?.(row, ri)
              )}
            >
              {mobileCard(row, ri)}
            </div>
          ))
        )}
      </div>
    )}
    <div
      ref={gridRef}
      className={cn(
        "w-full rounded-lg overflow-hidden border border-border/60 shadow-sm",
        mobileCard && "hidden md:block",
        scrollable && "overflow-x-auto",
        maxHeight && "overflow-y-auto"
      )}
      style={maxHeight ? { maxHeight } : undefined}
    >
      <table
        role="grid"
        aria-label="جدول بيانات"
        className="w-full border-collapse text-sm"
      >
        {/* ── HEADER ───────────────────────────────────────────────────── */}
        <thead className="sticky top-0 z-10">
          <tr className="bg-[#1e2533] border-b-2 border-primary/40">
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
                  "px-3 py-3 font-bold text-xs tracking-wide select-none whitespace-nowrap",
                  "border-r border-white/[0.08] last:border-r-0",
                  "text-slate-200",
                  alignClass(col),
                  col.sortable && "cursor-pointer hover:bg-white/[0.06] transition-colors",
                  col.width,
                  col.className
                )}
              >
                <span className="inline-flex items-center gap-1.5">
                  {col.header}
                  {col.sortable && (
                    <span className="opacity-50">
                      {sortKey === col.key ? (
                        sortDir === "asc" ? (
                          <ChevronUp className="w-3 h-3" />
                        ) : (
                          <ChevronDown className="w-3 h-3" />
                        )
                      ) : (
                        <ChevronsUpDown className="w-3 h-3" />
                      )}
                    </span>
                  )}
                </span>
              </th>
            ))}
          </tr>
        </thead>

        {/* ── BODY ─────────────────────────────────────────────────────── */}
        <tbody>
          {loading ? (
            <SkeletonRow colCount={columns.length} />
          ) : sortedData.length === 0 ? (
            <tr>
              <td colSpan={columns.length}>
                <div className="flex flex-col items-center justify-center py-16 gap-3 text-center">
                  <div className="w-14 h-14 rounded-2xl bg-muted/30 flex items-center justify-center text-3xl">
                    📭
                  </div>
                  <p className="font-semibold text-sm text-foreground">{emptyMessage}</p>
                  <p className="text-xs text-muted-foreground">{emptyDescription}</p>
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
                  "group border-b border-border/50 outline-none transition-all duration-75",
                  ri % 2 === 0
                    ? "bg-background"
                    : "bg-slate-50/5 dark:bg-slate-800/20",
                  onRowClick && "cursor-pointer",
                  "hover:bg-primary/[0.06] hover:border-primary/20",
                  focusedRow === ri &&
                    "ring-2 ring-primary/50 ring-inset bg-primary/[0.04]",
                  rowClassName?.(row, ri)
                )}
              >
                {columns.map((col, ci) => (
                  <td
                    key={col.key}
                    role="gridcell"
                    aria-colindex={ci + 1}
                    className={cn(
                      "px-3 py-2.5 text-xs align-middle",
                      "border-r border-border/40 last:border-r-0",
                      "group-hover:border-primary/10",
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
    </>
  );
}

export default AdminDataGrid;
