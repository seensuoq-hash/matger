import { supabase } from "../supabase/client";
import type { Provider } from "@supabase/supabase-js";

type SupportedProvider = "google" | "apple" | "microsoft" | "lovable";

type SignInOptions = {
  redirect_uri?: string;
  extraParams?: Record<string, string>;
};

type SignInResult =
  | { error: { message: string } }
  | { redirected: boolean; provider: SupportedProvider; redirectTo?: string };

/**
 * Provider alias: the underlying OAuth provider used when "lovable" is requested.
 * Some deployments route "lovable" through Google for SSO. Override here if needed.
 */
const LOVABLE_PROVIDER_ALIAS: Provider = "google";

const VALID_PROVIDERS = new Set<SupportedProvider>(["google", "apple", "microsoft", "lovable"]);

export const lovable = {
  auth: {
    /**
     * Sign in with OAuth via Supabase Auth.
     * Returns an object indicating whether the user was redirected.
     */
    signInWithOAuth: async (
      provider: SupportedProvider,
      opts?: SignInOptions
    ): Promise<SignInResult> => {
      if (!VALID_PROVIDERS.has(provider)) {
        return { error: { message: `مزود غير مدعوم: ${provider}` } };
      }

      // Resolve alias (e.g. "lovable" → "google")
      const targetProvider: Provider =
        provider === "lovable" ? LOVABLE_PROVIDER_ALIAS : (provider as Provider);

      try {
        const { error } = await supabase.auth.signInWithOAuth({
          provider: targetProvider,
          options: {
            redirectTo: opts?.redirect_uri || window.location.origin,
            ...(opts?.extraParams || {}),
          },
        });

        if (error) {
          return { error: { message: error.message } };
        }

        // Supabase signInWithOAuth performs the redirect on success; we don't reach
        // the next line in the browser when the redirect happens.
        return { redirected: true, provider, redirectTo: opts?.redirect_uri };
      } catch (err) {
        const message = err instanceof Error ? err.message : "فشل تسجيل الدخول";
        return { error: { message } };
      }
    },
  },
};