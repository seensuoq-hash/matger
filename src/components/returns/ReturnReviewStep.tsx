import React from "react";
import { AlertTriangle } from "lucide-react";

interface ReturnReviewStepProps {
  productName: string;
  selectedReason: string | null;
  imagesCount: number;
  details: string;
}

export const ReturnReviewStep: React.FC<ReturnReviewStepProps> = ({
  productName,
  selectedReason,
  imagesCount,
  details,
}) => {
  return (
    <section className="space-y-4 animate-fade-in">
      <div className="bg-warning/10 rounded-2xl p-4 border border-warning/20 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-warning shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-bold text-warning mb-0.5">ملاحظة بشأن المراجعة</p>
          <p className="text-xs text-muted-foreground leading-relaxed">
            سيتم مراجعة بيانات وفحص صور القطعة من قبل قسم الجودة خلال 24-48 ساعة، وسيتم إرسال
            مندوب لاستلامها في حال الموافقة.
          </p>
        </div>
      </div>

      <div className="bg-background rounded-2xl p-4 border border-border space-y-2.5 text-sm">
        <h3 className="font-bold text-base pb-2 border-b border-border">
          ملخص بيانات طلب الإرجاع
        </h3>
        <div className="flex justify-between">
          <span className="text-muted-foreground">المنتج</span>
          <span className="font-bold">{productName}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">سبب الإرجاع</span>
          <span className="font-semibold text-primary">{selectedReason}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">عدد الصور المرفقة</span>
          <span className="font-semibold">{imagesCount} صور</span>
        </div>
        {details && (
          <div className="pt-2 border-t border-border">
            <span className="text-xs text-muted-foreground block mb-1">الملاحظات:</span>
            <p className="text-xs text-foreground bg-muted/40 p-2.5 rounded-lg">{details}</p>
          </div>
        )}
      </div>
    </section>
  );
};
