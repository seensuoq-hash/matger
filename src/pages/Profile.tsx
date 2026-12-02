import { ArrowRight, User, MapPin, CreditCard, Bell, LogOut, Heart, Package, Star, ChevronLeft, Gift, Moon, Sun, Info, Settings, Flame, RotateCcw, Shield, Users, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import AppLayout from "@/components/layout/AppLayout";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";

const menuSections = [
  {
    title: "طلباتي",
    items: [
      { icon: Package, label: "طلباتي", to: "/orders" },
      { icon: Heart, label: "المفضلة", to: "/wishlist" },
      { icon: Flame, label: "العروض", to: "/deals" },
      { icon: RotateCcw, label: "طلبات الإرجاع", to: "/return-request" },
    ],
  },
  {
    title: "حسابي",
    items: [
      { icon: Users, label: "نوع الحساب", to: "/customer-registration" },
      { icon: MapPin, label: "عناوين التوصيل", to: "/addresses" },
      { icon: CreditCard, label: "طرق الدفع", to: "/payment-methods" },
      { icon: Bell, label: "الإشعارات", to: "/notifications" },
    ],
  },
  {
    title: "عام",
    items: [
      { icon: Settings, label: "الإعدادات", to: "/settings" },
      { icon: Shield, label: "الشروط والأحكام", to: "/terms" },
      { icon: Info, label: "عن التطبيق", to: "/about" },
    ],
  },
];

const Profile = () => {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const [profile, setProfile] = useState<{ full_name: string; phone: string; loyalty_points: number } | null>(null);
  const [counts, setCounts] = useState({ orders: 0, wishlist: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { setLoading(false); return; }
    let mounted = true;
    Promise.all([
      supabase.from("profiles").select("full_name, phone, loyalty_points").eq("id", user.id).maybeSingle(),
      supabase.from("orders").select("id", { count: "exact", head: true }).eq("user_id", user.id),
      supabase.from("wishlist").select("id", { count: "exact", head: true }).eq("user_id", user.id),
    ]).then(([p, o, w]) => {
      if (!mounted) return;
      setProfile(p.data as any);
      setCounts({ orders: o.count ?? 0, wishlist: w.count ?? 0 });
      setLoading(false);
    }).catch(() => { if (mounted) setLoading(false); });
    return () => { mounted = false; };
  }, [user]);

  const handleSignOut = async () => {
    await signOut();
    navigate("/auth");
  };

  const toggleDarkMode = () => {
    document.documentElement.classList.toggle("dark");
  };

  if (loading) {
    return <AppLayout><div className="flex items-center justify-center py-20"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div></AppLayout>;
  }

  const displayName = profile?.full_name || user?.email?.split("@")[0] || "مستخدم";
  const displayPhone = profile?.phone || "";
  const loyaltyPoints = profile?.loyalty_points ?? 0;

  return (
    <AppLayout>
      {/* Mobile Header */}
      <header className="md:hidden bg-primary text-primary-foreground promo-header px-4 flex items-center justify-between h-[var(--nav-height)] sticky top-0 z-10">
        <button onClick={() => navigate(-1)} aria-label="رجوع" className="p-2.5 -m-2.5 flex items-center justify-center active:scale-95 transition-transform"><ArrowRight className="w-5 h-5" /></button>
        <p className="text-base font-bold">حسابي</p>
        <button onClick={() => navigate("/notifications")} aria-label="الإشعارات" className="relative p-2.5 -m-2.5 flex items-center justify-center active:scale-95 transition-transform">
          <Bell className="w-5 h-5" />
        </button>
      </header>

      {/* Desktop Header */}
      <div className="hidden md:flex items-center justify-between mb-6 pb-4 border-b border-border" dir="rtl">
        <div>
          <h1 className="text-2xl font-black text-foreground">الملف الشخصي والحساب</h1>
          <p className="text-xs text-muted-foreground mt-0.5">إدارة طلباتك، عناوين الشحن، وإعدادات الحساب</p>
        </div>
        <button onClick={toggleDarkMode} className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border text-xs font-semibold hover:bg-muted transition-colors">
          <Moon className="w-4 h-4 text-primary dark:hidden" />
          <Sun className="w-4 h-4 text-warning hidden dark:block" />
          <span>تبديل الوضع الليلي</span>
        </button>
      </div>

      <div className="px-4 md:px-0 space-y-6 pb-10" dir="rtl">
        {/* User Card & Stats */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-6 bg-card border border-border rounded-2xl p-5 shadow-sm flex items-center gap-4 animate-fade-in-up stagger-1 promo-card">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 promo-avatar">
              <User className="w-8 h-8 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="text-lg font-bold text-foreground truncate">{displayName}</h2>
              {displayPhone && <p className="text-xs text-muted-foreground" dir="ltr">+967 {displayPhone}</p>}
              <div className="flex items-center gap-1.5 mt-1.5 promo-accent-text">
                <Gift className="w-4 h-4 text-warning" />
                <span className="text-xs font-bold text-warning">{loyaltyPoints.toLocaleString("ar-YE")} نقطة مكافأة</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-6 grid grid-cols-2 gap-3 animate-fade-in-up stagger-2">
            {[
              { label: "الطلبات", value: counts.orders, to: "/orders" },
              { label: "المفضلة", value: counts.wishlist, to: "/wishlist" },
            ].map((stat) => (
              <div
                key={stat.label}
                onClick={() => navigate(stat.to)}
                className="bg-card border border-border rounded-2xl p-4 text-center shadow-sm hover:border-primary/50 cursor-pointer transition-all flex flex-col items-center justify-center promo-card"
              >
                <p className="text-xl md:text-2xl font-black text-primary">{stat.value}</p>
                <p className="text-[11px] text-muted-foreground mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Dark Mode Toggle */}
        <div className="md:hidden">
          <button onClick={toggleDarkMode} className="w-full bg-card rounded-xl px-4 py-3.5 flex items-center gap-3 shadow-sm active:scale-[0.98] transition-transform animate-fade-in-up stagger-3">
            <Moon className="w-5 h-5 text-primary dark:hidden" />
            <Sun className="w-5 h-5 text-warning hidden dark:block" />
            <span className="text-sm font-medium flex-1 text-right">الوضع الداكن</span>
            <div className="w-10 h-6 bg-muted dark:bg-primary rounded-full relative transition-colors">
              <div className="absolute top-0.5 left-0.5 dark:left-auto dark:right-0.5 w-5 h-5 bg-card rounded-full shadow transition-all" />
            </div>
          </button>
        </div>

        {/* Menu Sections (Mobile: stacked, Desktop: 3-column grid) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {menuSections.map((section, si) => (
            <div key={section.title} className={`space-y-2 animate-fade-in-up stagger-${Math.min(si + 3, 5)}`}>
              <h3 className="text-xs font-bold text-muted-foreground uppercase px-1">{section.title}</h3>
              <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden divide-y divide-border">
                {section.items.map(({ icon: Icon, label, to }) => (
                  <button
                    key={label}
                    onClick={() => navigate(to)}
                    className="w-full px-4 py-3.5 flex items-center gap-3 hover:bg-muted/40 active:bg-muted/60 transition-colors"
                  >
                    <Icon className="w-4 h-4 text-primary shrink-0 promo-icon" />
                    <span className="text-xs md:text-sm font-medium flex-1 text-right text-foreground">{label}</span>
                    <ChevronLeft className="w-4 h-4 text-muted-foreground" />
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {user && (
          <div className="pt-2 max-w-xs">
            <button
              onClick={handleSignOut}
              className="w-full bg-destructive/10 hover:bg-destructive/20 border border-destructive/20 rounded-xl px-4 py-3 flex items-center justify-center gap-2 transition-colors"
            >
              <LogOut className="w-4 h-4 text-destructive" />
              <span className="text-xs md:text-sm font-bold text-destructive">تسجيل الخروج من الحساب</span>
            </button>
          </div>
        )}
      </div>
    </AppLayout>
  );
};

export default Profile;
