import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { uploadToStorage } from "@/lib/storage";
import { toast } from "sonner";

export interface OrderContext {
  orderId?: string;
  orderNumber?: string;
  productName?: string;
  deliveredAt?: string;
}

export const useReturnRequest = (orderCtx: OrderContext) => {
  const { user } = useAuth();

  const [activeTab, setActiveTab] = useState<"new" | "history">("new");
  const [myReturns, setMyReturns] = useState<any[]>([]);
  const [loadingReturns, setLoadingReturns] = useState(false);
  const [productName, setProductName] = useState(orderCtx.productName || "");
  const [selectedReason, setSelectedReason] = useState<string | null>(null);
  const [details, setDetails] = useState("");
  const [images, setImages] = useState<string[]>([]);
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [step, setStep] = useState(0);
  const [saving, setSaving] = useState(false);

  // Fetch previous return requests
  useEffect(() => {
    if (!user) return;
    let mounted = true;
    (async () => {
      setLoadingReturns(true);
      try {
        const { data, error } = await supabase
          .from("returns")
          .select("*")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false });
        if (!error && data && mounted) {
          setMyReturns(data);
        }
      } finally {
        if (mounted) setLoadingReturns(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [user]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    const newFiles = Array.from(files).slice(0, 4 - imageFiles.length);
    setImageFiles((prev) => [...prev, ...newFiles]);

    newFiles.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (ev) => setImages((prev) => [...prev, ev.target?.result as string]);
      reader.readAsDataURL(file);
    });
  };

  const handleSubmit = async () => {
    if (!selectedReason) {
      toast.error("يرجى اختيار سبب الإرجاع");
      return;
    }
    if (!productName.trim()) {
      toast.error("يرجى إدخال اسم المنتج");
      return;
    }
    setSaving(true);
    try {
      const uploadedUrls: string[] = [];
      if (imageFiles.length > 0) {
        toast.info("جارِ رفع صور فحص القطعة...");
        for (const file of imageFiles) {
          const url = await uploadToStorage("returns", file, user?.id || "returns");
          uploadedUrls.push(url);
        }
      }

      const { error } = await supabase.from("returns").insert({
        user_id: user?.id || null,
        order_id: orderCtx.orderId || null,
        return_number: `RET-${Date.now().toString().slice(-6)}`,
        product_name: productName.trim(),
        reason: selectedReason,
        notes: details || null,
        photo_urls: uploadedUrls,
      });
      if (error) throw error;
      toast.success("تم إرسال طلب الإرجاع بنجاح! سيتم مراجعته خلال 48 ساعة");
      setActiveTab("history");
    } catch (err: any) {
      toast.error(err.message || "تعذر إرسال طلب الإرجاع");
    } finally {
      setSaving(false);
    }
  };

  return {
    activeTab,
    setActiveTab,
    myReturns,
    loadingReturns,
    productName,
    setProductName,
    selectedReason,
    setSelectedReason,
    details,
    setDetails,
    images,
    setImages,
    step,
    setStep,
    saving,
    handleImageUpload,
    handleSubmit,
  };
};
