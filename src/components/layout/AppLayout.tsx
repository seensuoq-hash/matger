import { ReactNode } from "react";
import BottomNav from "./BottomNav";
import DesktopNavbar from "./DesktopNavbar";
import DesktopFooter from "./DesktopFooter";

interface AppLayoutProps {
  children: ReactNode;
  containerClassName?: string;
}

const AppLayout = ({ children, containerClassName }: AppLayoutProps) => (
  <div className="min-h-screen flex flex-col bg-background text-foreground relative">
    {/* Desktop Top Navigation */}
    <DesktopNavbar />

    {/* Content Area: mobile max-w-md, desktop max-w-7xl */}
    <main className="flex-1 pb-[var(--bottom-nav-height)] md:pb-12">
      <div className={`max-w-md md:max-w-7xl mx-auto w-full md:px-6 lg:px-8 md:py-6 ${containerClassName || ""}`}>
        {children}
      </div>
    </main>

    {/* Desktop Footer */}
    <DesktopFooter />

    {/* Mobile Bottom Navigation */}
    <BottomNav />
  </div>
);

export default AppLayout;