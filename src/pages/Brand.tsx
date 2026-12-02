import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";

// Brand guidelines page mirroring the Seen brand board: logo variants,
// color roles, typography scale and usage rules.

const COLORS = [
  { hex: "#0B2D6B", name: "الكحلي الأساسي", role: "الهوية الرئيسية، الترويسات، الأزرار الأساسية", textLight: true },
  { hex: "#007BFF", name: "الأزرق", role: "الروابط، الأسعار، التمييز التفاعلي", textLight: true },
  { hex: "#FF8C00", name: "البرتقالي", role: "أزرار الشراء، شارات الخصم، الدعوات للإجراء", textLight: true },
  { hex: "#F5F7FA", name: "الفاتح", role: "الخلفيات والأسطح الهادئة", textLight: false },
];

const LogoVariant = ({
  title,
  dark,
  children,
}: {
  title: string;
  dark?: boolean;
  children: React.ReactNode;
}) => (
  <div className="space-y-1.5">
    <div
      className={`rounded-2xl p-5 flex items-center justify-center gap-2.5 min-h-[92px] border ${
        dark ? "border-transparent" : "border-border bg-card"
      }`}
      style={dark ? { background: "linear-gradient(135deg,#081f4d 0%,#0B2D6B 55%,#0f4aa8 100%)" } : undefined}
    >
      {children}
    </div>
    <p className="text-[11px] text-muted-foreground text-center font-medium">{title}</p>
  </div>
);

const Brand = () => {
  const navigate = useNavigate();
  return (
    <AppLayout>
      <div className="pb-24 md:pb-10" dir="rtl">
        {/* Header */}
        <header className="md:hidden flex items-center justify-between px-4 h-[var(--nav-height)] bg-card border-b border-border sticky top-0 z-10">
          <button onClick={() => navigate(-1)} aria-label="رجوع" className="p-2.5 -m-2.5 flex items-center justify-center active:scale-95 transition-transform"><ArrowRight className="w-5 h-5" /></button>
          <p className="text-base font-bold">الهوية البصرية</p>
          <div className="w-5" />
        </header>

        <div className="max-w-4xl mx-auto px-4 md:px-6 py-5 md:py-8 space-y-6">
          {/* Hero, mirrors the top of the brand board */}
          <div
            className="rounded-3xl p-6 md:p-10 text-center text-white shadow-lg"
            style={{ background: "linear-gradient(135deg,#081f4d 0%,#0B2D6B 55%,#0f4aa8 100%)" }}
          >
            <img src="/logo-mark.png" alt="سين | Seen" className="w-20 h-20 md:w-24 md:h-24 rounded-3xl mx-auto mb-4 shadow-xl" />
            <h1 className="text-3xl md:text-4xl font-black tracking-tight" style={{ fontFamily: "'Montserrat','Cairo',sans-serif" }}>
              Seen <span className="opacity-60 font-bold">|</span> سين
            </h1>
            <p className="text-sm md:text-base opacity-85 mt-1 font-semibold">قطع غيار السيارات ... بكل ثقة</p>
          </div>

          {/* Logo variants */}
          <section className="bg-card rounded-2xl border border-border p-5 md:p-6">
            <h2 className="text-lg font-black text-foreground mb-4">الشعارات</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
              <LogoVariant title="الشعار الرئيسي" dark>
                <img src="/logo-mark.png" alt="" className="w-10 h-10 rounded-xl" />
                <span className="text-white font-black text-xl" style={{ fontFamily: "'Montserrat','Cairo',sans-serif" }}>Seen سين</span>
              </LogoVariant>
              <LogoVariant title="نسخة فاتحة">
                <img src="/logo-mark.png" alt="" className="w-10 h-10 rounded-xl" />
                <span className="font-black text-xl" style={{ color: "#0B2D6B", fontFamily: "'Montserrat','Cairo',sans-serif" }}>Seen سين</span>
              </LogoVariant>
              <LogoVariant title="الشعار العربي" dark>
                <span className="text-white font-black text-3xl">سين</span>
                <img src="/logo-mark.png" alt="" className="w-10 h-10 rounded-xl" />
              </LogoVariant>
              <LogoVariant title="الشعار الإنجليزي">
                <img src="/logo-mark.png" alt="" className="w-10 h-10 rounded-xl" />
                <span className="font-black text-2xl" style={{ color: "#0B2D6B", fontFamily: "'Montserrat',sans-serif" }}>Seen</span>
              </LogoVariant>
              <LogoVariant title="الرمز المستقل" dark>
                <img src="/logo-mark.png" alt="" className="w-12 h-12 rounded-2xl" />
              </LogoVariant>
              <LogoVariant title="أيقونة التطبيق">
                <img src="/icon-512.png" alt="" className="w-16 h-16 rounded-2xl shadow-md" />
              </LogoVariant>
            </div>
          </section>

          {/* Color roles */}
          <section className="bg-card rounded-2xl border border-border p-5 md:p-6">
            <h2 className="text-lg font-black text-foreground mb-4">الألوان الرئيسية</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
              {COLORS.map((c) => (
                <div key={c.hex} className="space-y-1.5">
                  <div
                    className="rounded-2xl h-20 flex items-end p-2.5 border border-black/5"
                    style={{ backgroundColor: c.hex }}
                  >
                    <span className={`text-xs font-bold ${c.textLight ? "text-white" : "text-foreground"}`} dir="ltr">{c.hex}</span>
                  </div>
                  <p className="text-xs font-bold text-foreground">{c.name}</p>
                  <p className="text-[11px] text-muted-foreground leading-snug">{c.role}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Typography */}
          <section className="bg-card rounded-2xl border border-border p-5 md:p-6">
            <h2 className="text-lg font-black text-foreground mb-4">الخطوط</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-border p-5 space-y-1.5">
                <p className="text-[11px] text-muted-foreground font-bold">الخط العربي</p>
                <p className="text-2xl font-black" style={{ fontFamily: "'Cairo',sans-serif" }}>Cairo</p>
                <p className="text-sm text-muted-foreground">قطع غيار السيارات بكل ثقة، جودة أصلية وأداء يدوم</p>
                <p className="text-xs text-muted-foreground" dir="ltr">Aa بب جج ١٢٣٤ - 400 / 600 / 700 / 900</p>
              </div>
              <div className="rounded-2xl border border-border p-5 space-y-1.5" dir="ltr">
                <p className="text-[11px] text-muted-foreground font-bold" dir="rtl">الخط الإنجليزي</p>
                <p className="text-2xl font-black" style={{ fontFamily: "'Montserrat',sans-serif" }}>Montserrat</p>
                <p className="text-sm text-muted-foreground">Genuine car parts, with full confidence</p>
                <p className="text-xs text-muted-foreground">Aa Bb Cc 1234 - 500 / 600 / 700 / 900</p>
              </div>
            </div>
          </section>

          {/* Usage rules */}
          <section className="bg-card rounded-2xl border border-border p-5 md:p-6">
            <h2 className="text-lg font-black text-foreground mb-4">قواعد الاستخدام</h2>
            <ul className="space-y-2.5 text-sm text-foreground leading-relaxed list-disc pr-5 marker:text-[#FF8C00]">
              <li>الشعار الرئيسي يستخدم على خلفية كحلية، والنسخة الفاتحة على الخلفيات البيضاء.</li>
              <li>البرتقالي <span dir="ltr">#FF8C00</span> محجوز لأزرار الشراء وشارات الخصم فقط، ولا يستخدم للنصوص الطويلة.</li>
              <li>الأزرق <span dir="ltr">#007BFF</span> للأسعار والروابط والعناصر التفاعلية الثانوية.</li>
              <li>اترك مساحة أمان حول الشعار تعادل ربع عرضه على الأقل، ولا تغير ألوانه أو نسبه.</li>
              <li>Cairo لكل النصوص العربية وMontserrat للنصوص اللاتينية والأرقام الإنجليزية.</li>
            </ul>
          </section>

          {/* Store themes */}
          <section className="bg-card rounded-2xl border border-border p-5 md:p-6">
            <h2 className="text-lg font-black text-foreground mb-2">تطبيق الهوية في المتجر</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              يحتفظ المتجر بنسختين من الهوية: التصميم الحالي (الافتراضي) والنسخة الترويجية المطابقة للوحة الهوية
              (تدرج كحلي، أزرار برتقالية، أسعار زرقاء). التبديل بينهما من صفحة الإعدادات عبر خيار "الهوية الترويجية (Seen Promo)".
            </p>
          </section>
        </div>
      </div>
    </AppLayout>
  );
};

export default Brand;
