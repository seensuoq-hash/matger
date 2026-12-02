import { ReactNode } from "react";
import { Download, Search, Maximize2, Minimize2, Table as TableIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

interface GridToolbarProps {
  title?: string;
  subtitle?: string;
  searchable: boolean;
  searchTerm: string;
  onSearchChange: (term: string) => void;
  searchPlaceholder: string;
  toolbarExtra?: ReactNode;
  enableExport: boolean;
  onExport: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export function GridToolbar({
  title,
  subtitle,
  searchable,
  searchTerm,
  onSearchChange,
  searchPlaceholder,
  toolbarExtra,
  enableExport,
  onExport,
  isFullscreen,
  onToggleFullscreen,
}: GridToolbarProps) {
  return (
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
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={searchPlaceholder}
              className="w-full h-8.5 rounded-lg bg-background border border-border/80 pr-8 pl-3 text-xs outline-none focus:border-primary transition-colors"
            />
            {searchTerm && (
              <button
                onClick={() => onSearchChange("")}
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
            onClick={onExport}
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
          onClick={onToggleFullscreen}
          className="h-8.5 w-8.5 p-0 text-muted-foreground hover:text-foreground"
          title={isFullscreen ? "تصغير" : "ملء الشاشة"}
        >
          {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
        </Button>
      </div>
    </div>
  );
}
