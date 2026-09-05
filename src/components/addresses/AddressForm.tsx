import React from "react";

interface AddressFormData {
  name: string;
  city: string;
  detail: string;
  phone: string;
}

interface AddressFormProps {
  form: AddressFormData;
  onChange: (f: AddressFormData) => void;
  onSubmit: () => void;
  onCancel: () => void;
  cities: string[];
}

export const AddressForm: React.FC<AddressFormProps> = ({
  form,
  onChange,
  onSubmit,
  onCancel,
  cities,
}) => {
  return (
    <div className="bg-card rounded-2xl p-6 shadow-sm space-y-4 animate-fade-in border-2 border-primary max-w-2xl mx-auto">
      <h3 className="text-base font-bold">إضافة عنوان توصيل جديد</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <input
          value={form.name}
          onChange={(e) => onChange({ ...form, name: e.target.value })}
          className="w-full h-11 rounded-xl bg-background border border-border px-3.5 text-sm outline-none focus:border-primary transition-colors"
          placeholder="اسم العنوان (مثل: المنزل، المكتب، المتجر)"
        />
        <select
          value={form.city}
          onChange={(e) => onChange({ ...form, city: e.target.value })}
          className="w-full h-11 rounded-xl bg-background border border-border px-3.5 text-sm outline-none focus:border-primary transition-colors"
        >
          {cities.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </div>
      <textarea
        value={form.detail}
        onChange={(e) => onChange({ ...form, detail: e.target.value })}
        className="w-full h-20 rounded-xl bg-background border border-border p-3.5 text-sm outline-none resize-none focus:border-primary transition-colors"
        placeholder="تفاصيل العنوان بدقة (الشارع، الحي، أقرب معلم مميز)"
      />
      <input
        value={form.phone}
        onChange={(e) => onChange({ ...form, phone: e.target.value })}
        className="w-full h-11 rounded-xl bg-background border border-border px-3.5 text-sm outline-none focus:border-primary transition-colors"
        placeholder="رقم الهاتف للتواصل (مثال: 771234567)"
        type="tel"
      />
      <div className="flex gap-3 pt-2">
        <button
          type="button"
          onClick={onSubmit}
          className="flex-1 bg-primary text-primary-foreground font-bold text-sm py-3 rounded-xl hover:bg-primary/90 shadow-sm transition-all"
        >
          حفظ العنوان
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 border border-border hover:bg-muted text-foreground font-bold text-sm py-3 rounded-xl transition-all"
        >
          إلغاء
        </button>
      </div>
    </div>
  );
};

export default AddressForm;
