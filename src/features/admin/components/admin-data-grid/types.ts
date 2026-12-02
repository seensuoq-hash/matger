import { ReactNode } from "react";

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
