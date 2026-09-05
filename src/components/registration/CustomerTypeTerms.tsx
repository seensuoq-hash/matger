import React from "react";
import { Shield, Check } from "lucide-react";
import { CustomerType } from "@/data/yemenData";

export const customerTypeTermsConfig: Record<CustomerType, string[]> = {
  retail: [
    "يحق للعميل إرجاع المنتج خلال 7 أيام من الاستلام",
    "المنتج يجب أن يكون بحالته الأصلية وغير مستخدم",
    "رسوم الشحن غير قابلة للاسترداد",
    "الأسعار بالريال السعودي وتشمل ضريبة القيمة المضافة",
  ],
  workshop: [
    "يجب تقديم اسم الورشة وعنوانها للتحقق",
    "خصم 10% يطبق تلقائياً على كل الطلبات",
    "إمكانية الدفع الشهري بعد 3 طلبات ناجحة",
    "حد الإرجاع 14 يوماً للمنتجات غير المركبة",
    "يتم تعيين مندوب مخصص للورشة",
  ],
  government: [
    "يجب تقديم مستند رسمي مختوم من المؤسسة الحكومية",
    "المستند يجب أن يتضمن أمر بالتعامل مع المتجر",
    "خصم 15% على جميع المنتجات",
    "الدفع الآجل متاح لمدة 30 يوم من تاريخ التوصيل",
    "يتم إصدار فواتير رسمية معتمدة",
    "في حال تغيير المسؤول يجب تقديم مستند جديد",
  ],
  wholesale: [
    "يجب تقديم السجل التجاري ساري المفعول",
    "الحد الأدنى للطلب 1,000 ريال سعودي",
    "خصم 20% على أسعار الجملة",
    "الشحن مجاني لجميع الطلبات",
    "أسعار خاصة بالكميات الكبيرة (100+ قطعة)",
    "إمكانية التوصيل المباشر من المستودع",
  ],
};

interface CustomerTypeTermsProps {
  selectedType: CustomerType;
  agreed: boolean;
  onToggleAgreed: () => void;
}

export const CustomerTypeTerms: React.FC<CustomerTypeTermsProps> = ({
  selectedType,
  agreed,
  onToggleAgreed,
}) => {
  const termsList = customerTypeTermsConfig[selectedType] || [];

  return (
    <div className="bg-card rounded-xl p-4 shadow-sm border border-border">
      <div className="flex items-center gap-2 mb-3">
        <Shield className="w-4 h-4 text-primary" />
        <h3 className="text-sm font-bold">الشروط والأحكام</h3>
      </div>
      <ul className="space-y-2">
        {termsList.map((term, i) => (
          <li key={i} className="text-xs text-muted-foreground flex items-start gap-2">
            <span className="text-primary mt-0.5 shrink-0">•</span>
            <span>{term}</span>
          </li>
        ))}
      </ul>
      <button onClick={onToggleAgreed} className="mt-3 flex items-center gap-2 w-full">
        <div
          className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
            agreed ? "bg-primary border-primary" : "border-border"
          }`}
        >
          {agreed && <Check className="w-3 h-3 text-primary-foreground" />}
        </div>
        <span className="text-xs font-semibold">أوافق على الشروط والأحكام</span>
      </button>
    </div>
  );
};

export default CustomerTypeTerms;
