import { useState, useCallback, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { AppliedCoupon, safeParse } from "./cartTypes";

export const useCartCoupon = (subtotal: number) => {
  const [applied, setApplied] = useState<AppliedCoupon | null>(() =>
    safeParse<AppliedCoupon | null>(localStorage.getItem("cart_coupon"), null)
  );
  const [couponError, setCouponError] = useState<string | null>(null);

  // Persist coupon to localStorage
  useEffect(() => {
    try {
      if (applied) {
        localStorage.setItem("cart_coupon", JSON.stringify(applied));
      } else {
        localStorage.removeItem("cart_coupon");
      }
    } catch (e) {
      console.error("Failed to save coupon to localStorage", e);
    }
  }, [applied]);

  const applyCoupon = useCallback(async (code: string): Promise<boolean> => {
    const upper = code.toUpperCase().trim();
    if (!upper) {
      setCouponError("يرجى إدخال كود الكوبون");
      return false;
    }
    setCouponError(null);

    try {
      // Use secure RPC to validate the coupon without exposing all coupons
      const { data, error } = await supabase.rpc("validate_coupon", { p_code: upper });

      if (error) throw error;

      const result = (data ?? {}) as {
        valid?: boolean;
        reason?: string;
        min_order?: number;
        discount_type?: "percentage" | "fixed";
        discount_value?: number;
        code?: string;
        description?: string;
      };

      if (!result.valid) {
        const messages: Record<string, string> = {
          coupon_not_found: "كود الكوبون غير موجود أو غير مفعّل",
          coupon_expired: "انتهت صلاحية هذا الكوبون",
          coupon_max_uses: "تم استخدام هذا الكوبون للحد الأقصى",
        };
        setCouponError(messages[result.reason || ""] || "كود الكوبون غير صالح");
        return false;
      }

      // Validate min_order against current subtotal
      const minOrder = Number(result.min_order || 0);
      if (minOrder > 0 && subtotal < minOrder) {
        setCouponError(`الحد الأدنى للطلب ${minOrder} ر.س لاستخدام هذا الكوبون`);
        return false;
      }

      const discountType = (result.discount_type as "percentage" | "fixed") || "percentage";
      const rawValue = Number(result.discount_value) || 0;

      // Clamp values
      const discountValue =
        discountType === "percentage"
          ? Math.max(0, Math.min(100, rawValue))
          : Math.max(0, rawValue);

      setApplied({
        code: result.code || upper,
        discountType,
        discountValue,
        minOrder,
        description: result.description,
      });
      return true;
    } catch (err) {
      const message = err instanceof Error ? err.message : "حدث خطأ أثناء التحقق من الكوبون";
      console.error("Coupon validation failed:", err);
      setCouponError(message);
      return false;
    }
  }, [subtotal]);

  const removeCoupon = useCallback(() => {
    setApplied(null);
    setCouponError(null);
  }, []);

  return { applied, setApplied, couponError, setCouponError, applyCoupon, removeCoupon };
};
