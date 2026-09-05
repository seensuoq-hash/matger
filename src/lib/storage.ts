import { supabase } from "@/integrations/supabase/client";

export type StorageBucket = "product-images" | "receipts" | "documents" | "returns" | "quotes";

/**
 * Uploads a file to a specified Supabase storage bucket and returns its public URL.
 */
export async function uploadToStorage(
  bucket: StorageBucket,
  file: File | Blob,
  pathPrefix = ""
): Promise<string> {
  const extension = file instanceof File ? file.name.split(".").pop() || "png" : "jpg";
  const uniqueName = `${Date.now()}_${Math.random().toString(36).slice(2, 9)}.${extension}`;
  const filePath = pathPrefix ? `${pathPrefix.replace(/\/$/, "")}/${uniqueName}` : uniqueName;

  const { error } = await supabase.storage.from(bucket).upload(filePath, file, {
    cacheControl: "3600",
    upsert: false,
  });

  if (error) {
    console.error(`Upload to bucket ${bucket} failed:`, error);
    throw new Error(error.message || "فشل رفع الملف إلى السيرفر");
  }

  const { data } = supabase.storage.from(bucket).getPublicUrl(filePath);
  return data.publicUrl;
}
