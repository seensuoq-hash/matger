import { lazy, Suspense } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CartProvider } from "@/contexts/CartContext";
import { CompareProvider } from "@/contexts/CompareContext";
import { CurrencyProvider } from "@/contexts/CurrencyContext";
import { AuthProvider } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import MaintenanceGuard from "@/components/MaintenanceGuard";
import ErrorBoundary from "@/components/ErrorBoundary";
import { Loader2 } from "lucide-react";

// Page loading indicator
const PageLoader = () => (
  <div className="flex items-center justify-center min-h-[60vh] w-full" dir="rtl">
    <div className="flex flex-col items-center gap-3">
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
      <span className="text-xs text-muted-foreground font-medium">جاري التحميل...</span>
    </div>
  </div>
);

// Eagerly loaded entry page for instant LCP
import Index from "@/features/catalog/pages/Index";

// Lazy-loaded Feature Pages
const ProductDetail = lazy(() => import("@/features/catalog/pages/ProductDetail"));
const Search = lazy(() => import("@/features/catalog/pages/Search"));
const Categories = lazy(() => import("@/features/catalog/pages/Categories"));
const Deals = lazy(() => import("@/features/catalog/pages/Deals"));

const Cart = lazy(() => import("@/features/cart/pages/Cart"));
const Checkout = lazy(() => import("@/features/checkout/pages/Checkout"));
const OrderConfirmation = lazy(() => import("@/features/checkout/pages/OrderConfirmation"));

const Orders = lazy(() => import("./pages/Orders"));
const OrderTracking = lazy(() => import("./pages/OrderTracking"));
const ReturnRequest = lazy(() => import("./pages/ReturnRequest"));

const Auth = lazy(() => import("@/features/auth/pages/Auth"));
const Profile = lazy(() => import("./pages/Profile"));
const CustomerRegistration = lazy(() => import("./pages/CustomerRegistration"));

const PaymentMethods = lazy(() => import("./pages/PaymentMethods"));
const Addresses = lazy(() => import("./pages/Addresses"));

const AdminDashboard = lazy(() => import("@/features/admin/pages/AdminDashboard"));
const AdminProducts = lazy(() => import("@/features/admin/pages/AdminProducts"));
const AdminOrders = lazy(() => import("@/features/admin/pages/AdminOrders"));
const AdminCustomers = lazy(() => import("@/features/admin/pages/AdminCustomers"));
const AdminDelivery = lazy(() => import("@/features/admin/pages/AdminDelivery"));
const AdminReturns = lazy(() => import("@/features/admin/pages/AdminReturns"));
const AdminReports = lazy(() => import("@/features/admin/pages/AdminReports"));
const AdminSettings = lazy(() => import("@/features/admin/pages/AdminSettings"));
const AdminNotifications = lazy(() => import("@/features/admin/pages/AdminNotifications"));
const AdminCoupons = lazy(() => import("@/features/admin/pages/AdminCoupons"));
const AdminCategories = lazy(() => import("@/features/admin/pages/AdminCategories"));
const AdminInventory = lazy(() => import("@/features/admin/pages/AdminInventory"));
const AdminActivityLog = lazy(() => import("@/features/admin/pages/AdminActivityLog"));
const AdminQuotes = lazy(() => import("@/features/admin/pages/AdminQuotes"));
const SuperAdmin = lazy(() => import("@/features/admin/pages/SuperAdmin"));

const Compare = lazy(() => import("./pages/Compare"));
const VehicleSelect = lazy(() => import("./pages/VehicleSelect"));
const Wishlist = lazy(() => import("./pages/Wishlist"));
const Notifications = lazy(() => import("./pages/Notifications"));
const Chat = lazy(() => import("./pages/Chat"));
const QuoteRequest = lazy(() => import("./pages/QuoteRequest"));
const About = lazy(() => import("./pages/About"));
const Brand = lazy(() => import("./pages/Brand"));
const Onboarding = lazy(() => import("./pages/Onboarding"));
const Settings = lazy(() => import("./pages/Settings"));
const Terms = lazy(() => import("./pages/Terms"));
const NotFound = lazy(() => import("./pages/NotFound"));

// Create a single QueryClient instance with sensible defaults
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000, // 30s
      gcTime: 5 * 60_000, // 5 min
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <AuthProvider>
          <CurrencyProvider>
            <CartProvider>
              <CompareProvider>
                <Toaster />
                <Sonner />
                <MaintenanceGuard>
                  <ErrorBoundary>
                    <Suspense fallback={<PageLoader />}>
                      <Routes>
                      {/* Public routes */}
                      <Route path="/" element={<Index />} />
                      <Route path="/product/:id" element={<ProductDetail />} />
                      <Route path="/categories" element={<Categories />} />
                      <Route path="/search" element={<Search />} />
                      <Route path="/deals" element={<Deals />} />
                      <Route path="/about" element={<About />} />
                      <Route path="/brand" element={<Brand />} />
                      <Route path="/terms" element={<Terms />} />
                      <Route path="/onboarding" element={<Onboarding />} />
                      <Route path="/auth" element={<Auth />} />
                      <Route path="/vehicle-select" element={<VehicleSelect />} />
                      <Route path="/compare" element={<Compare />} />
                      <Route path="/customer-registration" element={<CustomerRegistration />} />

                      {/* Authenticated routes */}
                      <Route path="/cart" element={<Cart />} />
                      <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
                      <Route
                        path="/order-confirmation"
                        element={<ProtectedRoute><OrderConfirmation /></ProtectedRoute>}
                      />
                      <Route path="/orders" element={<ProtectedRoute><Orders /></ProtectedRoute>} />
                      <Route path="/order-tracking" element={<OrderTracking />} />
                      <Route path="/order-tracking/:id" element={<OrderTracking />} />
                      <Route path="/wishlist" element={<ProtectedRoute><Wishlist /></ProtectedRoute>} />
                      <Route path="/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
                      <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
                      <Route path="/addresses" element={<ProtectedRoute><Addresses /></ProtectedRoute>} />
                      <Route
                        path="/payment-methods"
                        element={<ProtectedRoute><PaymentMethods /></ProtectedRoute>}
                      />
                      <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
                      <Route path="/chat" element={<ProtectedRoute><Chat /></ProtectedRoute>} />
                      <Route path="/quote-request" element={<ProtectedRoute><QuoteRequest /></ProtectedRoute>} />
                      <Route path="/return-request" element={<ProtectedRoute><ReturnRequest /></ProtectedRoute>} />

                      {/* Admin routes — split between staff (admin+moderator) and admin-only */}
                      <Route
                        path="/admin"
                        element={<ProtectedRoute requireStaff><AdminDashboard /></ProtectedRoute>}
                      />
                      {/* Staff-accessible operational routes */}
                      <Route
                        path="/admin/products"
                        element={<ProtectedRoute requireStaff><AdminProducts /></ProtectedRoute>}
                      />
                      <Route
                        path="/admin/orders"
                        element={<ProtectedRoute requireStaff><AdminOrders /></ProtectedRoute>}
                      />
                      <Route
                        path="/admin/quotes"
                        element={<ProtectedRoute requireStaff><AdminQuotes /></ProtectedRoute>}
                      />
                      <Route
                        path="/admin/customers"
                        element={<ProtectedRoute requireStaff><AdminCustomers /></ProtectedRoute>}
                      />
                      <Route
                        path="/admin/returns"
                        element={<ProtectedRoute requireStaff><AdminReturns /></ProtectedRoute>}
                      />
                      <Route
                        path="/admin/delivery"
                        element={<ProtectedRoute requireStaff><AdminDelivery /></ProtectedRoute>}
                      />
                      <Route
                        path="/admin/notifications"
                        element={<ProtectedRoute requireStaff><AdminNotifications /></ProtectedRoute>}
                      />
                      {/* Admin-only sensitive routes */}
                      <Route
                        path="/admin/inventory"
                        element={<ProtectedRoute requireAdmin><AdminInventory /></ProtectedRoute>}
                      />
                      <Route
                        path="/admin/categories"
                        element={<ProtectedRoute requireAdmin><AdminCategories /></ProtectedRoute>}
                      />
                      <Route
                        path="/admin/coupons"
                        element={<ProtectedRoute requireAdmin><AdminCoupons /></ProtectedRoute>}
                      />
                      <Route
                        path="/admin/reports"
                        element={<ProtectedRoute requireAdmin><AdminReports /></ProtectedRoute>}
                      />
                      <Route
                        path="/admin/activity"
                        element={<ProtectedRoute requireAdmin><AdminActivityLog /></ProtectedRoute>}
                      />
                      <Route
                        path="/admin/settings"
                        element={<ProtectedRoute requireAdmin><AdminSettings /></ProtectedRoute>}
                      />
                      {/* Super admin only */}
                      <Route
                        path="/admin/super-admin"
                        element={<ProtectedRoute requireSuperAdmin><SuperAdmin /></ProtectedRoute>}
                      />

                      {/* Fallback Aliases & Redirects */}
                      <Route path="/super-admin" element={<Navigate to="/admin/super-admin" replace />} />
                      <Route path="/dashboard" element={<Navigate to="/admin" replace />} />

                      <Route path="*" element={<NotFound />} />
                      </Routes>
                    </Suspense>
                  </ErrorBoundary>
                </MaintenanceGuard>
              </CompareProvider>
            </CartProvider>
          </CurrencyProvider>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;