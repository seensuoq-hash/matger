import React from "react";
import { Camera, Send, FileText, Car, Loader2 } from "lucide-react";
import { vehicleMakes } from "@/data/products";

interface QuoteFormState {
  make: string;
  model: string;
  year: string;
  partName: string;
  oem: string;
  notes: string;
  qty: string;
}

interface QuoteRequestFormProps {
  form: QuoteFormState;
  setForm: React.Dispatch<React.SetStateAction<QuoteFormState>>;
  photoPreview: string | null;
  handlePhotoSelect: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: () => void;
  saving: boolean;
}

export const QuoteRequestForm: React.FC<QuoteRequestFormProps> = ({
  form,
  setForm,
  photoPreview,
  handlePhotoSelect,
  handleSubmit,
  saving,
}) => {
  const selectedMake = vehicleMakes.find((m) => m.id === form.make);

  return (
    <div className="bg-card rounded-2xl border border-border p-4 md:p-6 shadow-sm space-y-4 md:space-y-6 promo-card">
      <section>
        <h2 className="text-sm md:text-base font-bold flex items-center gap-2 mb-3 text-foreground">
          <Car className="w-5 h-5 text-primary" /> 1. بيانات المركبة
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5 md:gap-3">
          <select
            value={form.make}
            onChange={(e) => setForm({ ...form, make: e.target.value, model: "" })}
            className="w-full h-11 rounded-xl bg-background border border-border px-3.5 text-sm outline-none focus:border-primary transition-colors"
          >
            <option value="">اختر الشركة المصنعة</option>
            {vehicleMakes.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name} - {m.nameEn}
              </option>
            ))}
          </select>
          <select
            value={form.model}
            onChange={(e) => setForm({ ...form, model: e.target.value })}
            className="w-full h-11 rounded-xl bg-background border border-border px-3.5 text-sm outline-none focus:border-primary transition-colors"
            disabled={!form.make}
          >
            <option value="">اختر الموديل</option>
            {selectedMake?.models.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
          <input
            value={form.year}
            onChange={(e) => setForm({ ...form, year: e.target.value })}
            className="w-full h-11 rounded-xl bg-background border border-border px-3.5 text-sm outline-none focus:border-primary transition-colors"
            placeholder="سنة الصنع (مثال: 2020)"
            type="number"
          />
        </div>
      </section>

      <section className="pt-4 border-t border-border">
        <h2 className="text-sm md:text-base font-bold flex items-center gap-2 mb-3 text-foreground">
          <FileText className="w-5 h-5 text-primary" /> 2. بيانات القطعة المطلوبة
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5 md:gap-3">
          <input
            value={form.partName}
            onChange={(e) => setForm({ ...form, partName: e.target.value })}
            className="w-full h-11 rounded-xl bg-background border border-border px-3.5 text-sm outline-none focus:border-primary transition-colors col-span-2 md:col-span-1"
            placeholder="اسم القطعة المطلوبة *"
          />
          <input
            value={form.oem}
            onChange={(e) => setForm({ ...form, oem: e.target.value })}
            className="w-full h-11 rounded-xl bg-background border border-border px-3.5 text-sm outline-none focus:border-primary transition-colors"
            placeholder="رقم OEM أو البارت نمبر (اختياري)"
          />
          <input
            value={form.qty}
            onChange={(e) => setForm({ ...form, qty: e.target.value })}
            className="w-full h-11 rounded-xl bg-background border border-border px-3.5 text-sm outline-none focus:border-primary transition-colors"
            placeholder="الكمية"
            type="number"
            min="1"
          />
        </div>
      </section>

      <section className="pt-4 border-t border-border space-y-3">
        <h2 className="text-sm md:text-base font-bold text-foreground">3. ملاحظات إضافية وصورة القطعة</h2>
        <textarea
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
          className="w-full h-24 rounded-xl bg-background border border-border p-3.5 text-sm outline-none resize-none focus:border-primary transition-colors"
          placeholder="اكتب رقم الشاسيه (VIN) إن وجد، أو أي مواصفات إضافية..."
        />

        <label className="flex items-center gap-3 p-3.5 border-2 border-dashed border-border rounded-xl cursor-pointer hover:border-primary transition-colors bg-muted/20">
          {photoPreview ? (
            <img src={photoPreview} alt="معاينة" className="w-14 h-14 object-cover rounded-lg" />
          ) : (
            <div className="w-11 h-11 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
              <Camera className="w-5 h-5" />
            </div>
          )}
          <div className="flex-1">
            <p className="text-xs font-bold text-foreground">
              {photoPreview
                ? "تم اختيار الصورة بنجاح ✅"
                : "إرفاق صورة القطعة أو الاستمارة (VIN)"}
            </p>
            <p className="text-[11px] text-muted-foreground">
              {photoPreview
                ? "اضغط للاستبدال بصورة أخرى"
                : "يساعدنا في التحقق الدقيق ومطابقة كود القطعة الأصلي"}
            </p>
          </div>
          <input type="file" accept="image/*" className="hidden" onChange={handlePhotoSelect} />
        </label>
      </section>

      {/* Desktop Action Button */}
      <div className="hidden md:block pt-4 border-t border-border">
        <button
          onClick={handleSubmit}
          disabled={saving}
          className="w-full bg-primary text-primary-foreground font-bold text-base py-3.5 rounded-xl hover:bg-primary/90 transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-60 promo-cta"
        >
          {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />} إرسال
          طلب عرض السعر الآن
        </button>
      </div>
    </div>
  );
};

export default QuoteRequestForm;
