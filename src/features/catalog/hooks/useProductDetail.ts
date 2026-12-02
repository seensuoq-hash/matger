import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import { useCompare } from "@/contexts/CompareContext";
import { useAuth } from "@/contexts/AuthContext";
import { useProducts, useWishlist, useProductReviews } from "@/hooks/useSupabaseQuery";
import { useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { mapDbProduct } from "@/lib/productMapper";

export const useProductDetail = (id?: string) => {
  const { data: dbProducts, isLoading } = useProducts();
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState<"details" | "compatibility" | "reviews">("details");
  const [userRating, setUserRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { addItem, totalItems } = useCart();
  const { addItem: addToCompare, isInCompare } = useCompare();
  const { user } = useAuth();
  const { data: wishlist } = useWishlist(user?.id);
  const { data: dbReviews, isLoading: reviewsLoading } = useProductReviews(id);

  // Reset qty when product changes
  useEffect(() => {
    setQty(1);
  }, [id]);

  const products = (dbProducts || []).map(mapDbProduct);
  const product = products.find((p) => p.id === id);
  const isFavorite = !!wishlist?.some((w) => w.product_id === product?.id);

  const handleAddToCart = () => {
    if (!product) return;
    addItem(product, qty);
    toast.success(`تمت إضافة ${product.name} إلى السلة`);
  };

  const handleCompare = () => {
    if (!product) return;
    if (addToCompare(product)) {
      toast.success("تمت الإضافة للمقارنة");
    } else {
      toast.error("يمكنك مقارنة 3 منتجات كحد أقصى");
    }
  };

  const handleToggleFavorite = async () => {
    if (!product) return;
    if (!user) {
      toast.error("يرجى تسجيل الدخول أولاً");
      navigate("/auth");
      return;
    }
    if (isFavorite) {
      const { error } = await supabase
        .from("wishlist")
        .delete()
        .eq("user_id", user.id)
        .eq("product_id", product.id);
      if (error) {
        toast.error("حدث خطأ");
        return;
      }
      queryClient.invalidateQueries({ queryKey: ["wishlist", user.id] });
      toast.success("تمت الإزالة من المفضلة");
    } else {
      const { error } = await supabase
        .from("wishlist")
        .insert({ user_id: user.id, product_id: product.id });
      if (error) {
        if (error.code === "23505") {
          toast.info("المنتج موجود في المفضلة بالفعل");
          return;
        }
        toast.error("حدث خطأ");
        return;
      }
      queryClient.invalidateQueries({ queryKey: ["wishlist", user.id] });
      toast.success("تمت الإضافة للمفضلة");
    }
  };

  const handleSubmitReview = async () => {
    if (!product) return;
    if (!user) {
      toast.error("يرجى تسجيل الدخول");
      navigate("/auth");
      return;
    }
    if (userRating === 0) return;
    const { error } = await supabase.from("product_reviews").insert({
      product_id: product.id,
      user_id: user.id,
      rating: userRating,
      comment: reviewText.trim(),
    });
    if (error) {
      toast.error("حدث خطأ في إرسال التقييم");
      return;
    }
    setUserRating(0);
    setReviewText("");
    queryClient.invalidateQueries({ queryKey: ["product_reviews", product.id] });
    queryClient.invalidateQueries({ queryKey: ["products"] });
    toast.success("تم إرسال التقييم بنجاح!");
  };

  return {
    isLoading,
    product,
    isFavorite,
    qty,
    setQty,
    activeTab,
    setActiveTab,
    userRating,
    setUserRating,
    reviewText,
    setReviewText,
    totalItems,
    isInCompare,
    dbReviews,
    reviewsLoading,
    handleAddToCart,
    handleCompare,
    handleToggleFavorite,
    handleSubmitReview,
  };
};
