import { ArrowRight, X, Star, Check, AlertCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AppLayout from "@/components/layout/AppLayout";
import { useCompare } from "@/contexts/CompareContext";
import { useCart } from "@/contexts/CartContext";

const Compare = () => {
  const navigate = useNavigate();
  const { items, removeItem, clearAll } = useCompare();
  const { addItem } = useCart();

  if (items.length === 0) {
    return (
      <AppLayout>
        <header className="md:hidden bg-primary text-primary-foreground px-4 flex items-center justify-between h-[var(--nav-height)] sticky top-0 z-10">
          <button onClick={() => navigate(-1)} aria-label="رجوع" className="p-2.5 -m-2.5 flex items-center justify-center active:scale-95 transition-transform"><ArrowRight className="w-5 h-5" /></button>
          <p className="text-base font-bold">مقارنة المنتجات</p>
          <div className="w-5" />
        </header>
        <div className="flex flex-col items-center justify-center py-20 px-6 text-center" dir="rtl">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
            <AlertCircle className="w-7 h-7 text-primary" />
          </div>
          <h2 className="text-lg font-bold mb-1">لا توجد منتجات للمقارنة</h2>
          <p className="text-sm text-muted-foreground mb-4">أضف حتى 3 منتجات من صفحة البحث للمقارنة</p>
          <button onClick={() => navigate("/search")} className="bg-primary text-primary-foreground font-bold text-sm px-6 py-3 rounded-xl active:scale-[0.97] transition-transform">
            تصفح المنتجات
          </button>
        </div>
      </AppLayout>
    );
  }

  const rows = [
    { label: "السعر", render: (p: typeof items[0]) => `${p.price} ر.س` },
    { label: "الماركة", render: (p: typeof items[0]) => p.brand },
    { label: "الفئة", render: (p: typeof items[0]) => p.category },
    { label: "رقم OEM", render: (p: typeof items[0]) => p.oem },
    { label: "التقييم", render: (p: typeof items[0]) => `${p.rating} ★` },
    { label: "المراجعات", render: (p: typeof items[0]) => `${p.reviews}` },
    { label: "التوفر", render: (p: typeof items[0]) => p.inStock ? "متوفر ✓" : "غير متوفر" },
  ];

  return (
    <AppLayout>
      {/* Mobile Header */}
      <header className="md:hidden bg-primary text-primary-foreground px-4 flex items-center justify-between h-[var(--nav-height)] sticky top-0 z-10">
        <button onClick={() => navigate(-1)} aria-label="رجوع" className="p-2.5 -m-2.5 flex items-center justify-center active:scale-95 transition-transform"><ArrowRight className="w-5 h-5" /></button>
        <p className="text-base font-bold">مقارنة ({items.length})</p>
        <button onClick={clearAll} className="text-xs font-medium bg-primary-foreground/20 px-2 py-0.5 rounded-full">مسح</button>
      </header>

      {/* Desktop Header */}
      <div className="hidden md:flex items-center justify-between mb-6 pb-4 border-b border-border" dir="rtl">
        <div>
          <h1 className="text-2xl font-black text-foreground">جدول مقارنة المنتجات (Excel Grid)</h1>
          <p className="text-xs text-muted-foreground mt-0.5">مقارنة تفصيلية للمواصفات والأسعار لعدد {items.length} قطع مع إمكانية التصدير</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              try {
                const headers = ["المواصفة", ...items.map(p => p.name)];
                const dataRows = rows.map(r => [
                  r.label,
                  ...items.map(p => {
                    const val = r.render(p);
                    return typeof val === "string" ? val : "";
                  })
                ]);
                const csv = "\uFEFF" + [headers.map(h => `"${h}"`).join(","), ...dataRows.map(row => row.map(c => `"${c}"`).join(","))].join("\r\n");
                const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
                const url = URL.createObjectURL(blob);
                const link = document.createElement("a");
                link.href = url;
                link.download = `مقارنة_قطع_غيار_${new Date().toISOString().slice(0, 10)}.csv`;
                link.click();
              } catch {
                // fallback
              }
            }}
            className="text-xs font-bold text-primary hover:bg-primary/10 px-3 py-1.5 rounded-lg border border-primary/20 flex items-center gap-1.5 transition-colors"
          >
            تصدير إكسل (CSV)
          </button>
          <button
            onClick={clearAll}
            className="text-xs font-bold text-destructive hover:underline px-3 py-1.5 rounded-lg border border-destructive/20 bg-destructive/5"
          >
            مسح جميع عناصر المقارنة
          </button>
        </div>
      </div>

      {/* Excel Style Comparison Matrix */}
      <div className="bg-card border border-border/80 rounded-2xl shadow-sm overflow-hidden mb-10 flex flex-col" dir="rtl">
        <div className="bg-[#111827] text-slate-200 px-4 py-3 border-b-2 border-primary/50 flex items-center justify-between">
          <span className="font-bold text-xs flex items-center gap-2">
            <span>📊</span> جدول المواصفات والمقارنة الفنية
          </span>
          <span className="text-[11px] text-slate-400 font-mono">
            {items.length} منتجات محددة
          </span>
        </div>

        <div className="overflow-x-auto">
          {/* Product headers */}
          <div className="flex border-b border-border/70 min-w-max md:min-w-full bg-muted/30">
            <div className="w-32 md:w-48 shrink-0 p-4 font-bold text-xs md:text-sm text-foreground flex items-center justify-center bg-muted/50 border-l border-border/70">
              المنتج / المواصفة
            </div>
            {items.map((p) => (
              <div key={p.id} className="w-48 md:flex-1 shrink-0 p-4 text-center relative border-l border-border/70 last:border-l-0 bg-background/50 hover:bg-primary/[0.02] transition-colors">
                <button
                  onClick={() => removeItem(p.id)}
                  className="absolute top-2 left-2 w-6 h-6 bg-destructive/10 text-destructive hover:bg-destructive hover:text-destructive-foreground rounded-full flex items-center justify-center transition-colors"
                  title="إزالة"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
                <div className="w-20 h-20 md:w-24 md:h-24 mx-auto bg-muted/40 rounded-xl border border-border/40 flex items-center justify-center mb-2.5 p-2">
                  <img src={p.image} alt={p.name} className="w-full h-full object-contain" />
                </div>
                <h3 className="text-xs md:text-sm font-bold text-foreground leading-snug line-clamp-2 mb-1">{p.name}</h3>
                <p className="text-[10px] font-mono text-muted-foreground">OEM: {p.oem || "معتمد"}</p>
              </div>
            ))}
          </div>

          {/* Comparison rows with Excel gridlines */}
          {rows.map((row, i) => (
            <div
              key={row.label}
              className={`flex min-w-max md:min-w-full border-b border-border/60 last:border-b-0 hover:bg-primary/[0.04] transition-colors ${
                i % 2 === 0 ? "bg-background" : "bg-muted/15"
              }`}
            >
              <div className="w-32 md:w-48 shrink-0 p-3.5 text-xs md:text-sm font-bold text-muted-foreground flex items-center bg-muted/40 border-l border-border/60">
                {row.label}
              </div>
              {items.map((p) => (
                <div
                  key={p.id}
                  className="w-48 md:flex-1 shrink-0 p-3.5 text-xs md:text-sm font-medium text-center text-foreground flex items-center justify-center border-l border-border/60 last:border-l-0"
                >
                  {row.render(p)}
                </div>
              ))}
            </div>
          ))}

          {/* Add to cart row */}
          <div className="flex min-w-max md:min-w-full border-t border-border bg-muted/30">
            <div className="w-32 md:w-48 shrink-0 p-4 border-l border-border/60 bg-muted/40 flex items-center justify-center text-xs font-bold text-muted-foreground">
              الإجراء
            </div>
            {items.map((p) => (
              <div key={p.id} className="w-48 md:flex-1 shrink-0 p-4 text-center border-l border-border/60 last:border-l-0">
                <button
                  onClick={() => addItem(p)}
                  disabled={!p.inStock}
                  className="w-full bg-primary text-primary-foreground text-xs font-bold py-2.5 px-3 rounded-xl hover:bg-primary/90 active:scale-95 transition-all disabled:opacity-50 shadow-sm"
                >
                  أضف للسلة
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default Compare;
