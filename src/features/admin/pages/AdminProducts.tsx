import { useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";
import { usePagination } from "@/hooks/usePagination";
import AdminTablePagination from "../components/AdminTablePagination";
import AdminLayout from "../components/AdminLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Plus, Search, Package, AlertTriangle, Eye } from "lucide-react";
import { products as initialProducts, Product } from "@/data/products";
import { toast } from "sonner";
import { ProductForm, emptyProductForm, categoryOptions } from "../components/products/ProductTypes";
import ProductFormDialog from "../components/products/ProductFormDialog";
import ProductsTable from "../components/products/ProductsTable";

const AdminProducts = () => {
  const [productsList, setProductsList] = useState<Product[]>(initialProducts);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("الكل");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);
  const [form, setForm] = useState<ProductForm>(emptyProductForm);
  const [errors, setErrors] = useState<Partial<Record<keyof ProductForm, string>>>({});

  const debouncedSearch = useDebounce(search, 300);
  const filtered = productsList.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(debouncedSearch.toLowerCase()) || p.sku.includes(debouncedSearch);
    const matchCat = category === "الكل" || p.category === category;
    return matchSearch && matchCat;
  });
  const pagination = usePagination(filtered, { pageSize: 8 });
  const lowStock = productsList.filter((p) => !p.inStock).length;

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof ProductForm, string>> = {};
    if (!form.name.trim()) newErrors.name = "اسم المنتج مطلوب";
    if (!form.sku.trim()) newErrors.sku = "رقم القطعة مطلوب";
    if (!form.price || parseFloat(form.price) <= 0) newErrors.price = "السعر مطلوب";
    if (!form.category) newErrors.category = "الفئة مطلوبة";
    if (!form.brand.trim()) newErrors.brand = "الماركة مطلوبة";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleOpenAdd = () => { setEditingProduct(null); setForm(emptyProductForm); setErrors({}); setDialogOpen(true); };

  const handleOpenEdit = (product: Product) => {
    setEditingProduct(product);
    setForm({ name: product.name, sku: product.sku, price: product.price.toString(), oldPrice: product.oldPrice?.toString() || "", category: product.category, brand: product.brand, oem: product.oem, compat: product.compat.join("\n"), inStock: product.inStock });
    setErrors({}); setDialogOpen(true);
  };

  const handleSave = () => {
    if (!validateForm()) return;
    const productData: Product = {
      id: editingProduct?.id || `prod-${Date.now()}`, name: form.name.trim(), sku: form.sku.trim(),
      price: parseFloat(form.price), oldPrice: form.oldPrice ? parseFloat(form.oldPrice) : undefined,
      discount: form.oldPrice ? Math.round(((parseFloat(form.oldPrice) - parseFloat(form.price)) / parseFloat(form.oldPrice)) * 100) : undefined,
      category: form.category, brand: form.brand.trim(), oem: form.oem.trim(),
      compat: form.compat.split("\n").filter(Boolean), inStock: form.inStock,
      rating: editingProduct?.rating || 0, reviews: editingProduct?.reviews || 0, image: editingProduct?.image || "/placeholder.svg",
    };
    if (editingProduct) {
      setProductsList(prev => prev.map(p => p.id === editingProduct.id ? productData : p));
      toast.success("تم تحديث المنتج بنجاح");
    } else {
      setProductsList(prev => [productData, ...prev]);
      toast.success("تم إضافة المنتج بنجاح");
    }
    setDialogOpen(false);
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    setProductsList(prev => prev.filter(p => p.id !== deleteTarget.id));
    toast.success(`تم حذف "${deleteTarget.name}"`);
    setDeleteTarget(null);
  };

  return (
    <AdminLayout>
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h1 className="text-lg font-bold text-foreground">إدارة المنتجات</h1>
            <p className="text-[11px] text-muted-foreground">{productsList.length} منتج • {lowStock} نفد مخزونه</p>
          </div>
          <Button size="sm" className="gap-1 h-7 text-[11px]" onClick={handleOpenAdd}><Plus className="h-3.5 w-3.5" /> إضافة منتج</Button>
        </div>

        <Card><CardContent className="p-2">
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <Search className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
              <Input placeholder="بحث بالاسم أو SKU..." value={search} onChange={(e) => setSearch(e.target.value)} className="pr-8 h-8 text-xs" />
            </div>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="w-full sm:w-32 h-8 text-xs"><SelectValue /></SelectTrigger>
              <SelectContent>{categoryOptions.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
            </Select>
          </div>
        </CardContent></Card>

        <div className="grid grid-cols-3 gap-2">
          <Card><CardContent className="p-2 text-center"><Package className="h-4 w-4 text-primary mx-auto mb-0.5" /><p className="text-base font-bold text-foreground">{productsList.length}</p><p className="text-[9px] text-muted-foreground">إجمالي المنتجات</p></CardContent></Card>
          <Card><CardContent className="p-2 text-center"><Eye className="h-4 w-4 text-primary mx-auto mb-0.5" /><p className="text-base font-bold text-foreground">{productsList.filter(p => p.inStock).length}</p><p className="text-[9px] text-muted-foreground">متوفر</p></CardContent></Card>
          <Card><CardContent className="p-2 text-center"><AlertTriangle className="h-4 w-4 text-destructive mx-auto mb-0.5" /><p className="text-base font-bold text-foreground">{lowStock}</p><p className="text-[9px] text-muted-foreground">نفد المخزون</p></CardContent></Card>
        </div>

        <Card>
          <CardContent className="p-0">
            <ProductsTable products={pagination.paginatedItems} onEdit={handleOpenEdit} onDelete={setDeleteTarget} />
          </CardContent>
          <AdminTablePagination {...pagination} />
        </Card>

        <ProductFormDialog open={dialogOpen} onOpenChange={setDialogOpen} form={form} setForm={setForm} errors={errors} isEditing={!!editingProduct} onSave={handleSave} />

        <AlertDialog open={!!deleteTarget} onOpenChange={() => setDeleteTarget(null)}>
          <AlertDialogContent dir="rtl">
            <AlertDialogHeader>
              <AlertDialogTitle className="text-sm">تأكيد الحذف</AlertDialogTitle>
              <AlertDialogDescription className="text-xs">هل أنت متأكد من حذف "{deleteTarget?.name}"؟</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter className="flex-row-reverse gap-2">
              <AlertDialogCancel className="h-8 text-xs">إلغاء</AlertDialogCancel>
              <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90 h-8 text-xs">حذف</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </AdminLayout>
  );
};

export default AdminProducts;
