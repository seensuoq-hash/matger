import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Truck, Shield, ChevronLeft } from "lucide-react";

const slides = [
  {
    icon: Search,
    title: "ابحث عن قطعتك بسهولة",
    desc: "ابحث برقم OEM أو اسم القطعة أو اختر موديل سيارتك وسنعرض لك القطع المتوافقة",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Shield,
    title: "جودة مضمونة",
    desc: "جميع القطع أصلية أو بجودة OEM مع ضمان يصل إلى سنة كاملة",
    color: "bg-success/10 text-success",
  },
  {
    icon: Truck,
    title: "توصيل سريع لكل اليمن",
    desc: "نوصل لجميع المحافظات اليمنية مع إمكانية الدفع عند الاستلام",
    color: "bg-warning/10 text-warning",
  },
];

const Onboarding = () => {
  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();

  const next = () => {
    if (current < slides.length - 1) {
      setCurrent(current + 1);
    } else {
      localStorage.setItem("onboarding_done", "1");
      navigate("/");
    }
  };

  const skip = () => {
    localStorage.setItem("onboarding_done", "1");
    navigate("/");
  };

  const slide = slides[current];

  return (
    <div className="min-h-screen bg-muted/20 flex flex-col items-center justify-center p-4 md:p-8" dir="rtl">
      <div className="w-full max-w-lg bg-card md:border md:border-border md:rounded-3xl md:shadow-lg p-6 md:p-8 flex flex-col min-h-[560px] justify-between">
        {/* Skip */}
        <div className="flex justify-start">
          <button onClick={skip} className="text-sm text-muted-foreground hover:text-foreground font-medium flex items-center gap-1 transition-colors">
            تخطي <ChevronLeft className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="flex flex-col items-center justify-center text-center animate-fade-in py-8" key={current}>
          <div className={`w-28 h-28 rounded-3xl ${slide.color} flex items-center justify-center mb-8 shadow-sm`}>
            <slide.icon className="w-14 h-14" />
          </div>
          <h1 className="text-2xl md:text-3xl font-black mb-3 leading-tight text-foreground">{slide.title}</h1>
          <p className="text-sm md:text-base text-muted-foreground leading-relaxed max-w-sm">{slide.desc}</p>
        </div>

        {/* Dots & Button */}
        <div className="space-y-6 pt-4">
          <div className="flex justify-center gap-2">
            {slides.map((_, i) => (
              <div
                key={i}
                className={`h-2 rounded-full transition-all ${
                  i === current ? "w-8 bg-primary" : "w-2 bg-muted-foreground/30"
                }`}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="w-full bg-primary text-primary-foreground font-bold text-base py-4 rounded-2xl hover:bg-primary/90 active:scale-[0.98] transition-all shadow-md"
          >
            {current < slides.length - 1 ? "التالي" : "ابدأ التسوق وتصفح الكتالوج"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
