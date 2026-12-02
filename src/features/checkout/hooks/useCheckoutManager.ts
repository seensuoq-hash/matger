import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import { useCurrency } from "@/contexts/CurrencyContext";
import { useDeliveryZones, useUserAddresses } from "@/hooks/useSupabaseQuery";
import { supabase } from "@/integrations/supabase/client";
import { uploadToStorage } from "@/lib/storage";
import { yemenExchanges } from "@/data/yemenData";
import { toast } from "sonner";

export interface CheckoutAddress {
  id: string;
  name: string;
  city: string;
  detail: string;
  phone: string;
  isDefault: boolean;
}

export const useCheckoutManager = () => {
  const navigate = useNavigate();
  const { items, subtotal, coupon, discount, discountAmount, clearCart } = useCart();
  const { format, currency, setCurrencyCode } = useCurrency();
  const { user } = useAuth();
  const { data: dbZones } = useDeliveryZones();
  const { data: savedAddresses } = useUserAddresses(user?.id);

  const [addresses, setAddresses] = useState<CheckoutAddress[]>([]);
  const [selectedAddress, setSelectedAddress] = useState("default");
  const [selectedPayment, setSelectedPayment] = useState("cod");
  const [selectedExchange, setSelectedExchange] = useState<string | null>(null);
  const [transferType, setTransferType] = useState<"name" | "account">("name");
  const [senderName, setSenderName] = useState("");
  const [senderPhone, setSenderPhone] = useState("");
  const [receiptImage, setReceiptImage] = useState<string | null>(null);
  const [receiptFile, setReceiptFile] = useState<File | null>(null);
  const [notes, setNotes] = useState("");
  const [step, setStep] = useState(0);
  const [copied, setCopied] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (savedAddresses && savedAddresses.length > 0) {
      setAddresses(
        savedAddresses.map((a) => ({
          id: a.id,
          name: a.recipient_name || a.title,
          city: a.city,
          detail: a.address_detail,
          phone: a.phone,
          isDefault: a.is_default,
        }))
      );
      const def = savedAddresses.find((a) => a.is_default) || savedAddresses[0];
      if (def) setSelectedAddress(def.id);
    } else if (user) {
      supabase
        .from("profiles")
        .select("full_name,phone,city,address")
        .eq("id", user.id)
        .maybeSingle()
        .then(({ data }) => {
          if (data && (data.city || data.address || data.full_name)) {
            setAddresses([
              {
                id: "default",
                name: data.full_name || "العنوان الأساسي",
                city: data.city || "صنعاء",
                detail: data.address || "",
                phone: data.phone || "",
                isDefault: true,
              },
            ]);
          }
        });
    }
  }, [user, savedAddresses]);

  const selectedAddr = addresses.find((a) => a.id === selectedAddress) || addresses[0];
  const zones = (dbZones || []).map((z: any) => ({
    city: z.city,
    fee: Number(z.fee),
    freeAbove: Number(z.free_above || 0),
    estimatedDays: z.estimated_days,
  }));
  const zone = zones.find((z) => z.city === selectedAddr?.city);
  const deliveryFee = zone ? (subtotal >= zone.freeAbove ? 0 : zone.fee) : 25;
  const afterDiscount = subtotal - discountAmount;
  const vat = afterDiscount * 0.15;
  const total = afterDiscount + deliveryFee + vat;
  const totalItems = items.reduce((sum, i) => sum + i.qty, 0);

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    toast.success(`تم نسخ ${label}`);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleReceiptUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setReceiptFile(file);
      const reader = new FileReader();
      reader.onload = (ev) => setReceiptImage(ev.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleNext = async () => {
    if (step === 1 && selectedPayment === "transfer" && !selectedExchange) {
      toast.error("يرجى اختيار الصرافة");
      return;
    }
    if (step < 2) {
      setStep(step + 1);
      return;
    }

    setSubmitting(true);
    try {
      const payMethod =
        selectedPayment === "cod"
          ? "كاش"
          : transferType === "name"
          ? "تحويل صرافة"
          : "حساب صرافة";
      const exchangeName = selectedExchange
        ? yemenExchanges.find((e) => e.id === selectedExchange)?.name
        : null;

      let uploadedReceiptUrl: string | null = null;
      if (receiptFile) {
        toast.info("جارِ رفع إشعار التحويل بأمان...");
        uploadedReceiptUrl = await uploadToStorage("receipts", receiptFile, user?.id || "orders");
      }

      const { data: orderRes, error: rpcError } = await supabase.rpc("create_order_securely", {
        p_items: items.map((i) => ({ product_id: i.product.id, qty: i.qty })),
        p_customer_name: selectedAddr?.name || "عميل",
        p_phone: selectedAddr?.phone || "",
        p_city: selectedAddr?.city || "صنعاء",
        p_address: selectedAddr?.detail || "",
        p_payment_method: payMethod,
        p_coupon_code: coupon || null,
        p_exchange_name: exchangeName,
        p_sender_name: senderName || null,
        p_sender_phone: senderPhone || null,
        p_receipt_url: uploadedReceiptUrl,
        p_notes: notes || null,
      });

      if (rpcError) throw rpcError;
      const orderData = orderRes as any;

      clearCart();
      navigate("/order-confirmation", {
        state: {
          orderNumber: orderData.order_number,
          orderId: orderData.order_id,
          total: orderData.total,
          paymentMethod: payMethod,
          estimatedDays: zone?.estimatedDays || "2-4 أيام عمل",
          address: selectedAddr
            ? {
                city: selectedAddr.city,
                detail: selectedAddr.detail,
                name: selectedAddr.name,
                phone: selectedAddr.phone,
              }
            : null,
        },
      });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "حدث خطأ غير متوقع أثناء إتمام الطلب";
      toast.error(message);
      console.error("Order submission failed", err);
    } finally {
      setSubmitting(false);
    }
  };

  return {
    navigate,
    items,
    subtotal,
    coupon,
    discount,
    discountAmount,
    afterDiscount,
    vat,
    total,
    totalItems,
    deliveryFee,
    zone,
    format,
    currency,
    setCurrencyCode,
    user,
    addresses,
    selectedAddress,
    setSelectedAddress,
    selectedAddr,
    selectedPayment,
    setSelectedPayment,
    selectedExchange,
    setSelectedExchange,
    transferType,
    setTransferType,
    senderName,
    setSenderName,
    senderPhone,
    setSenderPhone,
    receiptImage,
    notes,
    setNotes,
    step,
    setStep,
    copied,
    submitting,
    copyToClipboard,
    handleReceiptUpload,
    handleNext,
  };
};
