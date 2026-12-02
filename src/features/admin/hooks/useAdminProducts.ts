import { useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";
import { usePagination } from "@/hooks/usePagination";
import { toast } from "sonner";
import { ProductForm, emptyProductForm } from "../components/products/ProductTypes";
import { useProducts, useInsertMutation, useUpdateMutation, useDeleteMutation, logActivity } from "@/hooks/useSupabaseQuery";
import { uploadToStorage } from "@/lib/storage";
import type { Product } from "@/data/products";

export const useAdminProducts = () => {
  const { data: dbProducts, isLoading } = useProducts();
  const insertProduct = useInsertMutation("products", { successMessage: "تم إضافة المنتج بنجاح" });
  const updateProduct = useUpdateMutation("products", { successMessage: "تم تحديث المنتج بنجاح" });
  const deleteProduct = useDeleteMutation("products", { successMessage: "تم حذف المنتج" });

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("الكل");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);
  const [deleteTarget, setDeleteTarget] = useState<any>(null);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [form, setForm] = useState<ProductForm>(emptyProductForm);
  const [errors, setErrors] = useState<Partial<Record<keyof ProductForm, string>>>({});

  const debouncedSearch = useDebounce(search, 300);

  // Map DB products to the Product interface used by ProductsTable
  const productsList: Product[] = (dbProducts || []).map((p) => ({
    id: p.id,
    name: p.name,
    sku: p.sku,
    oem: p.oem || "",
    brand: p.brand,
    category: p.category,
    price: Number(p.price),
    oldPrice: p.old_price ? Number(p.old_price) : undefined,
    discount: p.discount || undefined,
    rating: Number(p.rating),
    reviews: p.reviews_count,
    image: p.image_url || "/placeholder.svg",
    extraImages: p.extra_images || [],
    compat: p.compat || [],
    inStock: p.in_stock,
  }));

  const filtered = productsList.filter((p) => {
    const term = debouncedSearch.toLowerCase();
    const matchSearch = p.name.toLowerCase().includes(term) || p.sku.toLowerCase().includes(term);
    const matchCat = category === "الكل" || p.category === category;
    return matchSearch && matchCat;
  });
  const pagination = usePagination(filtered, { pageSize: 8 });
  const inStockCount = productsList.filter((p) => p.inStock).length;
  const lowStockCount = productsList.filter((p) => !p.inStock).length;

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof ProductForm, string>> = {};
    if (!form.name.trim()) newErrors.name = "اسم المنتج مطلوب";
    if (!form.sku.trim()) newErrors.sku = "رقم القطعة (SKU) مطلوب";
    if (!form.price || parseFloat(form.price) <= 0) newErrors.price = "السعر مطلوب";
    if (!form.category) newErrors.category = "الفئة مطلوبة";
    if (!form.brand.trim()) newErrors.brand = "الماركة مطلوبة";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setForm(emptyProductForm);
    setErrors({});
    setDialogOpen(true);
  };

  const handleOpenEdit = (product: Product) => {
    setEditingProduct(product);
    setForm({
      name: product.name,
      sku: product.sku,
      price: product.price.toString(),
      oldPrice: product.oldPrice?.toString() || "",
      category: product.category,
      brand: product.brand,
      oem: product.oem,
      compat: product.compat.join("\n"),
      inStock: product.inStock,
      image: product.image || "",
      imageFile: null,
      extraImages: product.extraImages || [],
      extraFiles: [],
    });
    setErrors({});
    setDialogOpen(true);
  };

  const handleSave = async () => {
    if (!validateForm()) return;

    setSaving(true);
    try {
      const oldP = form.oldPrice ? parseFloat(form.oldPrice) : null;
      const price = parseFloat(form.price);

      let imageUrl = form.image || editingProduct?.image || "/placeholder.svg";
      if (form.imageFile) {
        toast.info("جارِ رفع صورة المنتج إلى السحابة...");
        imageUrl = await uploadToStorage("product-images", form.imageFile, "products");
      }

      const extraUploaded: string[] = [];
      for (const f of form.extraFiles) {
        extraUploaded.push(await uploadToStorage("product-images", f, "products"));
      }
      const extra_images = [...form.extraImages, ...extraUploaded];

      const compat = form.compat
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean);

      const row = {
        name: form.name.trim(),
        sku: form.sku.trim(),
        price,
        old_price: oldP,
        discount: oldP ? Math.round(((oldP - price) / oldP) * 100) : null,
        category: form.category,
        brand: form.brand.trim(),
        oem: form.oem.trim(),
        compat,
        in_stock: form.inStock,
        image_url: imageUrl,
        extra_images,
      };

      if (editingProduct) {
        await updateProduct.mutateAsync({ id: editingProduct.id, ...row });
        await logActivity("تعديل منتج", "المنتجات", `تم تحديث ${form.name}`);
      } else {
        await insertProduct.mutateAsync(row as any);
        await logActivity("إضافة منتج", "المنتجات", `تم إضافة ${form.name}`);
      }
      setDialogOpen(false);
    } catch (err) {
      const message = err instanceof Error ? err.message : "حدث خطأ أثناء حفظ المنتج";
      toast.error(message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteProduct.mutateAsync(deleteTarget.id);
      await logActivity("حذف منتج", "المنتجات", `تم حذف ${deleteTarget.name}`);
      setDeleteTarget(null);
    } catch (err) {
      const message = err instanceof Error ? err.message : "فشل حذف المنتج";
      toast.error(message);
    } finally {
      setDeleting(false);
    }
  };

  return {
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
  };
};
