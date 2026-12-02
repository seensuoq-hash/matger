import React, { useState, useRef, useCallback, KeyboardEvent } from "react";
import { cn } from "@/lib/utils";
import { ChevronUp, ChevronDown, ChevronsUpDown } from "lucide-react";
import type { GridColumn, AdminDataGridProps } from "./admin-data-grid/types";
import { SkeletonRow } from "./admin-data-grid/Skeletons";
import { EmptyState } from "./admin-data-grid/EmptyState";
import { MobileCards } from "./admin-data-grid/MobileCards";
import { useGridSort } from "./admin-data-grid/useGridSort";

export type { GridColumn, AdminDataGridProps };

const alignClass = (col: GridColumn) =>
  col.align === "left"
    ? "text-left"
    : col.align === "center"
    ? "text-center"
    : "text-right";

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
  const { sortKey, sortDir, handleSort, sortedData } = useGridSort(data, columns);
  const [focusedRow, setFocusedRow] = useState<number | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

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

  const emptyBlock = (
    <EmptyState message={emptyMessage} description={emptyDescription} />
  );

  return (
    <>
    {mobileCard && (
      <MobileCards
        data={sortedData}
        rowKey={rowKey}
        loading={loading}
        emptyBlock={emptyBlock}
        onRowClick={onRowClick}
        rowClassName={rowClassName}
        mobileCard={mobileCard}
      />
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
              <td colSpan={columns.length}>{emptyBlock}</td>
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
