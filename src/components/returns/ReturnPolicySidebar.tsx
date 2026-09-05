import React from "react";

export const ReturnPolicySidebar: React.FC = () => {
  return (
    <div className="bg-card rounded-2xl border border-border p-5 shadow-sm space-y-3">
      <h3 className="text-sm font-bold text-foreground">شروط وضوابط سياسة الإرجاع</h3>
      <ul className="space-y-2 text-xs text-muted-foreground leading-relaxed">
        <li className="flex items-start gap-2">
          <span className="text-primary font-black">•</span>
          <span>يتاح تقديم طلب الإرجاع خلال 7 أيام من تاريخ استلام الشحنة.</span>
        </li>
        <li className="flex items-start gap-2">
          <span className="text-primary font-black">•</span>
          <span>يجب أن تكون القطعة في كرتونها وتغليفها الأصلي دون أي أثر للتركيب أو الاستخدام.</span>
        </li>
        <li className="flex items-start gap-2">
          <span className="text-primary font-black">•</span>
          <span>يتم استرداد المبلغ بنفس طريقة الدفع الأصلية أو كرصيد محفظة خلال 3 أيام من استلام القطعة.</span>
        </li>
      </ul>
    </div>
  );
};

export default ReturnPolicySidebar;
