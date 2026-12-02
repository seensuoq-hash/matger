import { Navigate, Route, Routes } from "react-router-dom";
import ProtectedRoute from "@/components/ProtectedRoute";
import {
  Index, ProductDetail, Search, Categories, Deals,
  Cart, Checkout, OrderConfirmation,
  Orders, OrderTracking, ReturnRequest,
  Auth, Profile, CustomerRegistration, PaymentMethods, Addresses,
  AdminDashboard, AdminProducts, AdminOrders, AdminCustomers, AdminDelivery,
  AdminReturns, AdminReports, AdminSettings, AdminNotifications, AdminCoupons,
  AdminCategories, AdminInventory, AdminActivityLog, AdminQuotes, SuperAdmin,
  Compare, VehicleSelect, Wishlist, Notifications, Chat, QuoteRequest,
  About, Brand, Onboarding, Settings, Terms, NotFound,
} from "./lazyPages";

export const AppRoutes = () => (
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
);
