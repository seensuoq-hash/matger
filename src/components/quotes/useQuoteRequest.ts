import { useState, useEffect } from "react";
import { vehicleMakes } from "@/data/products";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { uploadToStorage } from "@/lib/storage";
import { toast } from "sonner";

export interface QuoteFormState {
  make: string;
  model: string;
  year: string;
  partName: string;
  oem: string;
  notes: string;
  qty: string;
}

const emptyQuoteForm: QuoteFormState = {
  make: "",
  model: "",
  year: "",
  partName: "",
  oem: "",
  notes: "",
  qty: "1",
};

export const useQuoteRequest = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<"new" | "history">("new");
  const [myQuotes, setMyQuotes] = useState<any[]>([]);
  const [loadingQuotes, setLoadingQuotes] = useState(false);
  const [form, setForm] = useState<QuoteFormState>(emptyQuoteForm);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);

  // Fetch user's previous quotes
  useEffect(() => {
    if (!user) return;
    let mounted = true;
    (async () => {
      setLoadingQuotes(true);
      try {
        const { data, error } = await supabase
          .from("quote_requests")
          .select("*")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false });
        if (!error && data && mounted) {
          setMyQuotes(data);
        }
      } finally {
        if (mounted) setLoadingQuotes(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [user, submitted]);

  const handlePhotoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPhotoFile(file);
      const reader = new FileReader();
      reader.onload = (ev) => setPhotoPreview(ev.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    if (!form.partName.trim()) {
      toast.error("يرجى إدخال اسم القطعة");
      return;
    }
    setSaving(true);
    try {
      let photoUrl: string | null = null;
      if (photoFile) {
        toast.info("جارِ رفع صورة القطعة أو الاستمارة...");
        photoUrl = await uploadToStorage("quotes", photoFile, user?.id || "quotes");
      }

      const selectedMake = vehicleMakes.find((m) => m.id === form.make);
      const { error } = await supabase.from("quote_requests").insert({
        user_id: user?.id || null,
        vehicle_make: selectedMake?.name || form.make,
        vehicle_model: form.model,
        vehicle_year: form.year,
        part_name: form.partName.trim(),
        oem: form.oem.trim(),
        qty: parseInt(form.qty, 10) || 1,
        notes: form.notes.trim(),
        photo_url: photoUrl,
      });
      if (error) throw error;
      toast.success("تم إرسال طلب التسعير بنجاح، سنراجعه ونرد عليك قريباً");
      setSubmitted(true);
      setForm(emptyQuoteForm);
      setPhotoFile(null);
      setPhotoPreview(null);
      setActiveTab("history");
    } catch (err: any) {
      toast.error(err.message || "تعذر إرسال الطلب");
    } finally {
      setSaving(false);
    }
  };

  return {
    activeTab,
    setActiveTab,
    myQuotes,
    loadingQuotes,
    form,
    setForm,
    photoPreview,
    saving,
    handlePhotoSelect,
    handleSubmit,
  };
};
