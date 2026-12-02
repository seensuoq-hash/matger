import React, { useState, useEffect } from "react";
import { Heart } from "lucide-react";
import ShareButton from "@/components/shared/ShareButton";

interface ProductImageShowcaseProps {
  product: {
    name: string;
    image: string;
    extraImages?: string[];
    price: number;
    oem: string;
    discount?: number;
  };
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

export const ProductImageShowcase: React.FC<ProductImageShowcaseProps> = ({
  product,
  isFavorite,
  onToggleFavorite,
}) => {
  const images = [product.image, ...(product.extraImages || [])].filter(
    (u, i, a) => !!u && a.indexOf(u) === i
  );
  const [active, setActive] = useState(0);
  useEffect(() => setActive(0), [product.image]);
  const current = images[active] || product.image;
  return (
    <div className="bg-card border border-border rounded-2xl p-3 md:p-8 flex items-center justify-center relative shadow-sm">
      <div className="aspect-[16/10] md:aspect-square w-full flex items-center justify-center overflow-hidden">
        <img
          src={current}
          alt={product.name}
          className="max-h-44 md:max-h-80 object-contain"
        />
      </div>
      {images.length > 1 && (
        <div className="absolute bottom-2 inset-x-0 flex justify-center gap-2" dir="ltr">
          {images.map((u, i) => (
            <button
              key={u}
              type="button"
              onClick={() => setActive(i)}
              className={`w-10 h-10 md:w-12 md:h-12 rounded-md border bg-background overflow-hidden ${
                i === active ? "border-primary ring-2 ring-primary/40" : "border-border opacity-80"
              }`}
              aria-label={`صورة ${i + 1}`}
            >
              <img src={u} alt="" loading="lazy" className="w-full h-full object-contain" />
            </button>
          ))}
        </div>
      )}
      {product.discount && (
        <span className="absolute top-3 right-3 md:top-4 md:right-4 bg-destructive text-destructive-foreground text-xs font-black px-2.5 py-1 rounded-md shadow-sm">
          خصم {product.discount}%
        </span>
      )}
      <div className="absolute top-3 left-3 md:top-4 md:left-4 flex items-center gap-2">
        <button
          onClick={onToggleFavorite}
          className="w-9 h-9 rounded-full bg-background/80 backdrop-blur-sm border border-border flex items-center justify-center hover:text-destructive transition-colors shadow-sm"
          title="المفضلة"
        >
          <Heart
            className={`w-4 h-4 ${
              isFavorite ? "fill-destructive text-destructive" : "text-muted-foreground"
            }`}
          />
        </button>
        <ShareButton
          title={product.name}
          text={`${product.name} - SAR ${product.price} | OEM: ${product.oem}`}
        />
      </div>
    </div>
  );
};

export default ProductImageShowcase;
