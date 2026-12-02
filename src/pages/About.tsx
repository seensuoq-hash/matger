import { ArrowRight, Shield, Truck, RotateCcw, Phone, Mail, MapPin, ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";

const policies = [
  {
    icon: Truck,
    title: "سياسة الشحن",
    items: [
      "التوصيل خلال 2-4 أيام عمل داخل صنعاء",
      "التوصيل خلال 5-7 أيام عمل للمحافظات",
      "شحن مجاني للطلبات فوق 500 ر.س",
      "رسوم شحن 25 ر.س للطلبات الأقل",
    ],
  },
  {
    icon: RotateCcw,
    title: "سياسة الإرجاع",
    items: [
      "إمكانية الإرجاع خلال 7 أيام من الاستلام",
      "المنتج يجب أن يكون بحالته الأصلية",
      "استرداد المبلغ خلال 3-5 أيام عمل",
      "القطع الكهربائية غير قابلة للإرجاع بعد التركيب",
    ],
  },
  {
    icon: Shield,
    title: "ضمان الجودة",
    items: [
      "جميع القطع أصلية أو بجودة OEM",
      "ضمان 6 أشهر على جميع المنتجات",
      "ضمان سنة على قطع المحرك الأساسية",
      "شهادات جودة معتمدة",
    ],
  },
];

const About = () => {
  const navigate = useNavigate();

  return (
    <AppLayout>
      {/* Mobile Header */}
      <header className="md:hidden bg-primary text-primary-foreground px-4 flex items-center justify-between h-[var(--nav-height)] sticky top-0 z-10">
        <button onClick={() => navigate(-1)} aria-label="رجوع" className="p-2.5 -m-2.5 flex items-center justify-center active:scale-95 transition-transform"><ArrowRight className="w-5 h-5" /></button>
        <p className="text-base font-bold">عن المنصة</p>
        <div className="w-5" />
      </header>

      {/* Desktop Header */}
      <div className="hidden md:flex items-center justify-between pb-6 border-b border-border mb-6" dir="rtl">
        <div>
          <h1 className="text-2xl font-black text-foreground">عن منصة سين</h1>
          <p className="text-sm text-muted-foreground mt-1">قطع غيار السيارات بكل ثقة في الجمهورية اليمنية</p>
        </div>
        <button onClick={() => navigate(-1)} className="text-sm font-semibold text-muted-foreground hover:text-foreground flex items-center gap-1.5 transition-colors">
          <ArrowRight className="w-4 h-4" /> رجوع
        </button>
      </div>

      <div className="space-y-6 max-w-5xl mx-auto" dir="rtl">
        {/* App Hero Info */}
        <div className="bg-card rounded-2xl md:rounded-3xl p-6 md:p-10 border border-border shadow-sm text-center animate-fade-in">
          <img src="/logo-mark.png" alt="سين | Seen" className="w-20 h-20 rounded-3xl mx-auto mb-4 shadow-md" />
          <h2 className="text-2xl md:text-3xl font-black text-foreground mb-1">سين | Seen - قطع غيار السيارات</h2>
          <button onClick={() => navigate("/brand")} className="text-xs font-bold text-primary hover:underline mb-1">عرض الهوية البصرية للعلامة</button>
          <p className="text-xs font-bold text-primary mb-3">الإصدار المعتمد 2.4.0</p>
          <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            منصتك المتكاملة والموثوقة لشراء وتوريد قطع غيار السيارات الأصلية والمعتمدة. نربطك مباشرة بأكبر المستودعات والوكلاء في اليمن ودول الخليج، مع توفير ضمان استبدال وشحن سريع لجميع المحافظات اليمنية.
          </p>
        </div>

        {/* Policies in 3 columns on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {policies.map((policy, i) => (
            <div key={policy.title} className="bg-card rounded-2xl p-6 border border-border shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="text-base font-bold text-foreground flex items-center gap-2.5 mb-4 pb-3 border-b border-border">
                  <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    <policy.icon className="w-4 h-4" />
                  </div>
                  {policy.title}
                </h3>
                <ul className="space-y-2.5">
                  {policy.items.map((item) => (
                    <li key={item} className="text-xs md:text-sm text-muted-foreground flex items-start gap-2 leading-relaxed">
                      <span className="text-primary font-black mt-0.5">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Contact Info Card */}
        <div className="bg-muted/30 rounded-2xl md:rounded-3xl p-6 md:p-8 border border-border shadow-sm">
          <h3 className="text-base font-bold text-foreground mb-4 pb-2 border-b border-border">قنوات التواصل وخدمة العملاء</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <a href="tel:+967771234567" className="bg-card p-4 rounded-xl border border-border hover:border-primary flex items-center gap-3 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0"><Phone className="w-5 h-5" /></div>
              <div><p className="text-xs text-muted-foreground">خدمة الاتصال المباشر</p><p className="text-sm font-bold font-mono text-foreground mt-0.5"><bdi dir="ltr">+967 77 123 4567</bdi></p></div>
            </a>
            <a href="mailto:support@yemenparts.com" className="bg-card p-4 rounded-xl border border-border hover:border-primary flex items-center gap-3 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0"><Mail className="w-5 h-5" /></div>
              <div><p className="text-xs text-muted-foreground">البريد الإلكتروني</p><p className="text-sm font-bold text-foreground mt-0.5">support@autopartshub.ye</p></div>
            </a>
            <div className="bg-card p-4 rounded-xl border border-border flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0"><MapPin className="w-5 h-5" /></div>
              <div><p className="text-xs text-muted-foreground">المقر الرئيسي</p><p className="text-sm font-bold text-foreground mt-0.5">صنعاء، شارع الستين الغربي</p></div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default About;
