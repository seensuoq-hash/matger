import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { MobileCardSkeleton } from "./Skeletons";
import { EmptyState } from "./EmptyState";

interface MobileCardsProps<T> {
  data: T[];
  rowKey: (row: T) => string | number;
  loading: boolean;
  emptyBlock: ReactNode;
  onRowClick?: (row: T) => void;
  rowClassName?: (row: T, idx: number) => string;
  mobileCard: (row: T, rowIdx: number) => ReactNode;
}

export function MobileCards<T>({
  data,
  rowKey,
  loading,
  emptyBlock,
  onRowClick,
  rowClassName,
  mobileCard,
}: MobileCardsProps<T>) {
  return (
    <div className="md:hidden space-y-2.5">
      {loading ? (
        <MobileCardSkeleton />
      ) : data.length === 0 ? (
        <div className="rounded-lg border border-border/60 bg-card">{emptyBlock}</div>
      ) : (
        data.map((row, ri) => (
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
  );
}

export { EmptyState };
