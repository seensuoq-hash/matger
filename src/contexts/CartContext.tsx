import { createContext, useContext, useState, ReactNode, useCallback, useEffect } from "react";
import { Product } from "@/data/products";
import { supabase } from "@/integrations/supabase/client";

const MAX_QTY_PER_ITEM = 99;

export interface CartItem {
  product: Product;
  qty: number;
}

interface AppliedCoupon {
  code: string;
  discountType: "percentage" | "fixed";
  discountValue: number;
  minOrder?: number;
  description?: string;
}

interface CartContextType {
  items: CartItem[];
  addItem: (product: Product, qty?: number) => boolean;
  removeItem: (productId: string) => void;
  updateQty: (productId: string, qty: number) => boolean;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  coupon: string | null;
  /** Effective percentage for legacy display. Fixed-amount coupons return 0 here; use discountAmount instead. */
  discount: number;
  /** Computed monetary discount applied to subtotal. */
  discountAmount: number;
  applyCoupon: (code: string) => Promise<boolean>;
  removeCoupon: () => void;
  couponError: string | null;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const safeParse = <T,>(raw: string | null, fallback: T): T => {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
};

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>(() => safeParse<CartItem[]>(localStorage.getItem("cart_items"), []));
  const [applied, setApplied] = useState<AppliedCoupon | null>(() => safeParse<AppliedCoupon | null>(localStorage.getItem("cart_coupon"), null));
  const [couponError, setCouponError] = useState<string | null>(null);

  // Sync with localStorage
  useEffect(() => {
    try {
      localStorage.setItem("cart_items", JSON.stringify(items));
    } catch (e) {
      console.error("Failed to save cart to localStorage", e);
    }
  }, [items]);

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

  const addItem = useCallback((product: Product, qty = 1): boolean => {
    if (qty < 1) return false;

    let success = true;
    setItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        const newQty = Math.min(existing.qty + qty, MAX_QTY_PER_ITEM);
        if (newQty === existing.qty) success = false;
        return prev.map((i) => (i.product.id === product.id ? { ...i, qty: newQty } : i));
      }
      const clampedQty = Math.min(qty, MAX_QTY_PER_ITEM);
      return [...prev, { product, qty: clampedQty }];
    });
    return success;
  }, []);

  const removeItem = useCallback((productId: string) => {
    setItems((prev) => prev.filter((i) => i.product.id !== productId));
  }, []);

  const updateQty = useCallback((productId: string, qty: number): boolean => {
    if (qty < 1) {
      removeItem(productId);
      return true;
    }
    let success = true;
    setItems((prev) => {
      const clamped = Math.min(qty, MAX_QTY_PER_ITEM);
      if (clamped !== qty) success = false;
      return prev.map((i) => (i.product.id === productId ? { ...i, qty: clamped } : i));
    });
    return success;
  }, [removeItem]);

  const clearCart = useCallback(() => {
    setItems([]);
    setApplied(null);
    setCouponError(null);
    try {
      localStorage.removeItem("cart_items");
      localStorage.removeItem("cart_coupon");
    } catch {
      /* ignore */
    }
  }, []);

  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.qty, 0);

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

  const totalItems = items.reduce((sum, i) => sum + i.qty, 0);

  const discountAmount = applied
    ? applied.discountType === "percentage"
      ? Math.min(subtotal * (applied.discountValue / 100), subtotal)
      : Math.min(applied.discountValue, subtotal)
    : 0;

  const discount = applied?.discountType === "percentage" ? applied.discountValue : 0;

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQty,
        clearCart,
        totalItems,
        subtotal,
        coupon: applied?.code ?? null,
        discount,
        discountAmount,
        applyCoupon,
        removeCoupon,
        couponError,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
};