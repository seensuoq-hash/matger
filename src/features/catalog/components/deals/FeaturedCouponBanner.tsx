import { Percent } from "lucide-react";
import { toast } from "sonner";

interface FeaturedCouponBannerProps {
  coupon: any;
}

export const FeaturedCouponBanner = ({ coupon }: FeaturedCouponBannerProps) => {
  if (!coupon) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(coupon.code);
    toast.success("تم نسخ الكوبون");
  };

  return (
    <section className="animate-fade-in-up stagger-2">
      <div className="bg-card border border-border rounded-2xl p-5 md:p-6 flex items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
            <Percent className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="text-sm md:text-base font-bold text-foreground">
              كوبون خصم إضافي:{" "}
              <strong className="text-primary font-mono text-base">{coupon.code}</strong>
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              {coupon.description ||
                `احصل على خصم بقيمة ${coupon.discount_value}${
                  coupon.discount_type === "percentage" ? "%" : " SAR"
                } عند إتمام الشراء`}
            </p>
          </div>
        </div>
        <button
          onClick={handleCopy}
          className="bg-primary text-primary-foreground text-xs font-bold px-5 py-2.5 rounded-xl hover:bg-primary/90 transition-all active:scale-95 shrink-0"
        >
          نسخ الكوبون
        </button>
      </div>
    </section>
  );
};

export default FeaturedCouponBanner;
