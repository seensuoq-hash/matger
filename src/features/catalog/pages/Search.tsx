import React from "react";
import { X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import SearchFilters from "../components/SearchFilters";
import SearchResultsGrid from "../components/SearchResultsGrid";
import { SearchHeaderBar } from "../components/SearchHeaderBar";
import { useCatalogSearch } from "../hooks/useCatalogSearch";

const Search: React.FC = () => {
  const navigate = useNavigate();
  const {
    query,
    setQuery,
    showFilters,
    setShowFilters,
    selectedCategory,
    setSelectedCategory,
    selectedPrice,
    setSelectedPrice,
    sortBy,
    setSortBy,
    viewMode,
    setViewMode,
    inStockOnly,
    setInStockOnly,
    categories,
    products,
    filtered,
    activeFilters,
    handleResetFilters,
    handleAddToCart,
    isLoading,
  } = useCatalogSearch();

  return (
    <AppLayout>
      <SearchHeaderBar
        query={query}
        onQueryChange={setQuery}
        filteredCount={filtered.length}
        showFilters={showFilters}
        onToggleFilters={() => setShowFilters(!showFilters)}
        activeFiltersCount={activeFilters}
        sortBy={sortBy}
        onSortByChange={setSortBy}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        navigate={navigate}
      />

      {/* Main Content Layout */}
      <div className="md:grid md:grid-cols-12 md:gap-8 items-start" dir="rtl">
        {/* Desktop Sidebar Filters */}
        <div className="hidden md:block md:col-span-3 space-y-6 sticky top-24">
          <SearchFilters
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            selectedPrice={selectedPrice}
            onSelectPrice={setSelectedPrice}
            inStockOnly={inStockOnly}
            onToggleInStock={() => setInStockOnly(!inStockOnly)}
            activeFiltersCount={activeFilters}
            onResetFilters={handleResetFilters}
            totalProductsCount={products.length}
            products={products}
          />
        </div>

        {/* Mobile Filter Modal */}
        {showFilters && (
          <div className="md:hidden fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-end animate-fade-in" dir="rtl">
            <div className="bg-card w-full rounded-t-3xl p-5 max-h-[85vh] overflow-y-auto space-y-5 animate-slide-up border-t border-border">
              <div className="flex items-center justify-between pb-3 border-b border-border">
                <h3 className="text-base font-bold text-foreground">تصفية النتائج</h3>
                <button onClick={() => setShowFilters(false)} className="p-1 rounded-full hover:bg-muted">
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>

              <SearchFilters
                categories={categories}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
                selectedPrice={selectedPrice}
                onSelectPrice={setSelectedPrice}
                inStockOnly={inStockOnly}
                onToggleInStock={() => setInStockOnly(!inStockOnly)}
                activeFiltersCount={activeFilters}
                onResetFilters={handleResetFilters}
                totalProductsCount={products.length}
                products={products}
              />

              <div className="pt-3 border-t border-border">
                <button
                  onClick={() => setShowFilters(false)}
                  className="w-full bg-primary text-primary-foreground font-bold text-sm py-3 rounded-xl shadow-sm"
                >
                  عرض النتائج ({filtered.length})
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Results Column */}
        <div className="md:col-span-9">
          <SearchResultsGrid
            isLoading={isLoading}
            filtered={filtered}
            viewMode={viewMode}
            query={query}
            onNavigate={navigate}
            onAddToCart={handleAddToCart}
          />
        </div>
      </div>
    </AppLayout>
  );
};

export default Search;
