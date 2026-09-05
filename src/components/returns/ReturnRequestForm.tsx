import React from "react";
import { Loader2 } from "lucide-react";
import { ReturnReasonStep } from "./ReturnReasonStep";
import { ReturnPhotosStep } from "./ReturnPhotosStep";
import { ReturnReviewStep } from "./ReturnReviewStep";

interface OrderContext {
  orderId?: string;
  orderNumber?: string;
  productName?: string;
  deliveredAt?: string;
}

interface ReturnRequestFormProps {
  orderCtx: OrderContext;
  step: number;
  setStep: (step: number) => void;
  productName: string;
  setProductName: (name: string) => void;
  selectedReason: string | null;
  setSelectedReason: (reason: string) => void;
  details: string;
  setDetails: (details: string) => void;
  images: string[];
  setImages: React.Dispatch<React.SetStateAction<string[]>>;
  handleImageUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: () => void;
  saving: boolean;
}

export const ReturnRequestForm: React.FC<ReturnRequestFormProps> = ({
  orderCtx,
  step,
  setStep,
  productName,
  setProductName,
  selectedReason,
  setSelectedReason,
  details,
  setDetails,
  images,
  setImages,
  handleImageUpload,
  handleSubmit,
  saving,
}) => {
  return (
    <div className="bg-card rounded-2xl border border-border p-6 shadow-sm space-y-6">
      <div className="flex items-center gap-2 pb-4 border-b border-border">
        {["سبب الإرجاع", "الصور والتفاصيل", "المراجعة والتأكيد"].map((s, i) => (
          <div key={s} className="flex items-center flex-1 last:flex-initial">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                i <= step
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {i < step ? "✓" : i + 1}
            </div>
            <span
              className={`mr-2 text-xs md:text-sm font-bold hidden sm:inline ${
                i <= step ? "text-foreground" : "text-muted-foreground"
              }`}
            >
              {s}
            </span>
            {i < 2 && (
              <div
                className={`flex-1 h-0.5 mx-2 rounded-full ${
                  i < step ? "bg-primary" : "bg-muted"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {step === 0 && (
        <ReturnReasonStep
          orderCtx={orderCtx}
          productName={productName}
          onProductNameChange={setProductName}
          selectedReason={selectedReason}
          onSelectReason={setSelectedReason}
        />
      )}

      {step === 1 && (
        <ReturnPhotosStep
          images={images}
          onRemoveImage={(idx) => setImages((prev) => prev.filter((_, j) => j !== idx))}
          onImageUpload={handleImageUpload}
          details={details}
          onDetailsChange={setDetails}
        />
      )}

      {step === 2 && (
        <ReturnReviewStep
          productName={productName}
          selectedReason={selectedReason}
          imagesCount={images.length}
          details={details}
        />
      )}

      {/* Desktop Action Buttons */}
      <div className="hidden md:flex items-center justify-between pt-4 border-t border-border">
        {step > 0 && (
          <button
            onClick={() => setStep(step - 1)}
            className="px-6 py-3 rounded-xl border border-border text-sm font-bold hover:bg-muted transition-colors"
          >
            السابق
          </button>
        )}
        <div className="flex-1" />
        <button
          onClick={() => {
            if (step < 2) setStep(step + 1);
            else handleSubmit();
          }}
          disabled={saving}
          className="px-8 py-3.5 bg-primary text-primary-foreground font-bold text-sm rounded-xl hover:bg-primary/90 transition-all shadow-md flex items-center gap-2 disabled:opacity-60"
        >
          {saving && <Loader2 className="w-4 h-4 animate-spin" />}
          {step === 2 ? "تأكيد وإرسال طلب الإرجاع" : "التالي"}
        </button>
      </div>
    </div>
  );
};

export default ReturnRequestForm;
