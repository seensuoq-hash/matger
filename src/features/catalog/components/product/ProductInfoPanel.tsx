import React from "react";
import { Star, Check, Minus, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface ProductInfoPanelProps {
  product: {
    id: string;
    name: string;
    category: string;
    brand: string;
    oem: string;
    rating: number;
    reviews: number;
    inStock: boolean;
    price: number;
    oldPrice?: number;
    compat?: string[];
  };
  qty: number;
  setQty: (qty: number) => void;
  isInCompare: boolean;
  onCompare: () => void;
  onAddToCart: () => void;
}

export const ProductInfoPanel: React.FC<ProductInfoPanelProps> = ({
  product,
  qty,
  setQty,
  isInCompare,
  onCompare,
  onAddToCart,
}) => {
  const navigate = useNavigate();

  return (
    <div className="px-4 md:px-0 pt-3 md:pt-0 space-y-3 md:space-y-4 md:col-span-7">
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-primary/10 text-primary">
          {product.category}
        </span>
        <span className="text-xs text-muted-foreground">
          المصنع: <strong className="text-foreground">{product.brand}</strong>
        </span>
        <span className="text-xs text-muted-foreground">
          كود القطعة: <strong className="text-foreground">OEM {product.oem}</strong>
        </span>
      </div>

      <h1 className="text-lg md:text-2xl lg:text-3xl font-black text-foreground leading-tight">
        {product.name}
      </h1>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${
                i < Math.floor(product.rating) ? "fill-warning text-warning" : "text-muted"
              }`}
            />
          ))}
          <span className="text-xs font-bold text-foreground mr-1">{product.rating}</span>
        </div>
        <span className="text-xs text-muted-foreground">
          ({product.reviews} تقييم من المشترين)
        </span>
        <span className="text-border">|</span>
        <span
          className={`text-xs font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 ${
            product.inStock
              ? "text-success bg-success/10"
              : "text-destructive bg-destructive/10"
          }`}
        >
          {product.inStock ? (
            <>
              <Check className="w-3.5 h-3.5" /> متوفر بالمخزون
            </>
          ) : (
            "غير متوفر حالياً"
          )}
        </span>
      </div>

      {/* Pricing Box */}
      <div className="bg-muted/40 border border-border rounded-xl p-3 md:p-4 space-y-1.5 md:space-y-2">
        <div className="flex items-baseline gap-3">
          <span className="text-xl md:text-3xl font-black text-foreground promo-price">
            SAR {product.price.toFixed(2)}
          </span>
          {product.oldPrice && (
            <span className="text-sm text-muted-foreground line-through">
              SAR {product.oldPrice}
            </span>
          )}
        </div>
        <p className="text-xs text-muted-foreground">
          السعر يشمل ضريبة القيمة المضافة (15%) وضمان القطعة الرسمي
        </p>
      </div>

      {/* Compatibility Highlight */}
      {product.compat && product.compat.length > 0 && (
        <div className="bg-card border border-border rounded-xl p-3 md:p-3.5">
          <p className="text-xs font-bold text-foreground mb-1">متوافق مع الموديلات التالية:</p>
          <div className="flex flex-wrap gap-1.5">
            {product.compat.map((c: string) => (
              <span
                key={c}
                className="text-xs bg-secondary px-2 py-0.5 rounded-md text-secondary-foreground font-medium"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Purchase & Quantity Controls */}
      <div className="pt-1 md:pt-2 space-y-2.5 md:space-y-3">
        <div className="flex items-center gap-4">
          <span className="text-xs font-bold text-foreground">الكمية:</span>
          <div className="flex items-center border border-border rounded-lg overflow-hidden bg-card">
            <button
              onClick={() => setQty(Math.max(1, qty - 1))}
              className="w-9 h-9 md:w-10 md:h-10 flex items-center justify-center hover:bg-muted active:bg-muted/80 transition-colors"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-12 text-center text-sm font-bold text-foreground">{qty}</span>
            <button
              onClick={() => setQty(qty + 1)}
              className="w-9 h-9 md:w-10 md:h-10 flex items-center justify-center hover:bg-muted active:bg-muted/80 transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
          <button
            onClick={onCompare}
            className={`text-xs font-semibold px-3 py-2 rounded-lg border transition-colors ${
              isInCompare
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card text-muted-foreground border-border hover:text-foreground"
            }`}
          >
            {isInCompare ? "✓ تمت الإضافة للمقارنة" : "➕ إضافة للمقارنة"}
          </button>
        </div>

        <div className="flex gap-3 pt-2">
          <button
            onClick={onAddToCart}
            disabled={!product.inStock}
            className="flex-1 bg-primary text-primary-foreground font-bold text-sm py-2.5 px-4 md:py-3.5 md:px-6 rounded-xl hover:bg-primary/90 transition-all shadow-sm active:scale-[0.98] disabled:opacity-50 promo-cta"
          >
            أضف إلى السلة — SAR {(product.price * qty).toFixed(2)}
          </button>
          <button
            onClick={() => navigate("/quote-request")}
            className="flex-1 bg-secondary text-secondary-foreground border border-border font-bold text-sm py-2.5 px-4 md:py-3.5 md:px-6 rounded-xl hover:bg-muted transition-all active:scale-[0.98]"
          >
            طلب تسعيرة خاصة
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductInfoPanel;
