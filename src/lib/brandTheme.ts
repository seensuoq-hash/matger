// Brand theme switch: "default" (current Seen branding) or "promo" (faithful
// to the Seen brand mockups). Persisted in localStorage, applied to
// document.documentElement as data-brand-theme so CSS can restyle components.

export type BrandTheme = "default" | "promo";

const KEY = "brand_theme";

export const getBrandTheme = (): BrandTheme => {
  try {
    return localStorage.getItem(KEY) === "promo" ? "promo" : "default";
  } catch {
    return "default";
  }
};

export const applyBrandTheme = (theme: BrandTheme) => {
  if (theme === "promo") {
    document.documentElement.setAttribute("data-brand-theme", "promo");
  } else {
    document.documentElement.removeAttribute("data-brand-theme");
  }
};

export const setBrandTheme = (theme: BrandTheme) => {
  try {
    if (theme === "promo") localStorage.setItem(KEY, "promo");
    else localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
  applyBrandTheme(theme);
};

export const isPromoTheme = () => getBrandTheme() === "promo";

export const togglePromoTheme = (): boolean => {
  const next = !isPromoTheme();
  setBrandTheme(next ? "promo" : "default");
  return next;
};

// Apply as early as possible to avoid a flash of the wrong theme.
applyBrandTheme(getBrandTheme());
