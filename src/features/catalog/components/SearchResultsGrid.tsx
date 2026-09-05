import React, { useMemo } from "react";
import { Loader2 } from "lucide-react";
import AdminEmptyState from "@/features/admin/components/AdminEmptyState";
import ClientDataGrid from "@/components/ui/ClientDataGrid";
import { getSearchGridColumns } from "./searchGridColumns";
import { SearchResultCardView } from "./SearchResultCardView";
import { SearchResultListView } from "./SearchResultListView";

interface SearchResultsGridProps {
  isLoading: boolean;
  filtered: any[];
  viewMode: "grid" | "list" | "table";
  query: string;
  onNavigate: (path: string) => void;
  onAddToCart?: (item: any, e?: React.MouseEvent) => void;
}

export const SearchResultsGrid: React.FC<SearchResultsGridProps> = ({
  isLoading,
  filtered,
  viewMode,
  query,
  onNavigate,
  onAddToCart,
}) => {
  const gridColumns = useMemo(
    () => getSearchGridColumns({ onNavigate, onAddToCart }),
    [onNavigate, onAddToCart]
  );

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (filtered.length === 0) {
    return (
      <AdminEmptyState
        title="لا توجد نتائج مطابقة"
        description="جرب كلمات بحث مختلفة أو قم بإلغاء بعض الفلاتر"
      />
    );
  }

  if (viewMode === "grid") {
    return <SearchResultCardView items={filtered} onNavigate={onNavigate} />;
  }

  if (viewMode === "table") {
    return (
      <div className="px-4 md:px-0 pb-6" dir="rtl">
        <ClientDataGrid
          title="جدول مواصفات وأسعار قطع الغيار"
          subtitle={`تم العثور على ${filtered.length} قطعة مطابقة — جدول إكسل تفاعلي مع إمكانية الترتيب وتصدير الكتالوج`}
          columns={gridColumns}
          data={filtered}
          rowKey={(item) => item.id}
          searchable={false}
          enableExport={true}
          exportFileName={`كتالوج_قطع_الغيار_${query || "بحث"}_${new Date()
            .toISOString()
            .slice(0, 10)}`}
          compact={true}
          onRowClick={(item) => onNavigate(`/product/${item.id}`)}
        />
      </div>
    );
  }

  return <SearchResultListView items={filtered} onNavigate={onNavigate} />;
};

export default SearchResultsGrid;
