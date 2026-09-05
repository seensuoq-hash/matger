import { Link } from "react-router-dom";
import { Truck, ShieldCheck, Headphones, ChevronDown } from "lucide-react";
import { useCurrency } from "@/contexts/CurrencyContext";
import { currencies } from "@/data/yemenData";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export const DesktopTopUtilityBar = () => {
  const { currency, setCurrencyCode } = useCurrency();

  return (
    <div className="bg-muted/50 border-b border-border text-xs text-muted-foreground py-1.5 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-1.5">
            <Truck className="w-3.5 h-3.5 text-primary" />
            <span>شحن سريع ومضمون لجميع المناطق</span>
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-primary" />
            <span>قطع أصلية ومعتمدة 100% مع الضمان</span>
          </span>
          <span className="flex items-center gap-1.5">
            <Headphones className="w-3.5 h-3.5 text-primary" />
            <span>دعم فني متخصص لمساعدتك في اختيار القطعة</span>
          </span>
        </div>

        <div className="flex items-center gap-4">
          {/* Currency Selector */}
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-1 hover:text-foreground transition-colors cursor-pointer outline-none">
              <span>{currency.flag}</span>
              <span>
                {currency.code} ({currency.symbol})
              </span>
              <ChevronDown className="w-3 h-3 opacity-60" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-40">
              <DropdownMenuLabel className="text-xs">اختر العملة</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {currencies.map((c) => (
                <DropdownMenuItem
                  key={c.code}
                  onClick={() => setCurrencyCode(c.code)}
                  className="flex items-center justify-between text-xs cursor-pointer"
                >
                  <span>
                    {c.flag} {c.name}
                  </span>
                  <span className="font-bold">{c.code}</span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <span className="text-border">|</span>
          <Link to="/terms" className="hover:text-foreground transition-colors">
            الشروط والأحكام
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DesktopTopUtilityBar;
