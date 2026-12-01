import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Home, SearchX } from "lucide-react";
import AppLayout from "@/components/layout/AppLayout";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <AppLayout>
      <div className="flex flex-col items-center justify-center text-center py-20 px-4" dir="rtl">
        <div className="w-20 h-20 rounded-3xl bg-primary/10 text-primary flex items-center justify-center mb-5">
          <SearchX className="w-10 h-10" />
        </div>
        <h1 className="text-4xl font-black text-foreground mb-2">404</h1>
        <p className="text-lg font-bold text-foreground mb-1">الصفحة غير موجودة</p>
        <p className="text-sm text-muted-foreground mb-6">
          الرابط الذي تبحث عنه غير صحيح أو أن المنتج لم يعد متوفرًا.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground hover:bg-primary/90 transition-colors"
        >
          <Home className="w-4 h-4" />
          العودة إلى الرئيسية
        </Link>
      </div>
    </AppLayout>
  );
};

export default NotFound;
