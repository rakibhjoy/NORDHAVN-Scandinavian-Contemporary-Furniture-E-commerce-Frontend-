# 04 — Bug Report Log

All defects discovered during Phase 1–6 audit, reproduced via manual inspection and/or automated Vitest suites, and tracked through resolution.

| Bug ID | Module | Title | Severity | Priority | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **BUG-01** | Cart & Product Details | Missing stock cap enforcement allows adding quantities exceeding `product.stock` or out-of-stock items | High | P1 | **Fixed & Verified** |
| **BUG-02** | Shopping Cart | Changing item variation in Cart to match an existing cart row creates duplicate `variantKey` entries | High | P1 | **Fixed & Verified** |
| **BUG-03** | Coupons & Cart | Expired coupons (`expiresAt < today`) were accepted as valid, and Cart lacked a "Remove Coupon" button | High | P1 | **Fixed & Verified** |
| **BUG-04** | Checkout | Checkout lacked double-submit lock and phone/postcode format validation | High | P1 | **Fixed & Verified** |
| **BUG-05** | Product Details & Blog | Invalid URL slugs (`/product/unknown`, `/blog/unknown`) silently rendered item `[0]` instead of 404 | Medium | P2 | **Fixed & Verified** |
| **BUG-06** | Mobile Header (Prior) | Mobile hamburger drawer clipped inside sticky header due to `backdrop-blur-md` containing block | High | P1 | **Fixed & Verified** |
| **BUG-07** | Admin Dashboard | Admin Product form allowed negative prices/stock or `discountPrice >= price` | Medium | P2 | **Fixed & Verified** |
| **BUG-08** | LocalStorage / State | Non-array JSON in `nordhavn_v1_cart` or other array keys could throw `TypeError: .reduce is not a function` | High | P1 | **Fixed & Verified** |
| **BUG-09** | Accessibility / Modals | `QuickViewModal` and `CartDrawer` did not close on `Escape` key and lacked `role="dialog" aria-modal="true"` | Medium | P2 | **Fixed & Verified** |
| **BUG-10** | Admin Analytics (Prior) | Recharts AreaChart/BarChart mid-animation rendered empty on fast/headless capture | Low | P3 | **Fixed & Verified** |

---

## Detailed Bug Records

### BUG-01 — Missing Stock Cap Enforcement
- **Steps to Reproduce:** Open an in-stock (non-made-to-order) product with `stock: 2`, increment quantity to `5`, click **Add to Bag**.
- **Expected Result:** Quantity capped at `2` with an informative toast notification; out-of-stock items cannot be added.
- **Actual Result (Pre-Fix):** Cart accepted quantity `5` and allowed further increments without upper bound.
- **Fix:** Added stock validation and capping in `StoreContext.jsx` (`addToCart`, `updateCartQuantity`) and disabled Add/Buy buttons in `ProductDetailsPage.jsx` when `!inStock && !madeToOrder`.
- **Evidence:** Verified by `Scenario 7 (Regression): Stock Cap Enforcement` in `src/tests/userJourneys.test.jsx` (PASS).

### BUG-02 — Duplicate Cart Key on Variation Change
- **Steps to Reproduce:** Add Product A in Color 1 and Product A in Color 2 to Cart. On Cart Page, change Color 2 row to Color 1.
- **Expected Result:** Both rows merge cleanly into a single row with combined quantity (capped at stock).
- **Actual Result (Pre-Fix):** Two separate rows with identical `variantKey` rendered, causing React duplicate key warnings.
- **Fix:** Updated `updateCartItemVariation` in `StoreContext.jsx` to detect collisions and merge quantities cleanly.

### BUG-03 — Expired Coupon Accepted & Missing Remove Coupon Button
- **Steps to Reproduce:** Seed coupon `OLD2020` with `expiresAt: '2020-01-01'` and apply on `/cart`; apply `NORD10` and look for a remove button.
- **Expected Result:** `OLD2020` rejected with expired message; applied `NORD10` has a one-click Remove button.
- **Actual Result (Pre-Fix):** `OLD2020` applied 50% discount; no Remove button existed.
- **Fix:** Added `expiresAt` date validation in `computeCartSummary` (`StoreContext.jsx`) and added **Remove** button in `CartPage.jsx`.
- **Evidence:** Pre-fix test failed; post-fix `Scenario 4` in `src/tests/userJourneys.test.jsx` PASSED.

### BUG-04 — Checkout Double-Submit & Phone/Postcode Validation
- **Steps to Reproduce:** Enter `"abc"` in phone and `"1"` in postcode on `/checkout`, or double-click Place Order rapidly.
- **Expected Result:** Form blocks invalid phone/postcode with clear error message; double-click cannot submit twice.
- **Actual Result (Pre-Fix):** Order submitted with invalid phone/postcode and no submit lock.
- **Fix:** Added `isSubmitting` lock and phone/postcode validation in `CheckoutPage.jsx`.

### BUG-05 — Silent Fallback on Invalid Product/Blog Slugs
- **Steps to Reproduce:** Navigate to `/product/this-product-does-not-exist-999`.
- **Expected Result:** Clear "Piece Not Found" 404 screen with link back to `/shop`.
- **Actual Result (Pre-Fix):** Silently displayed `Aarhus Modular Bouclé Sectional`.
- **Fix:** Removed `|| products[0]` fallback and added dedicated 404 views in `ProductDetailsPage.jsx` and `BlogPages.jsx`.
- **Evidence:** Pre-fix `Scenario 6` failed; post-fix PASSED.

### BUG-08 — Corrupted Non-Array LocalStorage Crash Risk
- **Steps to Reproduce:** Set `localStorage.setItem('nordhavn_v1_cart', '{"wrong":"shape"}')` and reload app.
- **Expected Result:** App gracefully falls back to `[]` without crashing.
- **Actual Result (Pre-Fix):** `storage.get()` returned `{ wrong: 'shape' }`, causing `cart.reduce is not a function`.
- **Fix:** Implemented `storage.getArray()` and `storage.getObject()` in `src/services/storage.js` and updated all `StoreContext.jsx` initializers.
- **Evidence:** Verified in `src/tests/businessLogic.test.js` (PASS).

