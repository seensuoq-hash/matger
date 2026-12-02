import { ReactNode } from "react";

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
