# 07 — Frontend Security Audit

**Audit Date:** 2026-12-15  
**Scope:** React Frontend, LocalStorage Usage, Input Handling, Client-Side Auth/Admin, and npm Dependencies  

---

## 1. Executive Notice (Frontend-Only Architecture)

This application is intentionally a **frontend-only demonstration** with no backend server or database. Client-side demo authentication (`/account`), simulated payment selection (`/checkout`), and client-side admin routes (`/admin`) are **not security boundaries** and must never be used to process real customer credentials, PII, or live payments without a trusted backend.

## 2. Code Security Checks

| Check | Status | Finding |
| :--- | :--- | :--- |
| **Unsafe HTML (`dangerouslySetInnerHTML`)** | **PASS** | Zero occurrences across the entire `src/` codebase. All user inputs (reviews, names, addresses, blog posts) are rendered through React's default text escaping, mitigating stored/reflected DOM XSS. |
| **Unsafe Dynamic Code (`eval`, `new Function`)** | **PASS** | Zero occurrences in application source code. |
| **External Links (`target="_blank"`)** | **PASS** | Footer social links use `rel="noreferrer"`. |
| **Payment Credentials Exposure** | **PASS** | No real API keys, secret tokens, or payment merchant credentials exist in source code. All gateways (`bKash`, `Nagad`, `SSLCommerz`) are clearly labeled `(Demo)`. |
| **Plaintext Demo Passwords in LocalStorage** | **DOCUMENTED RISK (Demo)** | `nordhavn_v1_users_db` stores demo passwords (`password123`) in browser LocalStorage. Acceptable strictly for local frontend demo; in production, replace with HTTPS backend + salted Argon2/bcrypt hashing + HttpOnly session cookies. |
| **Unprotected `/admin` Route** | **DOCUMENTED RISK (Demo)** | `/admin` is intentionally accessible for demo evaluation and clearly labeled `Frontend LocalStorage Demo`. In production, enforce server-side RBAC + JWT/session middleware. |

## 3. Dependency Vulnerability Audit (`npm audit`)

- `npm audit` identified transitive advisories primarily tied to the local **Node v16.16.0** environment constraints:
  - `esbuild <=0.24.2` (Moderate — dev server CORS advisory via `vite@4.5.14`; affects local `vite dev` only, not static production bundles).
  - `xlsx@0.18.5` (devDependency used only to generate QA Excel test cases; not bundled into `dist/`).
  - `react-router` transitive advisory — monitor and upgrade to React Router v7 / Vite 6+ once host Node.js is upgraded to Node 20+ LTS.

