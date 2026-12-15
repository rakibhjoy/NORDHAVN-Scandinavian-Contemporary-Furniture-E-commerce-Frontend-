# 06 — Performance Audit Report

**Audit Date:** 2026-12-15  
**Build Tool:** Vite 4.5.14  

---

## 1. Production Build Metrics (Measured)

Actual output from `npm run build` (`vite build`):

| Asset | Uncompressed Size | Gzipped Size | Assessment |
| :--- | :--- | :--- | :--- |
| `dist/index.html` | `0.98 kB` | `0.55 kB` | Optimal |
| `dist/assets/index-*.css` | `44.96 kB` | `7.76 kB` | Optimal (Tailwind purged) |
| `dist/assets/index-*.js` | `988.33 kB` | `270.81 kB` | **Optimization Opportunity** (Vite >500 kB chunk warning) |
| **Build Time** | `10.61s` | — | Fast |

## 2. Lighthouse Audit Status

- **Status:** `BLOCKED` (Lighthouse CLI / Chrome DevTools MCP server is not installed/connected in this environment; no Lighthouse scores are fabricated).

## 3. Image & Rendering Optimizations Implemented

- **Hero LCP Priority:** `SafeImage` now supports `priority={true}` (`loading="eager"`, `decoding="sync"`) on the above-the-fold Hero banner for immediate first paint.
- **Below-the-Fold Lazy Loading:** All catalog, category, gallery, and blog images default to `loading="lazy"` and `decoding="async"`.
- **Recharts Instant Render:** Disabled heavy initial SVG path animations (`isAnimationActive={false}`) on Admin charts to eliminate frame jank and render delay.
- **Scroll Reveal Efficiency:** `Reveal` uses `viewport={{ once: true, amount: 0.12 }}` so animations execute once and never re-trigger on upward scroll.

## 4. Prioritized Optimization Recommendations

1. **PERF-01 (Medium):** Implement `React.lazy()` + `Suspense` route-level code splitting for `/admin` (which pulls in `recharts`, ~300 kB minified) so storefront shoppers do not download charting libraries on initial visit.
2. **PERF-02 (Low):** Configure `build.rollupOptions.output.manualChunks` in `vite.config.js` to split `react-vendor`, `framer-motion`, and `recharts` into cacheable vendor chunks.
3. **PERF-03 (Low):** Serve self-hosted WebP/AVIF product images when migrating from Unsplash demo URLs to production CDN.

