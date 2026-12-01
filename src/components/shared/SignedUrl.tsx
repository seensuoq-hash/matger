import { useEffect, useState } from "react";
import { getSignedStorageUrl } from "@/lib/storage";

/** Resolves a stored file reference (private bucket) to a temporary signed URL. */
export function useSignedUrl(value: string | null | undefined): string | null {
  const [url, setUrl] = useState<string | null>(null);
  useEffect(() => {
    let active = true;
    setUrl(null);
    getSignedStorageUrl(value).then((u) => {
      if (active) setUrl(u);
    });
    return () => {
      active = false;
    };
  }, [value]);
  return url;
}

type ImgProps = Omit<React.ImgHTMLAttributes<HTMLImageElement>, "src"> & { fileRef: string | null | undefined };

export const SignedUrlImage = ({ fileRef, alt = "", ...rest }: ImgProps) => {
  const url = useSignedUrl(fileRef);
  if (!url) return null;
  return <img src={url} alt={alt} {...rest} />;
};

type LinkProps = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { fileRef: string | null | undefined };

export const SignedUrlLink = ({ fileRef, children, ...rest }: LinkProps) => {
  const url = useSignedUrl(fileRef);
  if (!url) return <span className="text-muted-foreground text-[11px]">...</span>;
  return (
    <a href={url} target="_blank" rel="noreferrer" {...rest}>
      {children}
    </a>
  );
};
