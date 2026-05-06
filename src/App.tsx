import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CartProvider } from "@/contexts/CartContext";
import { CompareProvider } from "@/contexts/CompareContext";
import { CurrencyProvider } from "@/contexts/CurrencyContext";
import { AuthProvider } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";

// Feature: Catalog
import Index from "@/features/catalog/pages/Index";
import ProductDetail from "@/features/catalog/pages/ProductDetail";
import Search from "@/features/catalog/pages/Search";
import Categories from "@/features/catalog/pages/Categories";
import Deals from "@/features/catalog/pages/Deals";

// Feature: Cart & Checkout
import Cart from "@/features/cart/pages/Cart";
import Checkout from "@/features/checkout/pages/Checkout";
import OrderConfirmation from "@/features/checkout/pages/OrderConfirmation";

// Feature: Orders
import Orders from "./pages/Orders";
import OrderTracking from "./pages/OrderTracking";
import ReturnRequest from "./pages/ReturnRequest";

// Feature: Auth & Customer
import Auth from "@/features/auth/pages/Auth";
import Profile from "./pages/Profile";
import CustomerRegistration from "./pages/CustomerRegistration";

// Feature: Payment & Shipping
import PaymentMethods from "./pages/PaymentMethods";
import Addresses from "./pages/Addresses";

// Feature: Admin
import AdminDashboard from "@/features/admin/pages/AdminDashboard";
import AdminProducts from "@/features/admin/pages/AdminProducts";
import AdminOrders from "@/features/admin/pages/AdminOrders";
import AdminCustomers from "@/features/admin/pages/AdminCustomers";
import AdminDelivery from "@/features/admin/pages/AdminDelivery";
import AdminReturns from "@/features/admin/pages/AdminReturns";
import AdminReports from "@/features/admin/pages/AdminReports";
import AdminSettings from "@/features/admin/pages/AdminSettings";
import AdminNotifications from "@/features/admin/pages/AdminNotifications";
import AdminCoupons from "@/features/admin/pages/AdminCoupons";
import AdminCategories from "@/features/admin/pages/AdminCategories";
import AdminInventory from "@/features/admin/pages/AdminInventory";
import AdminActivityLog from "@/features/admin/pages/AdminActivityLog";

// Feature: Other
import Compare from "./pages/Compare";
import VehicleSelect from "./pages/VehicleSelect";
import Wishlist from "./pages/Wishlist";
import Notifications from "./pages/Notifications";
import Chat from "./pages/Chat";
import QuoteRequest from "./pages/QuoteRequest";
import About from "./pages/About";
import Onboarding from "./pages/Onboarding";
import Settings from "./pages/Settings";
import Terms from "./pages/Terms";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <BrowserRouter>
        <AuthProvider>
          <CurrencyProvider>
            <CartProvider>
              <CompareProvider>
                <Toaster />
                <Sonner />
                <Routes>
                  {/* Public routes */}
                  <Route path="/" element={<Index />} />
                  <Route path="/product/:id" element={<ProductDetail />} />
                  <Route path="/categories" element={<Categories />} />
                  <Route path="/search" element={<Search />} />
                  <Route path="/deals" element={<Deals />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/terms" element={<Terms />} />
                  <Route path="/onboarding" element={<Onboarding />} />
                  <Route path="/auth" element={<Auth />} />
                  <Route path="/vehicle-select" element={<VehicleSelect />} />
                  <Route path="/compare" element={<Compare />} />
                  <Route path="/customer-registration" element={<CustomerRegistration />} />

                  {/* Authenticated routes */}
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
                  <Route path="/order-confirmation" element={<ProtectedRoute><OrderConfirmation /></ProtectedRoute>} />
                  <Route path="/orders" element={<ProtectedRoute><Orders /></ProtectedRoute>} />
                  <Route path="/order-tracking/:id" element={<ProtectedRoute><OrderTracking /></ProtectedRoute>} />
                  <Route path="/wishlist" element={<ProtectedRoute><Wishlist /></ProtectedRoute>} />
                  <Route path="/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
                  <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
                  <Route path="/addresses" element={<ProtectedRoute><Addresses /></ProtectedRoute>} />
                  <Route path="/payment-methods" element={<ProtectedRoute><PaymentMethods /></ProtectedRoute>} />
                  <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
                  <Route path="/chat" element={<ProtectedRoute><Chat /></ProtectedRoute>} />
                  <Route path="/quote-request" element={<ProtectedRoute><QuoteRequest /></ProtectedRoute>} />
                  <Route path="/return-request" element={<ProtectedRoute><ReturnRequest /></ProtectedRoute>} />

                  {/* Admin routes — require admin role */}
                  <Route path="/admin" element={<ProtectedRoute requireAdmin><AdminDashboard /></ProtectedRoute>} />
                  <Route path="/admin/products" element={<ProtectedRoute requireAdmin><AdminProducts /></ProtectedRoute>} />
                  <Route path="/admin/inventory" element={<ProtectedRoute requireAdmin><AdminInventory /></ProtectedRoute>} />
                  <Route path="/admin/categories" element={<ProtectedRoute requireAdmin><AdminCategories /></ProtectedRoute>} />
                  <Route path="/admin/orders" element={<ProtectedRoute requireAdmin><AdminOrders /></ProtectedRoute>} />
                  <Route path="/admin/customers" element={<ProtectedRoute requireAdmin><AdminCustomers /></ProtectedRoute>} />
                  <Route path="/admin/coupons" element={<ProtectedRoute requireAdmin><AdminCoupons /></ProtectedRoute>} />
                  <Route path="/admin/delivery" element={<ProtectedRoute requireAdmin><AdminDelivery /></ProtectedRoute>} />
                  <Route path="/admin/returns" element={<ProtectedRoute requireAdmin><AdminReturns /></ProtectedRoute>} />
                  <Route path="/admin/notifications" element={<ProtectedRoute requireAdmin><AdminNotifications /></ProtectedRoute>} />
                  <Route path="/admin/reports" element={<ProtectedRoute requireAdmin><AdminReports /></ProtectedRoute>} />
                  <Route path="/admin/activity" element={<ProtectedRoute requireAdmin><AdminActivityLog /></ProtectedRoute>} />
                  <Route path="/admin/settings" element={<ProtectedRoute requireAdmin><AdminSettings /></ProtectedRoute>} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </CompareProvider>
            </CartProvider>
          </CurrencyProvider>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
