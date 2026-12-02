import { useState, useEffect } from "react";
import { Eye, EyeOff, Phone, Lock, User, ArrowLeft, Mail, Wrench } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useAuth, isSuperAdminEmail } from "@/contexts/AuthContext";

const Auth = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAdmin, isSuperAdmin } = useAuth();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      if (isSuperAdmin || isSuperAdminEmail(user.email)) {
        localStorage.setItem("is_admin_user", "true");
        navigate("/admin/super-admin", { replace: true });
        return;
      }
      const from = (location.state as any)?.from;
      navigate(from || (isAdmin ? "/admin" : "/"), { replace: true });
    }
  }, [user, isAdmin, isSuperAdmin, location.state, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) { toast.error("يرجى ملء جميع الحقول"); return; }
    setLoading(true);
    try {
      const cleanEmail = email.trim();
      const from = (location.state as any)?.from;
      if (mode === "register") {
        const { data, error } = await supabase.auth.signUp({
          email: cleanEmail,
          password,
          options: { data: { full_name: name, phone } },
        });
        if (error) throw error;
        if (!data.session) {
          await supabase.auth.signInWithPassword({ email: cleanEmail, password });
        }
        toast.success("تم إنشاء الحساب بنجاح!");
        if (isSuperAdminEmail(cleanEmail)) {
          localStorage.setItem("is_admin_user", "true");
          navigate("/admin/super-admin", { replace: true });
        } else {
          navigate(from || "/admin");
        }
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({ email: cleanEmail, password });
        if (error) throw error;
        toast.success("تم تسجيل الدخول بنجاح!");
        if (isSuperAdminEmail(cleanEmail) || isSuperAdminEmail(data.user?.email)) {
          localStorage.setItem("is_admin_user", "true");
          navigate("/admin/super-admin", { replace: true });
        } else {
          navigate(from || (isAdmin ? "/admin" : "/"));
        }
      }
    } catch (error: any) {
      toast.error(error.message || "حدث خطأ");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/`,
        },
      });
      if (error) {
        if (error.message?.includes("provider is not enabled") || (error as any)?.error_code === "validation_failed") {
          toast.error("تسجيل الدخول عبر Google غير مفعّل حالياً في لوحة تحكم Supabase. يرجى استخدام البريد الإلكتروني وكلمة المرور.", {
            duration: 6000,
          });
        } else {
          toast.error(error.message || "فشل تسجيل الدخول بواسطة Google");
        }
      }
    } catch (error: any) {
      toast.error(error?.message || "حدث خطأ أثناء الاتصال بمزود الدخول");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-muted/20 flex flex-col items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-md md:max-w-lg bg-card md:border md:border-border md:rounded-3xl md:shadow-lg overflow-hidden flex flex-col">
        <div className="bg-primary text-primary-foreground px-5 pt-6 pb-5 md:px-6 md:pt-10 md:pb-8 rounded-b-3xl md:rounded-none relative">
          <button onClick={() => navigate(-1)} className="absolute top-4 left-4 p-2 rounded-xl bg-primary-foreground/10 hover:bg-primary-foreground/20 active:scale-95 transition-all text-primary-foreground">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="text-center">
            <div className="w-12 h-12 md:w-16 md:h-16 bg-primary-foreground/20 rounded-2xl flex items-center justify-center mx-auto mb-2 md:mb-3 shadow-inner">
              <Wrench className="w-6 h-6 md:w-8 md:h-8" />
            </div>
            <h1 className="text-xl md:text-2xl font-black mb-1">قطع غيار اليمن</h1>
            <p className="text-sm opacity-85">بوابتك لقطع غيار السيارات الأصلية والمعتمدة</p>
          </div>
        </div>

        <div className="flex mx-5 mt-4 md:mx-6 md:mt-6 bg-muted rounded-xl p-1 gap-1" dir="rtl">
          <button onClick={() => setMode("login")} className={`flex-1 text-sm font-bold py-2.5 rounded-lg transition-all ${mode === "login" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}>
            تسجيل الدخول
          </button>
          <button onClick={() => setMode("register")} className={`flex-1 text-sm font-bold py-2.5 rounded-lg transition-all ${mode === "register" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}>
            حساب جديد
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-5 pt-4 md:px-6 md:pt-6 space-y-3.5 md:space-y-4 flex-1" dir="rtl">
          {mode === "register" && (
            <div className="space-y-4 animate-fade-in-up">
              <div>
                <label className="text-xs font-bold text-muted-foreground mb-1.5 block">الاسم الكامل</label>
                <div className="relative">
                  <User className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input value={name} onChange={(e) => setName(e.target.value)} className="w-full h-11 md:h-12 rounded-xl bg-background border border-border pr-10 pl-3 text-sm outline-none focus:border-primary transition-colors" placeholder="محمد أحمد..." />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-muted-foreground mb-1.5 block">رقم الهاتف (اختياري للتوصيل)</label>
                <div className="relative flex gap-2">
                  <div className="flex items-center gap-1 bg-background border border-border rounded-xl px-3 h-11 md:h-12 shrink-0">
                    <span className="text-sm">🇾🇪</span><span className="text-sm font-semibold">+967</span>
                  </div>
                  <input value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full h-11 md:h-12 rounded-xl bg-background border border-border px-3 text-sm outline-none focus:border-primary transition-colors" placeholder="7XXXXXXXX" type="tel" maxLength={9} />
                </div>
              </div>
            </div>
          )}

          <div className="animate-fade-in-up stagger-1">
            <label className="text-xs font-bold text-muted-foreground mb-1.5 block">البريد الإلكتروني</label>
            <div className="relative">
              <Mail className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="w-full h-11 md:h-12 rounded-xl bg-background border border-border pr-10 pl-3 text-sm outline-none focus:border-primary transition-colors" placeholder="name@example.com" />
            </div>
          </div>

          <div className="animate-fade-in-up stagger-2">
            <label className="text-xs font-bold text-muted-foreground mb-1.5 block">كلمة المرور</label>
            <div className="relative">
              <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input value={password} onChange={(e) => setPassword(e.target.value)} type={showPassword ? "text" : "password"} className="w-full h-11 md:h-12 rounded-xl bg-background border border-border pr-10 pl-10 text-sm outline-none focus:border-primary transition-colors" placeholder="أدخل كلمة المرور" />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute left-3 top-1/2 -translate-y-1/2">
                {showPassword ? <EyeOff className="w-4 h-4 text-muted-foreground" /> : <Eye className="w-4 h-4 text-muted-foreground" />}
              </button>
            </div>
          </div>

          <button type="submit" disabled={loading} className="w-full bg-primary text-primary-foreground font-bold text-sm py-3 md:py-3.5 rounded-xl hover:bg-primary/90 active:scale-[0.98] transition-all shadow-md disabled:opacity-50">
            {loading ? "جاري التحميل..." : mode === "login" ? "تسجيل الدخول" : "إنشاء حساب"}
          </button>

          {mode === "register" && (
            <p className="text-[11px] text-muted-foreground text-center leading-relaxed">
              بالتسجيل أنت توافق على <span className="text-primary font-semibold cursor-pointer" onClick={() => navigate("/terms")}>الشروط والأحكام</span> و<span className="text-primary font-semibold cursor-pointer" onClick={() => navigate("/terms")}>سياسة الخصوصية</span>
            </p>
          )}
        </form>

        <div className="px-5 py-4 md:px-6 md:py-6 space-y-3.5 md:space-y-4" dir="rtl">
          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-border" /><span className="text-xs text-muted-foreground">أو</span><div className="flex-1 h-px bg-border" />
          </div>
          <button onClick={handleGoogleSignIn} disabled={loading} className="w-full border border-border bg-background hover:bg-muted text-foreground font-semibold text-sm py-3 rounded-xl active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-50">
            <span className="text-lg font-bold">G</span>
            المتابعة مع Google
          </button>
        </div>
      </div>
      <p className="text-xs text-muted-foreground mt-4 text-center">
        <button onClick={() => navigate("/")} className="hover:underline">العودة إلى الصفحة الرئيسية للكتالوج</button>
      </p>
    </div>
  );
};

export default Auth;
