
# 📋 خطة استكمال وتطوير لوحة التحكم (Admin Dashboard)

> آخر تحديث: 3 مايو 2026

---

## 📊 الحالة الحالية

| الصفحة | أسطر | Pagination | Debounce | Empty State | Design Tokens | تقسيم مكونات |
|--------|:----:|:----------:|:--------:|:-----------:|:-------------:|:------------:|
| Dashboard | 221 | — | — | — | ✅ | ✅ |
| Products | 317 | ✅ | ✅ | ✅ | ❌ (2) | ❌ ضخمة |
| Orders | 110 | ✅ | ✅ | ✅ | ✅ | ✅ |
| Customers | 228 | ✅ | ✅ | ✅ | ❌ (3) | ❌ ضخمة |
| Inventory | 242 | ✅ | ✅ | ✅ | ❌ (9) | ❌ ضخمة |
| Categories | 233 | — | — | — | ❌ (2) | ❌ ضخمة |
| Coupons | 249 | ✅ | — | ✅ | ❌ (3) | ❌ ضخمة |
| Delivery | 168 | ❌ | — | — | ✅ | ✅ |
| Returns | 180 | ✅ | ✅ | ✅ | ✅ | ✅ |
| Notifications | 223 | ✅ | — | ✅ | ✅ | ❌ ضخمة |
| Reports | 209 | — | — | — | ✅ | ❌ ضخمة |
| Activity Log | 168 | ✅ | ✅ | ✅ | ✅ | ✅ |
| Settings | 56 | — | — | — | ✅ | ✅ |

**إجمالي الأسطر**: ~3,357 سطر في 22 ملف

---

## 🎯 المرحلة 1: تصغير المكونات وتقسيمها (Decomposition)

**الهدف**: تقسيم الصفحات الضخمة (>200 سطر) إلى مكونات صغيرة قابلة لإعادة الاستخدام

### 1.1 AdminProducts (317 سطر → ~80 + مكونات)
- [ ] استخراج `ProductForm` dialog → `components/products/ProductFormDialog.tsx`
- [ ] استخراج `ProductsTable` → `components/products/ProductsTable.tsx`
- [ ] استخراج `ProductFilters` → `components/products/ProductFilters.tsx`
- [ ] استخراج `ProductTypes.ts` → أنواع وثوابت المنتجات

### 1.2 AdminCustomers (228 سطر → ~60 + مكونات)
- [ ] استخراج `CustomerDetailDialog` → `components/customers/CustomerDetailDialog.tsx`
- [ ] استخراج `CustomersTable` → `components/customers/CustomersTable.tsx`

### 1.3 AdminInventory (242 سطر → ~60 + مكونات)
- [ ] استخراج `InventoryTable` → `components/inventory/InventoryTable.tsx`
- [ ] استخراج `StockAdjustDialog` → `components/inventory/StockAdjustDialog.tsx`
- [ ] استخراج `MovementHistory` → `components/inventory/MovementHistory.tsx`
- [ ] استخراج `InventoryKPIs` → `components/inventory/InventoryKPIs.tsx`

### 1.4 AdminCategories (233 سطر → ~60 + مكونات)
- [ ] استخراج `CategoryFormDialog` → `components/categories/CategoryFormDialog.tsx`
- [ ] استخراج `CategoriesGrid` → `components/categories/CategoriesGrid.tsx`

### 1.5 AdminCoupons (249 سطر → ~60 + مكونات)
- [ ] استخراج `CouponFormDialog` → `components/coupons/CouponFormDialog.tsx`
- [ ] استخراج `CouponsTable` → `components/coupons/CouponsTable.tsx`

### 1.6 AdminNotifications (223 سطر → ~60 + مكونات)
- [ ] استخراج `NotificationFormDialog` → `components/notifications/NotificationFormDialog.tsx`
- [ ] استخراج `NotificationsTable` → `components/notifications/NotificationsTable.tsx`

### 1.7 AdminReports (209 سطر → ~60 + مكونات)
- [ ] استخراج `ReportCharts` → `components/reports/ReportCharts.tsx`
- [ ] استخراج `ReportKPIs` → `components/reports/ReportKPIs.tsx`

---

## 🎨 المرحلة 2: إصلاح Design Tokens والألوان

**الهدف**: استبدال جميع الألوان الثابتة (hardcoded) بـ CSS variables / design tokens

### الملفات المتأثرة:
- [ ] `AdminInventory.tsx` — 9 ألوان hardcoded (green, yellow, red, blue)
- [ ] `AdminCustomers.tsx` — 3 ألوان hardcoded
- [ ] `AdminCoupons.tsx` — 3 ألوان hardcoded
- [ ] `AdminProducts.tsx` — 2 ألوان hardcoded
- [ ] `AdminCategories.tsx` — 2 ألوان hardcoded

### الحل:
- إنشاء `StatusBadge` مكون مشترك يستخدم design tokens
- استخدام `--success`, `--warning`, `--destructive` من CSS variables
- إضافة tokens جديدة في `index.css` إذا لزم الأمر

---

## 📐 المرحلة 3: تحسين UX وتصغير واجهة المستخدم

**الهدف**: تصغير جميع المكونات لتحسين الكثافة المعلوماتية على الموبايل

### 3.1 تصغير عام لجميع الصفحات:
- [ ] تقليل padding من `p-4/p-6` إلى `p-3`
- [ ] تصغير العناوين من `text-2xl` إلى `text-lg`
- [ ] تصغير النصوص من `text-sm` إلى `text-xs`
- [ ] تصغير الأزرار من `size="default"` إلى `size="sm"`
- [ ] تقليل gap من `gap-4/6` إلى `gap-2/3`
- [ ] تصغير أيقونات من `h-5 w-5` إلى `h-4 w-4`

### 3.2 تحسين الجداول:
- [ ] إخفاء أعمدة ثانوية على الموبايل (`hidden sm:table-cell`)
- [ ] تصغير خط الجداول
- [ ] إضافة horizontal scroll للجداول العريضة

### 3.3 تحسين الـ Dialogs:
- [ ] تصغير Dialog forms
- [ ] إضافة responsive widths

---

## 🔧 المرحلة 4: ميزات مفقودة وإصلاحات

### 4.1 إضافة Pagination/Debounce المفقودة:
- [ ] `AdminCategories` — إضافة بحث + debounce
- [ ] `AdminDelivery` — إضافة pagination

### 4.2 تفعيل أزرار معطلة:
- [ ] Header Search — ربطه بالتنقل بين الصفحات
- [ ] Delivery "تعديل البيانات" — فتح dialog تعديل فعلي
- [ ] Settings/Security "تغيير كلمة المرور" — dialog حقيقي

### 4.3 تحسينات إضافية:
- [ ] إضافة `ErrorBoundary` لصفحات الأدمن
- [ ] جعل sidebar badges ديناميكية (عدد الطلبات الجديدة والمرتجعات)
- [ ] إضافة loading skeletons لجميع الجداول
- [ ] تحسين الطباعة (print CSS) للفواتير

---

## 🗄️ المرحلة 5: ربط قاعدة البيانات (Lovable Cloud)

### 5.1 تفعيل Lovable Cloud وإنشاء الجداول:
- [ ] products, categories, orders, order_items
- [ ] customers, coupons, inventory_movements
- [ ] notifications, returns, delivery_zones
- [ ] settings (key-value store)

### 5.2 إنشاء RLS Policies:
- [ ] Admin-only read/write على جميع الجداول
- [ ] Public read-only على products و categories

### 5.3 ربط الصفحات:
- [ ] استبدال البيانات الثابتة بـ `useQuery` / `useMutation`
- [ ] إضافة optimistic updates
- [ ] إضافة error handling و loading states

---

## 🔐 المرحلة 6: المصادقة والصلاحيات

- [ ] إنشاء صفحة تسجيل دخول الأدمن
- [ ] إنشاء جدول `user_roles` مع `app_role` enum
- [ ] إنشاء `has_role()` security definer function
- [ ] إنشاء `ProtectedRoute` component
- [ ] حماية جميع مسارات `/admin/*`

---

## 📅 ترتيب الأولويات

| المرحلة | الأولوية | التبعيات |
|---------|:--------:|:--------:|
| 1. تقسيم المكونات | 🔴 عالية | لا شيء |
| 2. Design Tokens | 🔴 عالية | لا شيء |
| 3. تحسين UX | 🟡 متوسطة | بعد المرحلة 1 |
| 4. ميزات مفقودة | 🟡 متوسطة | بعد المرحلة 1 |
| 5. قاعدة البيانات | 🟢 لاحقاً | بعد المراحل 1-4 |
| 6. المصادقة | 🟢 لاحقاً | بعد المرحلة 5 |

