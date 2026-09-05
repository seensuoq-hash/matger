import { ScanBarcode, Camera, FileText, LayoutGrid } from "lucide-react";

interface HomeQuickActionsProps {
  onNavigate: (path: string) => void;
}

export const HomeQuickActions = ({ onNavigate }: HomeQuickActionsProps) => {
  const actions = [
    { icon: ScanBarcode, label: "مسح VIN", desc: "مطابقة برقم الهيكل", to: "/vehicle-select" },
    { icon: Camera, label: "بحث OCR", desc: "تصوير القطعة بالذكاء", to: "/search" },
    { icon: FileText, label: "طلب عرض سعر", desc: "تسعير مخصص وسريع", to: "/quote-request" },
    { icon: LayoutGrid, label: "كل القطع", desc: "تصفح الكتالوج بالكامل", to: "/search" },
  ];

  return (
    <div
      className="flex justify-around px-4 py-4 md:px-0 md:py-0 md:grid md:grid-cols-4 md:gap-4 md:mb-8 animate-fade-in-up stagger-2"
      dir="rtl"
    >
      {actions.map(({ icon: Icon, label, desc, to }) => (
        <button
          key={label}
          onClick={() => onNavigate(to)}
          className="flex flex-col items-center md:items-start gap-1.5 md:gap-2 group md:bg-card md:border md:border-border md:p-4 md:rounded-xl md:hover:border-primary/50 md:transition-all"
        >
          <div className="w-12 h-12 md:w-10 md:h-10 rounded-xl bg-card md:bg-primary/10 shadow-sm md:shadow-none flex items-center justify-center text-primary transition-all group-hover:shadow-md group-active:scale-95">
            <Icon className="w-5 h-5" />
          </div>
          <div className="text-center md:text-right">
            <span className="text-[11px] md:text-sm font-semibold text-foreground block">{label}</span>
            <span className="hidden md:block text-xs text-muted-foreground mt-0.5">{desc}</span>
          </div>
        </button>
      ))}
    </div>
  );
};

export default HomeQuickActions;
