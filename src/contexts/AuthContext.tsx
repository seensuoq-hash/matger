import { createContext, useContext, useEffect, useState, useCallback, ReactNode } from "react";
import { User, Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

export const SUPER_ADMIN_EMAILS = ["2030.karim2@gmail.com"];

export const isSuperAdminEmail = (email?: string | null) => {
  if (!email) return false;
  return SUPER_ADMIN_EMAILS.includes(email.trim().toLowerCase());
};

/**
 * Convenience hook that returns the effective super-admin flag,
 * combining the DB-backed `isSuperAdmin` state and the static email allowlist.
 * Use this anywhere you need to gate super-admin only features.
 */
export const useIsSuperAdmin = (): boolean => {
  const { user, isSuperAdmin } = useAuth();
  return isSuperAdmin || isSuperAdminEmail(user?.email);
};
interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  isAdmin: boolean;
  isModerator: boolean;
  isSuperAdmin: boolean;
  signOut: () => Promise<void>;
  refreshRole: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    try {
      return localStorage.getItem("is_admin_user") === "true";
    } catch {
      return false;
    }
  });
  const [isModerator, setIsModerator] = useState<boolean>(() => {
    try {
      return localStorage.getItem("is_moderator_user") === "true";
    } catch {
      return false;
    }
  });
  const [isSuperAdmin, setIsSuperAdmin] = useState<boolean>(() => {
    try {
      return localStorage.getItem("is_super_admin_user") === "true";
    } catch {
      return false;
    }
  });

  const checkRole = useCallback(async (userId: string, email?: string | null) => {
    try {
      if (isSuperAdminEmail(email)) {
        setIsAdmin(true);
        setIsModerator(true);
        setIsSuperAdmin(true);
        localStorage.setItem("is_admin_user", "true");
        return true;
      }

      // 1. Direct SECURITY DEFINER check via is_admin RPC passing p_user_id
      const { data: adminRpc } = await (supabase.rpc as any)("is_admin", { p_user_id: userId });
      if (adminRpc === true) {
        setIsAdmin(true);
        setIsModerator(true);
        setIsSuperAdmin(isSuperAdminEmail(email));
        localStorage.setItem("is_admin_user", "true");
        return true;
      }

      // 2. Direct table check
      const { data, error } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", userId);

      if (!error && data && data.length > 0) {
        const roles = data.map((r: { role: string }) => r.role);
        const hasAdmin = roles.some((r) => r === "admin" || r === "super_admin") || isSuperAdminEmail(email);
        const hasMod = roles.some((r) => r === "admin" || r === "super_admin" || r === "moderator") || isSuperAdminEmail(email);
        const hasSuperAdmin = roles.some((r) => r === "super_admin") || isSuperAdminEmail(email);
        setIsAdmin(hasAdmin);
        setIsModerator(hasMod);
        setIsSuperAdmin(hasSuperAdmin);
        localStorage.setItem("is_admin_user", hasAdmin ? "true" : "false");
        localStorage.setItem("is_moderator_user", hasMod ? "true" : "false");
        localStorage.setItem("is_super_admin_user", hasSuperAdmin ? "true" : "false");
        return hasAdmin;
      }

      // 3. If no admin role found, try claiming if first user
      const { data: claimed } = await (supabase.rpc as any)("claim_admin_if_first");
      if (claimed === true) {
        setIsAdmin(true);
        setIsModerator(true);
        setIsSuperAdmin(isSuperAdminEmail(email));
        localStorage.setItem("is_admin_user", "true");
        return true;
      }

      setIsAdmin(false);
      setIsModerator(false);
      setIsSuperAdmin(false);
      localStorage.setItem("is_admin_user", "false");
      localStorage.setItem("is_moderator_user", "false");
      localStorage.setItem("is_super_admin_user", "false");
      return false;
    } catch (err) {
      console.error("Failed to check user role:", err);
      return false;
    }
  }, []);

  const refreshRole = useCallback(async () => {
    if (user?.id) {
      await checkRole(user.id, user.email);
    }
  }, [user?.id, user?.email, checkRole]);

  useEffect(() => {
    let isMounted = true;

    // Listen for auth state changes (automatically fires INITIAL_SESSION on subscribe)
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, newSession) => {
      if (!isMounted) return;

      const newUser = newSession?.user ?? null;
      setSession(newSession);
      setUser(newUser);

      if (newUser) {
        if (isSuperAdminEmail(newUser.email)) {
          setIsAdmin(true);
          setIsModerator(true);
          setIsSuperAdmin(true);
          localStorage.setItem("is_admin_user", "true");
          localStorage.setItem("is_moderator_user", "true");
          localStorage.setItem("is_super_admin_user", "true");
        }
        await checkRole(newUser.id, newUser.email);
      } else {
        setIsAdmin(false);
        setIsModerator(false);
        setIsSuperAdmin(false);
        localStorage.setItem("is_admin_user", "false");
        localStorage.setItem("is_moderator_user", "false");
        localStorage.setItem("is_super_admin_user", "false");
      }

      if (isMounted) setLoading(false);
    });

    // Safety timeout: ensure loading state never hangs
    const timer = setTimeout(() => {
      if (isMounted) {
        setLoading(false);
      }
    }, 2000);

    return () => {
      isMounted = false;
      clearTimeout(timer);
      subscription.unsubscribe();
    };
  }, [checkRole]);

  const signOut = useCallback(async () => {
    try {
      await supabase.auth.signOut();
    } catch (err) {
      console.error("Sign out failed:", err);
    } finally {
      setUser(null);
      setSession(null);
      setIsAdmin(false);
      setIsModerator(false);
      setIsSuperAdmin(false);
      localStorage.setItem("is_admin_user", "false");
      localStorage.setItem("is_moderator_user", "false");
      localStorage.setItem("is_super_admin_user", "false");
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, session, loading, isAdmin, isModerator, isSuperAdmin, signOut, refreshRole }}>
      {children}
    </AuthContext.Provider>
  );
};