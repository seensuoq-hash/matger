import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { useProducts, useCategories } from "@/hooks/useSupabaseQuery";
import { mapDbProduct } from "@/lib/productMapper";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";
import { priceRanges } from "../components/searchTypes";

export const useCatalogSearch = () => {
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const initialCategory = searchParams.get("category") || "";

  const { data: dbProducts, isLoading } = useProducts();
  const { data: dbCategories } = useCategories();
  const { addItem } = useCart();
  const products = useMemo(() => (dbProducts || []).map(mapDbProduct), [dbProducts]);
  const categories = (dbCategories || []).filter((c: any) => c.parent_id === null && c.active);

  const [query, setQuery] = useState(initialQuery);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedPrice, setSelectedPrice] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState("relevance");
  const [viewMode, setViewMode] = useState<"grid" | "list" | "table">("grid");
  const [inStockOnly, setInStockOnly] = useState(false);

  const handleAddToCart = (item: any, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    addItem({
      ...item,
      image: item.image,
      oem: item.oem || "",
      category: item.category,
      reviews: item.reviews,
      inStock: item.inStock,
      compat: item.compat || [],
    });
    toast.success(`تمت إضافة "${item.name}" إلى السلة`);
  };

  const filtered = useMemo(() => {
    let result = [...products];
    if (query) {
      const q = query.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.oem.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q)
      );
    }
    if (selectedCategory) {
      const cat = categories.find((c: any) => c.id === selectedCategory);
      const catName = cat?.name;
      result = result.filter((p) => p.category === catName || p.category_id === selectedCategory);
    }
    if (selectedPrice !== null) {
      const range = priceRanges[selectedPrice];
      result = result.filter((p) => p.price >= range.min && p.price <= range.max);
    }
    if (inStockOnly) result = result.filter((p) => p.inStock);
    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
    }
    return result;
  }, [products, query, selectedCategory, selectedPrice, sortBy, inStockOnly, categories]);

  const activeFilters = [selectedCategory, selectedPrice !== null, inStockOnly].filter(Boolean).length;

  const handleResetFilters = () => {
    setSelectedCategory("");
    setSelectedPrice(null);
    setInStockOnly(false);
  };

  return {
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
  };
};
