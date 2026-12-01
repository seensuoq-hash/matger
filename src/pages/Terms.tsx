import { ArrowRight, Shield, Truck, RotateCcw, CreditCard, Users, Scale } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";

const sections = [
  {
    icon: Scale,
    title: "الشروط العامة",
    items: [
      "باستخدام التطبيق فإنك توافق على جميع الشروط والأحكام المذكورة أدناه",
      "يحق للمتجر تعديل الشروط والأحكام في أي وقت مع إشعار المستخدمين",
      "جميع الأسعار بالريال السعودي وتشمل ضريبة القيمة المضافة (15%)",
      "يحق للمتجر رفض أي طلب لأسباب تتعلق بالتوفر أو الأسعار",
    ],
  },
  {
    icon: CreditCard,
    title: "سياسة الدفع",
    items: [
      "الدفع عند الاستلام: يتم الدفع نقداً للمندوب عند التوصيل بالعملة المتفق عليها",
      "التحويل البنكي: يجب إتمام التحويل خلال 24 ساعة من تأكيد الطلب",
      "في حال عدم إتمام التحويل خلال المدة المحددة يتم إلغاء الطلب تلقائياً",
      "يتم تأكيد التحويل خلال ساعة واحدة خلال أوقات العمل الرسمية",
      "العملات المقبولة: الريال السعودي (أساسي)، الريال اليمني، الريال العماني",
      "أسعار الصرف تقريبية وقد تختلف حسب سعر الصرف اليومي",
    ],
  },
  {
    icon: Truck,
    title: "سياسة التوصيل",
    items: [
      "رسوم التوصيل تختلف حسب المنطقة وتُعرض قبل تأكيد الطلب",
      "التوصيل مجاني عند تجاوز حد معين يختلف حسب المنطقة",
      "مدة التوصيل المتوقعة: 1-6 أيام عمل حسب المنطقة",
      "المتجر غير مسؤول عن التأخير الناتج عن ظروف قاهرة",
      "يجب التأكد من صحة العنوان ورقم الهاتف لضمان التوصيل",
    ],
  },
  {
    icon: RotateCcw,
    title: "سياسة الإرجاع والاستبدال",
    items: [
      "يحق للعميل طلب إرجاع المنتج خلال 7 أيام من تاريخ الاستلام",
      "المنتج يجب أن يكون بحالته الأصلية وغير مستخدم ومع التغليف الأصلي",
      "المنتجات الكهربائية المفتوحة لا تُقبل للإرجاع إلا إذا كانت معيبة",
      "رسوم الشحن الأصلية غير قابلة للاسترداد",
      "يتم استرداد المبلغ بنفس طريقة الدفع الأصلية خلال 3-5 أيام عمل",
      "منتجات التخفيضات والعروض الخاصة غير قابلة للإرجاع",
    ],
  },
  {
    icon: Users,
    title: "أنواع الحسابات",
    items: [
      "العميل العادي: تسجيل برقم الهاتف، أسعار تجزئة عادية",
      "حساب الورش: خصم 10%، فواتير شهرية بعد 3 طلبات ناجحة",
      "الحساب الحكومي: خصم 15%، دفع آجل 30 يوم، يتطلب مستند مختوم رسمي",
      "تاجر الجملة: خصم 20%، حد أدنى 1000 ر.س، شحن مجاني",
      "في حال تغيير المسؤول في المؤسسات الحكومية يجب تقديم مستند جديد",
      "يحق للمتجر إيقاف أي حساب يخالف الشروط أو يسيء الاستخدام",
    ],
  },
  {
    icon: Shield,
    title: "الخصوصية والأمان",
    items: [
      "نحتفظ ببيانات العملاء بسرية تامة ولا نشاركها مع أطراف ثالثة",
      "يتم استخدام البيانات فقط لتحسين الخدمة ومعالجة الطلبات",
      "يحق للعميل طلب حذف بياناته الشخصية في أي وقت",
      "نستخدم تقنيات حماية متقدمة لحماية المعلومات الشخصية والمالية",
    ],
  },
];

const Terms = () => {
  const navigate = useNavigate();

  return (
    <AppLayout>
      {/* Mobile Header */}
      <header className="md:hidden bg-primary text-primary-foreground px-4 flex items-center justify-between h-[var(--nav-height)] sticky top-0 z-10">
        <button onClick={() => navigate(-1)} aria-label="رجوع" className="p-2.5 -m-2.5 flex items-center justify-center active:scale-95 transition-transform"><ArrowRight className="w-5 h-5" /></button>
        <p className="text-base font-bold">الشروط والأحكام</p>
        <div className="w-5" />
      </header>

      {/* Desktop Header */}
      <div className="hidden md:flex items-center justify-between pb-6 border-b border-border mb-6" dir="rtl">
        <div>
          <h1 className="text-2xl font-black text-foreground">الشروط والأحكام وسياسات الاستخدام</h1>
          <p className="text-sm text-muted-foreground mt-1">القواعد والسياسات المنظمة لعمليات الشراء، الدفع، التوصيل، وحماية البيانات</p>
        </div>
        <button onClick={() => navigate(-1)} className="text-sm font-semibold text-muted-foreground hover:text-foreground flex items-center gap-1.5 transition-colors">
          <ArrowRight className="w-4 h-4" /> رجوع
        </button>
      </div>

      <div className="max-w-5xl mx-auto space-y-6 pb-8" dir="rtl">
        <p className="text-xs text-muted-foreground">آخر تحديث ساري: 27 مارس 2026</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {sections.map(({ icon: Icon, title, items }, si) => (
            <div key={title} className={`bg-card rounded-2xl p-6 border border-border shadow-sm animate-fade-in`}>
              <div className="flex items-center gap-3 mb-4 pb-3 border-b border-border">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="text-base font-bold text-foreground">{title}</h2>
              </div>
              <ul className="space-y-2.5">
                {items.map((item, i) => (
                  <li key={i} className="text-xs md:text-sm text-muted-foreground flex items-start gap-2.5 leading-relaxed">
                    <span className="text-primary mt-0.5 shrink-0 font-bold">{i + 1}.</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
};

export default Terms;
