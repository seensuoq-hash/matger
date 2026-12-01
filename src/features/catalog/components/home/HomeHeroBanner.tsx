import { ChevronLeft, Search, ScanBarcode, FileText, Car } from "lucide-react";

interface HomeHeroBannerProps {
  onNavigate: (path: string) => void;
}

export const HomeHeroBanner = ({ onNavigate }: HomeHeroBannerProps) => {
  return (
    <div className="hidden md:block mb-8 bg-card border border-border rounded-2xl p-8 shadow-sm" dir="rtl">
      <div className="grid grid-cols-12 gap-8 items-center">
        <div className="col-span-7 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold">
            <Car className="w-3.5 h-3.5" />
            <span>المنصة الرائدة لقطع غيار السيارات المعتمدة</span>
          </div>
          <h1 className="text-3xl lg:text-4xl font-black text-foreground tracking-tight leading-tight">
            اعثر على قطع الغيار المناسبة لسيارتك بدقة 100%
          </h1>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-xl">
            نوفر لك تشكيلة واسعة من قطع الغيار الأصلية والبديلة عالية الجودة مع إمكانية التحقق برقم الهيكل (VIN) أو رقم القطعة (OEM)، مع شحن فوري وضمان معتمد.
          </p>
          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={() => onNavigate("/vehicle-select")}
              className="bg-primary text-primary-foreground text-sm font-bold px-6 py-3 rounded-xl hover:bg-primary/90 transition-all flex items-center gap-2 shadow-sm"
            >
              <span>تحديد نوع السيارة</span>
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate("/search")}
              className="bg-secondary text-secondary-foreground text-sm font-semibold px-6 py-3 rounded-xl hover:bg-muted transition-all border border-border"
            >
              تصفح كافة القطع
            </button>
          </div>
        </div>

        <div className="col-span-5 bg-muted/40 rounded-xl p-5 border border-border space-y-3">
          <h3 className="text-sm font-bold text-foreground">بحث سريع ومطابقة</h3>
          <div className="space-y-2.5">
            <div
              onClick={() => onNavigate("/search")}
              className="bg-card p-3 rounded-lg border border-border flex items-center justify-between cursor-pointer hover:border-primary transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <Search className="w-4 h-4 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">البحث باسم القطعة أو OEM أو SKU...</span>
              </div>
              <span className="text-xs font-bold text-primary">بحث</span>
            </div>
            <div
              onClick={() => onNavigate("/vehicle-select")}
              className="bg-card p-3 rounded-lg border border-border flex items-center justify-between cursor-pointer hover:border-primary transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <ScanBarcode className="w-4 h-4 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">فحص وتحديد برقم الهيكل VIN</span>
              </div>
              <span className="text-xs font-bold text-primary">فحص</span>
            </div>
            <div
              onClick={() => onNavigate("/quote-request")}
              className="bg-card p-3 rounded-lg border border-border flex items-center justify-between cursor-pointer hover:border-primary transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <FileText className="w-4 h-4 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">طلب تسعيرة خاصة لقطع نادرة أو كميات</span>
              </div>
              <span className="text-xs font-bold text-primary">طلب</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeHeroBanner;
