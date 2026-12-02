import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from "react";
import { currencies as fallbackCurrencies, Currency } from "@/data/yemenData";
import { supabase } from "@/integrations/supabase/client";

const STORAGE_KEY = "selected_currency_code";

interface CurrencyContextType {
  currency: Currency;
  currencies: Currency[];
  setCurrencyCode: (code: string) => void;
  convert: (amountInSAR: number) => number;
  format: (amountInSAR: number) => string;
  refreshRates: () => Promise<void>;
  loading: boolean;
  error: string | null;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

export const CurrencyProvider = ({ children }: { children: ReactNode }) => {
  const [currencyList, setCurrencyList] = useState<Currency[]>(fallbackCurrencies);
  const [currency, setCurrency] = useState<Currency>(() => {
    try {
      const savedCode = localStorage.getItem(STORAGE_KEY);
      const found = fallbackCurrencies.find((c) => c.code === savedCode);
      return found || fallbackCurrencies[0];
    } catch {
      return fallbackCurrencies[0];
    }
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchRates = useCallback(async () => {
    try {
      setLoading(true);
      const { data, error: dbError } = await supabase
        .from("exchange_rates")
        .select("*")
        .order("code");

      if (dbError) throw dbError;

      if (data && data.length > 0) {
        const mapped: Currency[] = data.map((d) => ({
          code: d.code,
          name: d.name,
          symbol: d.symbol,
          flag: d.flag || "🌐",
          rate: Number(d.rate) || 1,
        }));
        setCurrencyList(mapped);

        // Try to preserve the previously selected currency
        setCurrency((prev) => {
          const found = mapped.find((c) => c.code === prev.code);
          if (found) return found;
          // Prefer SAR as default; fall back to first
          return mapped.find((c) => c.code === "SAR") || mapped[0] || prev;
        });
        setError(null);
      } else {
        // Empty table - use fallback currencies
        setError("لم يتم العثور على أسعار صرف في قاعدة البيانات");
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      console.error("Failed to load exchange rates:", message);
      setError(message);
      // Keep fallback currencies on error
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRates();
  }, [fetchRates]);

  const setCurrencyCode = useCallback((code: string) => {
    const found = currencyList.find((c) => c.code === code);
    if (found) {
      setCurrency(found);
      try {
        localStorage.setItem(STORAGE_KEY, code);
      } catch (err) {
        console.error("Failed to persist currency selection:", err);
      }
    }
  }, [currencyList]);

  const convert = useCallback(
    (amountInSAR: number) => {
      if (typeof amountInSAR !== "number" || isNaN(amountInSAR)) return 0;
      return amountInSAR * currency.rate;
    },
    [currency]
  );

  const format = useCallback(
    (amountInSAR: number) => {
      if (typeof amountInSAR !== "number" || isNaN(amountInSAR)) {
        return `0.00 ${currency.symbol}`;
      }
      const converted = amountInSAR * currency.rate;
      const formatted = converted.toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
      return `${formatted} ${currency.symbol}`;
    },
    [currency]
  );

  return (
    <CurrencyContext.Provider
      value={{
        currency,
        currencies: currencyList,
        setCurrencyCode,
        convert,
        format,
        refreshRates: fetchRates,
        loading,
        error,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (!context) throw new Error("useCurrency must be used within CurrencyProvider");
  return context;
};