import React from "react";
import { ArrowRight, Search as SearchIcon, SlidersHorizontal, X, Grid3X3, List, Table as TableIcon } from "lucide-react";
import { NavigateFunction } from "react-router-dom";
import { sortOptions } from "./searchTypes";

interface SearchHeaderBarProps {
  query: string;
  onQueryChange: (q: string) => void;
  filteredCount: number;
  showFilters: boolean;
  onToggleFilters: () => void;
  activeFiltersCount: number;
  sortBy: string;
  onSortByChange: (sort: string) => void;
  viewMode: "grid" | "list" | "table";
  onViewModeChange: (mode: "grid" | "list" | "table") => void;
  navigate: NavigateFunction;
}

export const SearchHeaderBar: React.FC<SearchHeaderBarProps> = ({
  query,
  onQueryChange,
  filteredCount,
  showFilters,
  onToggleFilters,
  activeFiltersCount,
  sortBy,
  onSortByChange,
  viewMode,
  onViewModeChange,
  navigate,
}) => {
  return (
    <>
      {/* Mobile Header */}
      <header className="md:hidden bg-primary text-primary-foreground px-4 pb-3 pt-2 sticky top-0 z-10">
        <div className="flex items-center gap-2 mb-2">
          <button onClick={() => navigate(-1)} aria-label="رجوع" className="p-2.5 -m-2.5 flex items-center justify-center active:scale-95 transition-transform shrink-0">
            <ArrowRight className="w-5 h-5" />
          </button>
          <div className="flex-1 relative">
            <SearchIcon className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              className="w-full h-10 rounded-lg bg-card text-card-foreground pr-9 pl-3 text-sm placeholder:text-muted-foreground outline-none"
              placeholder="اسم القطعة، OEM، SKU..."
              dir="rtl"
              autoFocus
            />
            {query && (
              <button onClick={() => onQueryChange("")} className="absolute left-3 top-1/2 -translate-y-1/2">
                <X className="w-4 h-4 text-muted-foreground" />
              </button>
            )}
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={onToggleFilters}
              className={`flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-full transition-all ${
                showFilters ? "bg-primary-foreground text-primary" : "bg-primary-foreground/20 text-primary-foreground"
              }`}
            >
              <SlidersHorizontal className="w-3 h-3" /> فلترة {activeFiltersCount > 0 && `(${activeFiltersCount})`}
            </button>
            <select
              value={sortBy}
              onChange={(e) => onSortByChange(e.target.value)}
              className="text-xs bg-primary-foreground/20 text-primary-foreground px-2 py-1.5 rounded-full outline-none"
              dir="rtl"
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={() => onViewModeChange("grid")}
              className={`p-1.5 rounded-lg ${viewMode === "grid" ? "bg-primary-foreground/30 text-primary-foreground" : "text-primary-foreground/60"}`}
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => onViewModeChange("list")}
              className={`p-1.5 rounded-lg ${viewMode === "list" ? "bg-primary-foreground/30 text-primary-foreground" : "text-primary-foreground/60"}`}
            >
              <List className="w-4 h-4" />
            </button>
            <button
              onClick={() => onViewModeChange("table")}
              className={`p-1.5 rounded-lg ${viewMode === "table" ? "bg-primary-foreground/30 text-primary-foreground" : "text-primary-foreground/60"}`}
            >
              <TableIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Desktop Search Header */}
      <div className="hidden md:block pb-6 mb-6 border-b border-border" dir="rtl">
        <div className="flex items-center justify-between gap-4 mb-4">
          <div>
            <h1 className="text-2xl font-black text-foreground">نتائج البحث والكتالوج</h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              {query ? `نتائج البحث عن "${query}"` : "استعراض كافة قطع الغيار المتوفرة"} ({filteredCount} قطعة)
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 bg-muted p-1 rounded-xl border border-border">
              <button
                onClick={() => onViewModeChange("grid")}
                className={`p-2 rounded-lg transition-all ${viewMode === "grid" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
                title="عرض شبكي"
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => onViewModeChange("list")}
                className={`p-2 rounded-lg transition-all ${viewMode === "list" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
                title="عرض قائمة"
              >
                <List className="w-4 h-4" />
              </button>
              <button
                onClick={() => onViewModeChange("table")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${viewMode === "table" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
                title="جدول إكسل تفاعلي"
              >
                <TableIcon className="w-3.5 h-3.5 text-primary" />
                <span>جدول تفاعلي</span>
              </button>
            </div>

            <select
              value={sortBy}
              onChange={(e) => onSortByChange(e.target.value)}
              className="h-10 bg-card border border-border text-foreground px-3 rounded-xl text-xs font-bold outline-none cursor-pointer"
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  ترتيب: {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="relative max-w-2xl">
          <SearchIcon className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            className="w-full h-11 rounded-xl bg-card border border-border pr-10 pl-4 text-sm placeholder:text-muted-foreground outline-none focus:border-primary transition-colors"
            placeholder="ابحث برقم القطعة OEM، اسم القطعة، الماركة..."
          />
          {query && (
            <button
              onClick={() => onQueryChange("")}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </>
  );
};
