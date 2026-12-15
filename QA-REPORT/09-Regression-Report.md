# 09 — Regression Test Report

**Regression Cycle Date:** 2026-12-15  
**Trigger:** Resolution of `BUG-01` through `BUG-10` + Typography & Mobile UI Refinements  

---

## 1. Bug Fix Verification & Retest Matrix

| Bug ID | Root Cause | Fix Applied | Retest Result |
| :--- | :--- | :--- | :---: |
| **BUG-01** | No stock boundary check in Cart / PDP | Added stock cap enforcement in `StoreContext.jsx` & disabled out-of-stock buttons in `ProductDetailsPage.jsx` | **PASS** |
| **BUG-02** | `updateCartItemVariation` mapped without deduplicating matching `variantKey` | Added collision detection & quantity merging in `StoreContext.jsx` | **PASS** |
| **BUG-03** | `computeCartSummary` ignored `expiresAt`; no Remove Coupon UI | Added `expiresAt` date validation + Remove button in `CartPage.jsx` | **PASS** |
| **BUG-04** | No submit lock or phone/postcode format check in Checkout | Added `isSubmitting` guard + phone/postcode validation in `CheckoutPage.jsx` | **PASS** |
| **BUG-05** | `\|\| products[0]` / `\|\| blogPosts[0]` masked invalid slugs | Replaced fallback with dedicated 404 views in `ProductDetailsPage.jsx` and `BlogPages.jsx` | **PASS** |
| **BUG-06** | Mobile drawer clipped inside `backdrop-blur-md` header | Moved drawer outside `<header>` with body scroll lock in `Header.jsx` | **PASS** |
| **BUG-07** | Admin form allowed negative price/stock or invalid discount | Added `min` bounds & numeric guard in `AdminDashboardPage.jsx` | **PASS** |
| **BUG-08** | Non-array corrupted LocalStorage JSON crashed `.reduce()` | Added `storage.getArray` / `storage.getObject` in `storage.js` & `StoreContext.jsx` | **PASS** |
| **BUG-09** | Modals lacked `Escape` key handling & ARIA dialog attributes | Added `Escape` listener + `role="dialog" aria-modal="true"` to `QuickViewModal` & `CartDrawer` | **PASS** |
| **BUG-10** | Recharts animation captured blank in fast renders | Set `isAnimationActive={false}` on Admin `Area` & `Bar` charts | **PASS** |

## 2. Regression Suite Results
- **Pre-Fix Baseline Run:** `4 failed | 10 passed (14)` (reproduced `BUG-03`, `BUG-05`, `BUG-08`).
- **Post-Fix Regression Run (`npm test`):** **`15 passed | 0 failed (15)`** across 2 test suites.
- **Production Bundle Check (`npm run build`):** **`✓ built in 11.51s`** (2,493 modules, 0 errors).
- **Side-Effect Check:** No regressions introduced in Homepage layout, Shop filters, Wishlist, Order Tracking, or LocalStorage persistence.

