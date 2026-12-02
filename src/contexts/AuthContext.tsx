import { createContext, useContext, useEffect, useState, useCallback, ReactNode } from "react";
import { User, Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

/**
 * Convenience hook that returns the DB-backed super-admin flag.
 * Admin access is gated purely on the user_roles table (via is_admin RPC /
 * direct table read). No email allowlists ship in the client bundle.
 */
export const useIsSuperAdmin = (): boolean => {
  const { isSuperAdmin } = useAuth();
  return isSuperAdmin;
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
      // 1. Direct SECURITY DEFINER check via is_admin RPC passing p_user_id
      const { data: adminRpc } = await (supabase.rpc as any)("is_admin", { p_user_id: userId });
      if (adminRpc === true) {
        setIsAdmin(true);
        setIsModerator(true);
        // The DB has no separate super_admin distinction in use: any row in
        // user_roles with an admin-level role grants full admin UI access.
        setIsSuperAdmin(true);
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
        const hasAdmin = roles.some((r) => r === "admin" || r === "super_admin");
        const hasMod = roles.some((r) => r === "admin" || r === "super_admin" || r === "moderator");
        const hasSuperAdmin = roles.some((r) => r === "admin" || r === "super_admin");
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
        setIsSuperAdmin(true);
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
        // Defer: awaiting supabase calls inside onAuthStateChange holds the
        // client's internal auth lock and stalls every later query.
        setTimeout(() => {
          if (isMounted) void checkRole(newUser.id, newUser.email);
        }, 0);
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