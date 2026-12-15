# 08 — Test Execution Report

**Execution Date:** 2026-12-15  
**Test Runner:** Vitest 0.34.6 (`jsdom`) + React Testing Library 14.3.1 + Production Build (`vite build`) + Headless Chrome 1440×900 Verification  

---

## 1. Automated Test Execution Summary

| Test Suite | Total | Passed | Failed | Blocked | Duration |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `src/tests/businessLogic.test.js` (Unit & Storage Resilience) | 8 | **8** | 0 | 0 | 23 ms |
| `src/tests/userJourneys.test.jsx` (E2E & Integration Scenarios 1–7) | 7 | **7** | 0 | 0 | 2.48 s |
| Production Build Smoke Check (`npm run build`) | 1 | **1** | 0 | 0 | 11.51 s |
| Headless Chrome Desktop Captures (Homepage, PDP, Admin) | 3 | **3** | 0 | 0 | Verified |
| Cross-Browser Interactive Runs (Edge / Firefox) | 2 | 0 | 0 | **2** | Environment limitation |
| Lighthouse Performance/A11y CLI Audit | 1 | 0 | 0 | **1** | CLI/MCP unavailable |

## 2. Detailed Automated Test Results (`npm test`)

1. `✓` Formats standard, zero, negative, and NaN prices cleanly (`formatPrice`)
2. `✓` Computes discount percentages accurately and guards boundary values (`getDiscountPercent`)
3. `✓` Calculates dynamic customized prices across material, fabric, color, and size deltas
4. `✓` Never returns a negative customized price even with extreme negative delta
5. `✓` Generates valid Nordhavn order IDs and formats dates
6. `✓` Reads and writes JSON safely in LocalStorage
7. `✓` Recovers gracefully from corrupted JSON in LocalStorage
8. `✓` Validates array shape with `storage.getArray` when stored value is non-array JSON
9. `✓` **Scenario 1 (Guest Purchase):** Product Details → Customize Material (+220) → Add to Bag → Checkout → Place Order → Order Confirmation
10. `✓` **Scenario 2 & 6 (Auth):** Invalid Login error → Valid Demo Login → Customer Portal
11. `✓` **Scenario 3 (Admin Management):** Admin Dashboard → Add Product → Verify catalog count increments (24 → 25) & product renders
12. `✓` **Scenario 4 (Coupons):** Reject expired coupon (`OLD2020`) → Apply valid coupon (`NORD10`, −$100) → Remove coupon cleanly
13. `✓` **Scenario 5 (Mobile Nav):** Open Hamburger Menu → Close button & All Categories visible
14. `✓` **Scenario 6 (Negative 404):** Invalid product slug renders `Piece Not Found` 404 state
15. `✓` **Scenario 7 (Regression):** Stock cap enforcement caps cart quantity at available stock (`2`) when user attempts to add `5`

## 3. Blocked Tests Disclosure
- **Lighthouse CLI & Playwright Cross-Browser (Edge/Firefox):** Marked `BLOCKED` because neither Lighthouse CLI nor a connected browser automation driver (`chrome_devtools` MCP / Playwright browsers) is available in this Node 16 environment. No scores or runs were fabricated.

