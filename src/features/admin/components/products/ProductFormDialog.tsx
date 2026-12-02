import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Loader2 } from "lucide-react";
import { ProductForm, categoryOptions } from "./ProductTypes";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  form: ProductForm;
  setForm: React.Dispatch<React.SetStateAction<ProductForm>>;
  errors: Partial<Record<keyof ProductForm, string>>;
  isEditing: boolean;
  onSave: () => void;
  saving?: boolean;
}

const ProductFormDialog = ({
  open,
  onOpenChange,
  form,
  setForm,
  errors,
  isEditing,
  onSave,
  saving = false,
}: Props) => (
  <Dialog open={open} onOpenChange={onOpenChange}>
    <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto" dir="rtl">
      <DialogHeader>
        <DialogTitle className="text-sm">{isEditing ? "تعديل المنتج" : "إضافة منتج جديد"}</DialogTitle>
      </DialogHeader>
      <div className="space-y-3 pt-1">
        <div className="grid grid-cols-2 gap-2">
          <div className="space-y-1">
            <Label className="text-[11px]">اسم المنتج</Label>
            <Input
              placeholder="بواجي NGK"
              className="h-8 text-xs"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              disabled={saving}
            />
            {errors.name && <p className="text-[10px] text-destructive">{errors.name}</p>}
          </div>
          <div className="space-y-1">
            <Label className="text-[11px]">رقم القطعة (SKU)</Label>
            <Input
              placeholder="NGK-IR-5"
              className="h-8 text-xs"
              value={form.sku}
              onChange={(e) => setForm((f) => ({ ...f, sku: e.target.value }))}
              disabled={saving}
            />
            {errors.sku && <p className="text-[10px] text-destructive">{errors.sku}</p>}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="space-y-1">
            <Label className="text-[11px]">السعر (ر.س)</Label>
            <Input
              type="number"
              placeholder="90"
              className="h-8 text-xs"
              value={form.price}
              onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
              disabled={saving}
            />
            {errors.price && <p className="text-[10px] text-destructive">{errors.price}</p>}
          </div>
          <div className="space-y-1">
            <Label className="text-[11px]">السعر القديم</Label>
            <Input
              type="number"
              placeholder="120"
              className="h-8 text-xs"
              value={form.oldPrice}
              onChange={(e) => setForm((f) => ({ ...f, oldPrice: e.target.value }))}
              disabled={saving}
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="space-y-1">
            <Label className="text-[11px]">الفئة</Label>
            <Select
              value={form.category}
              onValueChange={(v) => setForm((f) => ({ ...f, category: v }))}
              disabled={saving}
            >
              <SelectTrigger className="h-8 text-xs">
                <SelectValue placeholder="اختر الفئة" />
              </SelectTrigger>
              <SelectContent>
                {categoryOptions.slice(1).map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.category && <p className="text-[10px] text-destructive">{errors.category}</p>}
          </div>
          <div className="space-y-1">
            <Label className="text-[11px]">الماركة</Label>
            <Input
              placeholder="NGK"
              className="h-8 text-xs"
              value={form.brand}
              onChange={(e) => setForm((f) => ({ ...f, brand: e.target.value }))}
              disabled={saving}
            />
            {errors.brand && <p className="text-[10px] text-destructive">{errors.brand}</p>}
          </div>
        </div>
        <div className="space-y-1">
          <Label className="text-[11px]">رقم OEM</Label>
          <Input
            placeholder="94702"
            className="h-8 text-xs"
            value={form.oem}
            onChange={(e) => setForm((f) => ({ ...f, oem: e.target.value }))}
            disabled={saving}
          />
        </div>
        <div className="space-y-1">
          <Label className="text-[11px]">السيارات المتوافقة (واحدة في كل سطر)</Label>
          <Textarea
            placeholder={"تويوتا كامري 2015-2023\nهيونداي سوناتا 2016-2022"}
            className="text-xs"
            rows={2}
            value={form.compat}
            onChange={(e) => setForm((f) => ({ ...f, compat: e.target.value }))}
            disabled={saving}
          />
        </div>
        <div className="space-y-1">
          <Label className="text-[11px]">صورة المنتج</Label>
          <div className="flex items-center gap-3 p-2 rounded-lg border border-border bg-muted/20">
            {form.image ? (
              <img
                src={form.image}
                alt="معاينة"
                className="w-12 h-12 object-cover rounded-md border"
              />
            ) : (
              <div className="w-12 h-12 rounded-md bg-muted flex items-center justify-center text-xs text-muted-foreground">
                بلا صورة
              </div>
            )}
            <div className="flex-1">
              <input
                type="file"
                accept="image/*"
                disabled={saving}
                className="text-xs file:mr-2 file:py-1 file:px-2 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-primary file:text-primary-foreground hover:file:bg-primary/90 disabled:opacity-50"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  // Validate file size (max 5MB)
                  if (file.size > 5 * 1024 * 1024) {
                    alert("حجم الصورة يجب أن يكون أقل من 5 ميجابايت");
                    e.target.value = "";
                    return;
                  }
                  const reader = new FileReader();
                  reader.onload = (ev) =>
                    setForm((f) => ({ ...f, image: ev.target?.result as string, imageFile: file }));
                  reader.readAsDataURL(file);
                }}
              />
            </div>
          </div>
        </div>
        <div className="space-y-1">
          <Label className="text-[11px]">صور إضافية (اختياري)</Label>
          <div className="p-2 rounded-lg border border-border bg-muted/20 space-y-2">
            <div className="flex flex-wrap gap-2">
              {form.extraImages.map((url) => (
                <div key={url} className="relative">
                  <img src={url} alt="" className="w-12 h-12 object-cover rounded-md border" />
                  <button
                    type="button"
                    disabled={saving}
                    className="absolute -top-1 -left-1 w-4 h-4 rounded-full bg-destructive text-destructive-foreground text-[10px] leading-4 text-center"
                    onClick={() => setForm((f) => ({ ...f, extraImages: f.extraImages.filter((u) => u !== url) }))}
                  >
                    ×
                  </button>
                </div>
              ))}
              {form.extraFiles.map((file, i) => (
                <div key={file.name + i} className="relative">
                  <img src={URL.createObjectURL(file)} alt="" className="w-12 h-12 object-cover rounded-md border" />
                  <button
                    type="button"
                    disabled={saving}
                    className="absolute -top-1 -left-1 w-4 h-4 rounded-full bg-destructive text-destructive-foreground text-[10px] leading-4 text-center"
                    onClick={() => setForm((f) => ({ ...f, extraFiles: f.extraFiles.filter((_, k) => k !== i) }))}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
            <input
              type="file"
              accept="image/*"
              multiple
              disabled={saving}
              className="text-xs file:mr-2 file:py-1 file:px-2 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-primary file:text-primary-foreground hover:file:bg-primary/90 disabled:opacity-50"
              onChange={(e) => {
                const picked = Array.from(e.target.files || []).filter((f) => f.size <= 5 * 1024 * 1024);
                if (picked.length !== (e.target.files?.length || 0)) alert("حجم الصورة يجب أن يكون أقل من 5 ميجابايت");
                setForm((f) => ({ ...f, extraFiles: [...f.extraFiles, ...picked] }));
                e.target.value = "";
              }}
            />
          </div>
        </div>
        <div className="flex items-center justify-between p-2 rounded-lg bg-muted/50">
          <Label className="text-xs">متوفر في المخزون</Label>
          <Switch
            checked={form.inStock}
            onCheckedChange={(v) => setForm((f) => ({ ...f, inStock: v }))}
            disabled={saving}
          />
        </div>
        <Button className="w-full h-8 text-xs gap-1" onClick={onSave} disabled={saving}>
          {saving && <Loader2 className="h-3 w-3 animate-spin" />}
          {saving ? "جاري الحفظ..." : isEditing ? "حفظ التعديلات" : "إضافة المنتج"}
        </Button>
      </div>
    </DialogContent>
  </Dialog>
);

export default ProductFormDialog;