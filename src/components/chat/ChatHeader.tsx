import { ArrowRight, Bot } from "lucide-react";

interface ChatHeaderProps {
  onBack: () => void;
}

export const ChatHeader = ({ onBack }: ChatHeaderProps) => {
  return (
    <>
      {/* Mobile Header */}
      <header className="md:hidden bg-primary text-primary-foreground promo-header px-4 flex items-center justify-between h-[var(--nav-height)] sticky top-0 z-10">
        <button onClick={onBack} aria-label="رجوع" className="p-2.5 -m-2.5 flex items-center justify-center active:scale-95 transition-transform">
          <ArrowRight className="w-5 h-5" />
        </button>
        <div className="text-center">
          <h1 className="text-sm font-bold">الدعم الفني والمبيعات</h1>
          <p className="text-[10px] opacity-80">اترك رسالتك وسيتم الرد عليها هنا</p>
        </div>
        <div className="w-5" />
      </header>

      {/* Desktop Header */}
      <div className="hidden md:flex items-center justify-between px-6 py-4 border-b border-border bg-muted/20">
        <div className="flex items-center gap-3.5">
          <div className="relative">
            <div className="w-11 h-11 rounded-2xl bg-primary/10 flex items-center justify-center text-primary promo-avatar">
              <Bot className="w-6 h-6" />
            </div>
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-success border-2 border-card rounded-full" />
          </div>
          <div>
            <h2 className="text-base font-bold text-foreground">فريق خدمة العملاء والدعم الفني</h2>
            <p className="text-xs text-muted-foreground">
              فريق الدعم يستقبل استفساراتك حول قطع الغيار وتتبع الطلبات
            </p>
          </div>
        </div>
        <button
          onClick={onBack}
          className="text-sm font-semibold text-muted-foreground hover:text-foreground flex items-center gap-1.5 transition-colors"
        >
          <ArrowRight className="w-4 h-4" /> رجوع
        </button>
      </div>
    </>
  );
};

export default ChatHeader;
