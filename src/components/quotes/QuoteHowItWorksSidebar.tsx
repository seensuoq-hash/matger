import React from "react";
import { FileText } from "lucide-react";

export const QuoteHowItWorksSidebar: React.FC = () => {
  return (
    <div className="space-y-4 mb-6 md:mb-0">
      <div className="bg-primary/5 rounded-2xl border border-primary/20 p-4 md:p-5 space-y-3 promo-card">
        <h3 className="font-bold text-foreground text-sm flex items-center gap-2">
          <FileText className="w-5 h-5 text-primary" /> كيف يعمل طلب التسعير؟
        </h3>
        <p className="text-xs text-muted-foreground leading-relaxed">
          1. نقوم باستلام بيانات طلبك فوراً وتمريرها لفريق المشتريات والمستودعات المركزية.
        </p>
        <p className="text-xs text-muted-foreground leading-relaxed">
          2. يتم البحث في مخازننا ولدى الوكلاء المعتمدين لتوفير أفضل خيار جودة وسعر.
        </p>
        <p className="text-xs text-muted-foreground leading-relaxed">
          3. نرسل لك إشعاراً وعرض سعر مفصل ومباشر في صفحة محادثات الدعم والرسائل.
        </p>
      </div>

      <div className="bg-muted/30 rounded-2xl border border-border p-4 md:p-5 text-xs text-muted-foreground space-y-2 promo-card">
        <p className="font-bold text-foreground text-sm">⏱️ متوسط وقت الرد:</p>
        <p className="leading-relaxed">من 30 دقيقة إلى 3 ساعات عمل خلال أوقات الدوام الرسمي.</p>
      </div>
    </div>
  );
};

export default QuoteHowItWorksSidebar;
