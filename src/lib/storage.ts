import { supabase } from "@/integrations/supabase/client";

export type StorageBucket = "product-images" | "receipts" | "documents" | "returns" | "quotes";

const PRIVATE_BUCKETS: StorageBucket[] = ["receipts", "documents", "returns", "quotes"];
const SIGNED_URL_SECONDS = 3600;

/**
 * Uploads a file to a Supabase storage bucket.
 * Public bucket (product-images): returns the public URL.
 * Private buckets: returns a `storage://<bucket>/<path>` reference; resolve it with getSignedStorageUrl() when showing it.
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

  if (PRIVATE_BUCKETS.includes(bucket)) {
    return `storage://${bucket}/${filePath}`;
  }
  const { data } = supabase.storage.from(bucket).getPublicUrl(filePath);
  return data.publicUrl;
}

/** Extracts { bucket, path } from a `storage://` reference or an old public URL of a private bucket. */
function parseStorageRef(value: string): { bucket: StorageBucket; path: string } | null {
  const m = value.match(/^storage:\/\/([^/]+)\/(.+)$/) || value.match(/\/storage\/v1\/object\/(?:public|sign)\/([^/]+)\/([^?]+)/);
  if (!m) return null;
  const bucket = m[1] as StorageBucket;
  if (!PRIVATE_BUCKETS.includes(bucket)) return null;
  return { bucket, path: decodeURIComponent(m[2]) };
}

/** Returns a temporary signed URL for a private file reference. Other URLs are returned unchanged. */
export async function getSignedStorageUrl(value: string | null | undefined): Promise<string | null> {
  if (!value) return null;
  const ref = parseStorageRef(value);
  if (!ref) return value;
  const { data, error } = await supabase.storage.from(ref.bucket).createSignedUrl(ref.path, SIGNED_URL_SECONDS);
  if (error || !data?.signedUrl) return null;
  return data.signedUrl;
}
