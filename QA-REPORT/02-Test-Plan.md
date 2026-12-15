# 02 — Master Software Test Plan

**Project:** NORDHAVN Furniture E-commerce Website  
**Version:** 1.0 (Frontend-Only Release Candidate)  
**Date:** 2026-12-15  

---

## 1. Objectives & Scope

Verify functional accuracy, dynamic pricing math, cart/checkout integrity, LocalStorage persistence, Admin-to-Storefront synchronization, responsive layouts, accessibility, frontend security posture, and build stability across all modules.

### In-Scope
- Homepage (Hero, Mega Menu, Mobile Drawer, Shop the Look hotspots, Material Atelier, Ambiance Slider, Best Sellers/New/Trending, Newsletter, Footer)
- All 16 Category pages, Shop filters, sorting, search autocomplete, pagination, Quick View
- Product Details dynamic customization pricing, image zoom, AR preview demo, reviews
- Cart Drawer & Cart Page (quantity, stock limits, variation merging, coupons, delivery/service/tax math)
- Checkout (validation, double-submit protection, demo payment selection, Order ID generation, printable invoice)
- Customer Account (Demo Auth, Profile, Addresses, Orders, Returns, Wishlist, Referral)
- Order Tracking visual timeline
- Admin Dashboard (Recharts analytics, Product CRUD, Order status sync, Coupons, Settings, Banners, Reviews, Blog)
- Automated Unit, Integration, and End-to-End tests via Vitest + React Testing Library

### Out-of-Scope / Blocked by Environment
- Real payment gateway processing (frontend-only demo)
- Production backend auth / database penetration testing
- Live Playwright/Lighthouse CLI runs against Edge/Firefox (Playwright/Lighthouse binaries not installed; marked `BLOCKED` where applicable rather than fabricated)

## 2. Testing Methodologies Applied
1. Requirement-Based & Functional Testing
2. Boundary Value Analysis & Equivalence Partitioning (prices, discounts, stock, coupons)
3. End-to-End Integration Journeys (Guest Purchase, Auth, Admin Sync, Coupons, Mobile Nav, Negative)
4. LocalStorage Persistence & Fault Injection (corrupted JSON, wrong data shapes)
5. UI/UX, Responsive & Accessibility Audit
6. Static Security & Dependency Vulnerability Audit (`npm audit`)
7. Regression Testing after Bug Fixes

## 3. Test Environment
- **OS:** Windows
- **Runtime:** Node v16.16.0, npm 8.11.0
- **Build Tool:** Vite 4.5.14
- **Automated Test Runner:** Vitest 0.34.6 + jsdom 22.1.0 + @testing-library/react 14.3.1
- **Headless Visual Browser Verification:** Google Chrome (1440×900 desktop captures)

