import { NavLink } from "react-router-dom";

export const navLinks = [
  { to: "/", label: "الرئيسية", end: true },
  { to: "/categories", label: "جميع الأقسام" },
  { to: "/deals", label: "العروض والتخفيضات" },
  { to: "/quote-request", label: "طلب تسعيرة خاصة" },
  { to: "/order-tracking", label: "تتبع طلبك" },
  { to: "/about", label: "عن المتجر" },
];

export const DesktopNavLinks = () => {
  return (
    <nav className="bg-card border-t border-border px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between h-10 text-xs">
        <div className="flex items-center gap-1 sm:gap-2">
          {navLinks.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-md font-medium transition-colors ${
                  isActive
                    ? "bg-primary/10 text-primary font-bold"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </div>

        <div className="text-muted-foreground text-[11px] hidden lg:block">
          <span>تواصل معنا: </span>
          <span className="font-semibold text-foreground" dir="ltr">
            +967 771 234 567
          </span>
        </div>
      </div>
    </nav>
  );
};

export default DesktopNavLinks;
