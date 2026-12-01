import { Star, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useProducts } from "@/hooks/useSupabaseQuery";
import { mapDbProduct } from "@/lib/productMapper";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";

interface Props {
  currentProductId?: string;
  title?: string;
  maxItems?: number;
}

const ProductSuggestions = ({ currentProductId, title = "عملاء اشتروا أيضاً", maxItems = 6 }: Props) => {
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { data: dbProducts, isLoading } = useProducts();

  if (isLoading) {
    return <div className="flex items-center justify-center py-6"><Loader2 className="h-5 w-5 animate-spin text-primary" /></div>;
  }

  const suggested = (dbProducts || [])
    .map(mapDbProduct)
    .filter((p) => p.id !== currentProductId && p.inStock)
    .sort(() => Math.random() - 0.5)
    .slice(0, maxItems);

  if (suggested.length === 0) return null;

  return (
    <section className="px-4 md:px-0 mb-8" dir="rtl">
      <h2 className="text-sm md:text-base font-bold mb-3 text-foreground">{title}</h2>
      <div className="flex gap-2.5 overflow-x-auto scrollbar-hide pb-1 md:grid md:grid-cols-4 md:gap-4 md:overflow-visible">
        {suggested.map((item) => (
          <div
            key={item.id}
            onClick={() => navigate(`/product/${item.id}`)}
            className="bg-card border border-border rounded-xl shadow-sm p-3 w-[calc(50%-5px)] md:w-auto shrink-0 cursor-pointer hover:border-primary/50 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="w-full aspect-square bg-secondary rounded-lg flex items-center justify-center mb-2 relative overflow-hidden">
                <img src={item.image} alt={item.name} className="w-3/4 h-3/4 object-contain" />
                {item.discount && (
                  <span className="absolute top-1 right-1 bg-destructive text-destructive-foreground text-[8px] md:text-[10px] font-bold px-1.5 py-0.5 rounded">
                    -{item.discount}%
                  </span>
                )}
              </div>
              <h3 className="text-xs font-semibold leading-tight mb-1 line-clamp-2 text-foreground">{item.name}</h3>
              <div className="flex items-center gap-0.5 mb-1.5">
                <Star className="w-3 h-3 fill-warning text-warning" />
                <span className="text-[11px] font-medium text-foreground">{item.rating}</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1 border-t border-border/60">
              <span className="text-xs md:text-sm font-black text-foreground">{item.price} ر.س</span>
              <button
                onClick={(e) => { e.stopPropagation(); addItem(item); toast.success("تمت الإضافة"); }}
                className="bg-primary text-primary-foreground text-[10px] md:text-xs font-bold px-3 py-1 rounded-lg hover:bg-primary/90 transition-all"
              >
                أضف
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductSuggestions;
