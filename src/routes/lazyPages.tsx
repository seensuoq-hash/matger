import { lazy } from "react";
import { Loader2 } from "lucide-react";

// Page loading indicator
export const PageLoader = () => (
  <div className="flex items-center justify-center min-h-[60vh] w-full" dir="rtl">
    <div className="flex flex-col items-center gap-3">
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
      <span className="text-xs text-muted-foreground font-medium">جاري التحميل...</span>
    </div>
  </div>
);

// Eagerly loaded entry page for instant LCP
import Index from "@/features/catalog/pages/Index";
export { Index };

// Lazy-loaded Feature Pages
export const ProductDetail = lazy(() => import("@/features/catalog/pages/ProductDetail"));
export const Search = lazy(() => import("@/features/catalog/pages/Search"));
export const Categories = lazy(() => import("@/features/catalog/pages/Categories"));
export const Deals = lazy(() => import("@/features/catalog/pages/Deals"));

export const Cart = lazy(() => import("@/features/cart/pages/Cart"));
export const Checkout = lazy(() => import("@/features/checkout/pages/Checkout"));
export const OrderConfirmation = lazy(() => import("@/features/checkout/pages/OrderConfirmation"));

export const Orders = lazy(() => import("@/pages/Orders"));
export const OrderTracking = lazy(() => import("@/pages/OrderTracking"));
export const ReturnRequest = lazy(() => import("@/pages/ReturnRequest"));

export const Auth = lazy(() => import("@/features/auth/pages/Auth"));
export const Profile = lazy(() => import("@/pages/Profile"));
export const CustomerRegistration = lazy(() => import("@/pages/CustomerRegistration"));

export const PaymentMethods = lazy(() => import("@/pages/PaymentMethods"));
export const Addresses = lazy(() => import("@/pages/Addresses"));

export const AdminDashboard = lazy(() => import("@/features/admin/pages/AdminDashboard"));
export const AdminProducts = lazy(() => import("@/features/admin/pages/AdminProducts"));
export const AdminOrders = lazy(() => import("@/features/admin/pages/AdminOrders"));
export const AdminCustomers = lazy(() => import("@/features/admin/pages/AdminCustomers"));
export const AdminDelivery = lazy(() => import("@/features/admin/pages/AdminDelivery"));
export const AdminReturns = lazy(() => import("@/features/admin/pages/AdminReturns"));
export const AdminReports = lazy(() => import("@/features/admin/pages/AdminReports"));
export const AdminSettings = lazy(() => import("@/features/admin/pages/AdminSettings"));
export const AdminNotifications = lazy(() => import("@/features/admin/pages/AdminNotifications"));
export const AdminCoupons = lazy(() => import("@/features/admin/pages/AdminCoupons"));
export const AdminCategories = lazy(() => import("@/features/admin/pages/AdminCategories"));
export const AdminInventory = lazy(() => import("@/features/admin/pages/AdminInventory"));
export const AdminActivityLog = lazy(() => import("@/features/admin/pages/AdminActivityLog"));
export const AdminQuotes = lazy(() => import("@/features/admin/pages/AdminQuotes"));
export const SuperAdmin = lazy(() => import("@/features/admin/pages/SuperAdmin"));

export const Compare = lazy(() => import("@/pages/Compare"));
export const VehicleSelect = lazy(() => import("@/pages/VehicleSelect"));
export const Wishlist = lazy(() => import("@/pages/Wishlist"));
export const Notifications = lazy(() => import("@/pages/Notifications"));
export const Chat = lazy(() => import("@/pages/Chat"));
export const QuoteRequest = lazy(() => import("@/pages/QuoteRequest"));
export const About = lazy(() => import("@/pages/About"));
export const Brand = lazy(() => import("@/pages/Brand"));
export const Onboarding = lazy(() => import("@/pages/Onboarding"));
export const Settings = lazy(() => import("@/pages/Settings"));
export const Terms = lazy(() => import("@/pages/Terms"));
export const NotFound = lazy(() => import("@/pages/NotFound"));
