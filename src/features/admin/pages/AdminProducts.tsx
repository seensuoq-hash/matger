import AdminTablePagination from "../components/AdminTablePagination";
import AdminLayout from "../components/AdminLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Plus } from "lucide-react";
import ProductFormDialog from "../components/products/ProductFormDialog";
import ProductsTable from "../components/products/ProductsTable";
import ProductStatsCards from "../components/products/ProductStatsCards";
import ProductDeleteDialog from "../components/products/ProductDeleteDialog";
import { ProductFilterBar } from "../components/products/ProductFilterBar";
import { useAdminProducts } from "../hooks/useAdminProducts";

const AdminProducts = () => {
  const {
    isLoading,
    productsList,
    inStockCount,
    lowStockCount,
    search,
    setSearch,
    category,
    setCategory,
    dialogOpen,
    setDialogOpen,
    editingProduct,
    deleteTarget,
    setDeleteTarget,
    saving,
    deleting,
    form,
    setForm,
    errors,
    pagination,
    handleOpenAdd,
    handleOpenEdit,
    handleSave,
    handleDelete,
  } = useAdminProducts();

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="space-y-3">
          <Skeleton className="h-8 w-48" />
          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-20" />
            ))}
          </div>
          <Skeleton className="h-64" />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h1 className="text-lg font-bold text-foreground">إدارة المنتجات</h1>
            <p className="text-[11px] text-muted-foreground">
              {productsList.length} منتج • {lowStockCount} نفد مخزونه
            </p>
          </div>
          <Button size="sm" className="gap-1 h-7 text-[11px]" onClick={handleOpenAdd}>
            <Plus className="h-3.5 w-3.5" /> إضافة منتج
          </Button>
        </div>

        {/* Search & Category Filter */}
        <ProductFilterBar
          search={search}
          onSearchChange={setSearch}
          category={category}
          onCategoryChange={setCategory}
        />

        {/* Product Stats */}
        <ProductStatsCards
          totalCount={productsList.length}
          inStockCount={inStockCount}
          lowStockCount={lowStockCount}
        />

        {/* Products Table */}
        <Card>
          <CardContent className="p-0">
            <ProductsTable products={pagination.paginatedItems} onEdit={handleOpenEdit} onDelete={setDeleteTarget} />
          </CardContent>
          <AdminTablePagination {...pagination} />
        </Card>

        {/* Add/Edit Product Dialog */}
        <ProductFormDialog
          open={dialogOpen}
          onOpenChange={(open) => !saving && setDialogOpen(open)}
          form={form}
          setForm={setForm}
          errors={errors}
          isEditing={!!editingProduct}
          onSave={handleSave}
          saving={saving}
        />

        {/* Delete Confirmation */}
        <ProductDeleteDialog
          deleteTarget={deleteTarget}
          deleting={deleting}
          onClose={() => setDeleteTarget(null)}
          onConfirm={handleDelete}
        />
      </div>
    </AdminLayout>
  );
};

export default AdminProducts;
