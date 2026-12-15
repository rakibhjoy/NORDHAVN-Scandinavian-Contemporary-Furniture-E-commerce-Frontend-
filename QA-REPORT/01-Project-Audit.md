# 01 — Project Architecture & Code Quality Audit

**Project:** NORDHAVN Scandinavian Contemporary Furniture E-commerce (Frontend-Only)  
**Audit Date:** 2026-12-15  
**Auditor Role:** Senior SQA Engineer & QA Automation Lead  
**Tech Stack:** React 18.3.1, Vite 4.5.14, Tailwind CSS 3.4.14, React Router DOM 6.26.2, Framer Motion 10.18.0, Lucide React 0.447.0, Recharts 2.15.4  

---

## 1. Architecture Review

The application is structured cleanly under `src/` with clear separation of concerns:

| Layer | Directory / Files | Assessment |
| :--- | :--- | :--- |
| **State Management** | `src/context/StoreContext.jsx` | Centralized Context API managing catalog, cart, wishlist, compare, orders, coupons, reviews, banners, blog, demo auth, and store settings. |
| **Persistence** | `src/services/storage.js` | Namespaced `LocalStorage` wrapper (`nordhavn_v1_`). Upgraded during QA with `getArray()` and `getObject()` shape validation to prevent crashes on corrupted JSON. |
| **Data Architecture** | `src/data/*.js` | 8 dedicated local datasets (`products`, `categories`, `brands`, `coupons`, `reviews`, `banners`, `blog`, `demoOrders`) covering 16 categories and 24 customizable products. |
| **Routing** | `src/routes/AppRoutes.jsx` | 24 distinct client-side routes covering storefront, category pages, product details, cart, checkout, account, tracking, furniture features, blog, policies, and `/admin`. |
| **UI Components** | `src/components/` | Reusable `Header` (Mega Menu + Mobile Drawer), `Footer`, `ProductCard`, `QuickViewModal`, `CartDrawer`, `SafeImage`, `MotionPrimitives`, `ShopTheLookSection`, `MaterialAtelierSection`, `AmbianceSliderSection`. |
| **Automated Tests** | `src/tests/` | Vitest + React Testing Library suite (`businessLogic.test.js`, `userJourneys.test.jsx`). |

## 2. Code Quality Findings

- **Strengths:**
  - Zero backend or server-side dependencies; cleanly isolated `storage.js` wrapper makes future API migration straightforward.
  - Consistent Scandinavian design system tokens in `tailwind.config.js` (`#F7F6F2`, `#242424`, `#A67C52`, `#FFFFFF`, `#333333`) with `Averia Serif Libre` headings and `Helvetica Now Display` body typography.
  - Responsive 2-column mobile product grids and uncluttered `ProductCard` layout.
- **Defects Identified During Initial Audit (All Resolved or Documented):**
  - Missing stock cap enforcement in `addToCart` and `updateCartQuantity` (`BUG-01` — Fixed).
  - Potential duplicate `variantKey` collision when changing product variations inside `CartPage` (`BUG-02` — Fixed).
  - Expired coupons were not checked against `expiresAt`, and Cart lacked a "Remove Coupon" button (`BUG-03` — Fixed).
  - Checkout lacked double-submit protection and phone/postcode format validation (`BUG-04` — Fixed).
  - Invalid product/blog URL slugs silently rendered index `[0]` instead of a 404 state (`BUG-05` — Fixed).
  - Admin numeric inputs lacked `min` bounds and `discountPrice < price` guard (`BUG-07` — Fixed).
  - Non-array corrupted LocalStorage values could crash `.reduce()` calls (`BUG-08` — Fixed).
  - Modals lacked `Escape` key closing and `role="dialog" aria-modal="true"` (`BUG-09` — Fixed).
  - Single JS bundle (`~990 kB` minified / `271 kB` gzipped) due to Recharts + Framer Motion; route-level code splitting recommended (`PERF-01` — Documented).

## 3. Environment Observations

- Local runtime is **Node v16.16.0 / npm 8.11.0**, which is why Vite 4.5.14 and Vitest 0.34.6 are pinned. Upgrading to Node 20+ LTS in the future will allow Vite 6+ and resolve dev-only `esbuild` audit warnings.

