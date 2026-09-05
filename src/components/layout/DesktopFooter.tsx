import { Link } from "react-router-dom";
import { Car, ShieldCheck, Truck, Headphones, RotateCcw, CreditCard, Mail, Phone, MapPin } from "lucide-react";

const DesktopFooter = () => {
  return (
    <footer className="hidden md:block bg-card border-t border-border mt-16 text-foreground" dir="rtl">
      {/* Features Bar */}
      <div className="border-b border-border py-8 px-4 sm:px-6 lg:px-8 bg-muted/20">
        <div className="max-w-7xl mx-auto grid grid-cols-4 gap-6">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-foreground">قطع أصلية ومعتمدة</h4>
              <p className="text-[11px] text-muted-foreground mt-0.5">ضمان أصالة وتوافق القطع مع كبرى المصانع</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-foreground">توصيل سريع وآمن</h4>
              <p className="text-[11px] text-muted-foreground mt-0.5">شحن لكافة المحافظات والمناطق مع تتبع مستمر</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-foreground">سياسة استرجاع مرنة</h4>
              <p className="text-[11px] text-muted-foreground mt-0.5">إمكانية استرجاع واستبدال القطع وفق الشروط</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <Headphones className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-foreground">دعم فني واستشارات</h4>
              <p className="text-[11px] text-muted-foreground mt-0.5">فريق فني متخصص لمساعدتك في مطابقة القطعة</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-12 gap-8">
          {/* Column 1: Store Intro */}
          <div className="col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-bold">
                <Car className="w-5 h-5" />
              </div>
              <span className="text-lg font-black">قطع غيار HUB</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              منصتك المتكاملة لتوريد وتوزيع قطع غيار السيارات الأصلية والبديلة عالية الجودة. نوفر مطابقة دقيقة برقم الهيكل وشحن موثوق لكافة المدن.
            </p>
            <div className="space-y-2 text-xs text-muted-foreground pt-1">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-primary shrink-0" />
                <span dir="ltr">+967 771 234 567</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>support@autoparts-hub.com</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>صنعاء / عدن / الرياض</span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-foreground uppercase tracking-wider">تصفح المتجر</h4>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li><Link to="/categories" className="hover:text-foreground transition-colors">جميع الأقسام</Link></li>
              <li><Link to="/deals" className="hover:text-foreground transition-colors">العروض والتخفيضات</Link></li>
              <li><Link to="/vehicle-select" className="hover:text-foreground transition-colors">البحث حسب نوع السيارة</Link></li>
              <li><Link to="/quote-request" className="hover:text-foreground transition-colors">طلب تسعيرة خاصة</Link></li>
              <li><Link to="/compare" className="hover:text-foreground transition-colors">مقارنة المنتجات</Link></li>
            </ul>
          </div>

          {/* Column 3: Customer Service */}
          <div className="col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-foreground uppercase tracking-wider">خدمة العملاء</h4>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li><Link to="/order-tracking" className="hover:text-foreground transition-colors">تتبع مسار الطلب</Link></li>
              <li><Link to="/orders" className="hover:text-foreground transition-colors">سجل طلباتي</Link></li>
              <li><Link to="/return-request" className="hover:text-foreground transition-colors">طلب استرجاع أو استبدال</Link></li>
              <li><Link to="/payment-methods" className="hover:text-foreground transition-colors">طرق الدفع والحسابات البنكية</Link></li>
              <li><Link to="/terms" className="hover:text-foreground transition-colors">سياسة الخصوصية والشروط</Link></li>
            </ul>
          </div>

          {/* Column 4: Security & Info */}
          <div className="col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-foreground uppercase tracking-wider">الأمان والموثوقية</h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              جميع المعاملات المالية والحوالات معتمدة وموثقة لضمان حقوق المشترين والتجار.
            </p>
            <div className="pt-2">
              <span className="text-[11px] font-bold text-foreground block mb-2">طرق الدفع المدعومة:</span>
              <div className="flex flex-wrap gap-2 text-[10px] font-semibold text-muted-foreground">
                <span className="px-2.5 py-1 rounded bg-muted/60 border border-border">نجم للصرافة</span>
                <span className="px-2.5 py-1 rounded bg-muted/60 border border-border">الكريمي جوال</span>
                <span className="px-2.5 py-1 rounded bg-muted/60 border border-border">حوالات بنكية</span>
                <span className="px-2.5 py-1 rounded bg-muted/60 border border-border">الدفع عند الاستلام</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-border py-4 px-4 sm:px-6 lg:px-8 text-center text-xs text-muted-foreground bg-muted/30">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>© {new Date().getFullYear()} قطع غيار HUB. جميع الحقوق محفوظة.</p>
          <div className="flex items-center gap-4 text-xs">
            <Link to="/about" className="hover:text-foreground transition-colors">من نحن</Link>
            <Link to="/terms" className="hover:text-foreground transition-colors">الشروط والأحكام</Link>
            <Link to="/settings" className="hover:text-foreground transition-colors">إعدادات الحساب</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default DesktopFooter;
