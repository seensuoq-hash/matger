import React from "react";
import { Camera } from "lucide-react";

interface ReturnPhotosStepProps {
  images: string[];
  onRemoveImage: (index: number) => void;
  onImageUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  details: string;
  onDetailsChange: (details: string) => void;
}

export const ReturnPhotosStep: React.FC<ReturnPhotosStepProps> = ({
  images,
  onRemoveImage,
  onImageUpload,
  details,
  onDetailsChange,
}) => {
  return (
    <section className="space-y-4 animate-fade-in">
      <div>
        <label className="block text-sm font-bold mb-2">
          صور توضيحية للمنتج أو العيب (حتى 4 صور)
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {images.map((img, i) => (
            <div
              key={i}
              className="relative aspect-square rounded-xl overflow-hidden border border-border group"
            >
              <img src={img} alt="" className="w-full h-full object-cover" />
              <button
                onClick={() => onRemoveImage(i)}
                className="absolute top-1.5 left-1.5 w-6 h-6 bg-destructive rounded-full flex items-center justify-center text-destructive-foreground text-xs font-bold shadow-md hover:scale-105 transition-transform"
              >
                ×
              </button>
            </div>
          ))}
          {images.length < 4 && (
            <label className="aspect-square bg-background border-2 border-dashed border-border rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-primary transition-colors">
              <Camera className="w-6 h-6 text-muted-foreground mb-1" />
              <span className="text-xs text-muted-foreground">إضافة صورة</span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={onImageUpload}
                multiple
              />
            </label>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-bold mb-2">تفاصيل إضافية عن المشكلة</label>
        <textarea
          value={details}
          onChange={(e) => onDetailsChange(e.target.value)}
          className="w-full h-28 bg-background border border-border rounded-xl p-3.5 text-sm outline-none resize-none placeholder:text-muted-foreground focus:border-primary transition-colors"
          placeholder="اشرح لنا تفاصيل المشكلة أو عدم التطابق بدقة لمساعدتنا على معالجة طلبك سريعاً..."
        />
      </div>
    </section>
  );
};
