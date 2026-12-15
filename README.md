# NORDHAVN — Scandinavian Contemporary Luxury Furniture E-commerce

![React](https://img.shields.io/badge/React-18-242424?style=flat-square&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-4-A67C52?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-242424?style=flat-square&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-10-A67C52?style=flat-square)
![Recharts](https://img.shields.io/badge/Recharts-Analytics-242424?style=flat-square)

A modern, minimalist, fully responsive **frontend-only** luxury furniture e-commerce web application built exclusively with **React.js + Vite**. Designed with a Scandinavian editorial aesthetic, dynamic product customization, persistent `LocalStorage` state, simulated multi-gateway checkout, interactive order tracking, and a full frontend Admin Dashboard.

---
## Live Link:https:
https://rakibhjoy.github.io/NORDHAVN-Scandinavian-Contemporary-Furniture-E-commerce-Frontend-/
## Screenshots

### 1. Editorial Homepage & Mega Menu
![NORDHAVN Homepage](./screenshots/homepage.png)

### 2. Product Details & Dynamic Customization
![NORDHAVN Product Details](./screenshots/product-details.png)

### 3. Admin Dashboard (Recharts Analytics & Store Management)
![NORDHAVN Admin Dashboard](./screenshots/admin-dashboard.png)

---

## Design System & Typography

| Token | Value | Usage |
| :--- | :--- | :--- |
| **Primary** | `#F7F6F2` | Warm Scandinavian canvas background |
| **Secondary** | `#242424` | Deep charcoal headings, CTAs & dark sections |
| **Accent** | `#A67C52` | Warm oiled oak / bronze highlights |
| **Surface** | `#FFFFFF` | Cards, drawers & editorial panels |
| **Body Text** | `#333333` | High-legibility body copy |
| **Headings** | `Playfair Display` | Editorial serif typography |
| **Body** | `Inter` | Clean contemporary sans-serif |

---

## Core Features

- **Editorial Homepage**: Announcement bar, sticky header with multi-column Mega Menu & live autocomplete search, Hero banner, Shop by Category (all 16 categories), Featured Collections, Best Sellers / New Arrivals / Trending tabs, dual promotional banners with Flash Sale countdown, Shop by Room, Featured Products, Interior Inspiration Gallery, Testimonials, Brand Showcase, Design Blog, Newsletter subscription, and complete Footer.
- **16 Furniture Categories & Advanced Shop Filtering**: Sofas & Sectionals, Beds & Bedroom, Dining Tables, Dining Chairs, Coffee Tables, Side Tables, Wardrobes, Cabinets & Storage, TV Units, Office Furniture, Study Tables, Bookshelves, Outdoor Furniture, Lighting, Home Decor, and Mattresses — with Grid/List view, Price, Brand, Color, Material, Size, Availability, Discount filters, Sorting, Quick View modal, and Pagination.
- **Product Details & Dynamic Pricing**: Multi-image gallery with hover zoom, Product Video showcase modal, real-time dynamic pricing based on Material, Fabric, Color, and Size selections, interactive **AR Room Preview (Demo)** modal, Customer Reviews publishing, Related Products, and Recently Viewed history.
- **Shopping Cart & Simulated Checkout**: Slide-over Cart Drawer + full Cart Page, inline variation editing, coupon codes, Free Delivery threshold bar, dynamic delivery/service/tax calculation, and Checkout supporting **Cash on Delivery**, **bKash (Demo)**, **Nagad (Demo)**, and **SSLCommerz (Demo)** with instant Order ID generation and printable Demo Invoices.
- **Customer Account (LocalStorage Demo Auth) & Order Tracking**: Registration, Login, Forgot Password demo, Profile & Address book management, Order History, Return Requests demo, Wishlist, Referral Program, and a visual multi-stage Order Tracking timeline.
- **Furniture-Specific Experiences**: Side-by-side Product Comparison (`/compare`), Curated Room Bundles (`/bundles`), Custom Furniture Request form (`/custom-furniture`), and Interior Design Consultation booking (`/consultation`).
- **Admin Dashboard Demo (`/admin`)**: Revenue & Monthly Order Recharts visualizations, Product CRUD with image URL / local upload preview, Order status updates (synced live with Order Tracking) + printable Demo Invoices, Coupon management, Delivery / Service / Tax settings, Homepage Banner editing, Review moderation, and Blog publishing.

---

## Demo Credentials & Coupon Codes

- **Demo Customer Account** (`/account`):
  - Email: `amina.demo@nordhavn.com`
  - Password: `password123`
- **Demo Coupon Codes**: `NORD10` (10% off $500+), `WELCOME150` ($150 off $1,000+), `AUTUMN20` (20% off $2,500+), `FREESHIP` ($95 credit on $300+)
- **Demo Tracking Order IDs** (`/track-order`): `NH-2026-8421`, `NH-2026-7910`, `NH-2026-9034`
- **Demo Admin Panel**: `/admin`

> **Note:** Authentication, checkout payments, AR preview, and admin persistence are frontend-only demonstrations powered by browser `LocalStorage`.

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Build for production
npm run build
```

---

## Project Structure

```text
├── screenshots/                 # Live desktop screenshots for README
├── src/
│   ├── components/
│   │   ├── cart/                # CartDrawer
│   │   ├── common/              # SafeImage, ToastContainer
│   │   ├── layout/              # MainLayout, Footer
│   │   ├── navigation/          # Header, Mega Menu, Mobile Drawer
│   │   └── product/             # ProductCard, QuickViewModal
│   ├── context/                 # StoreContext (global state + LocalStorage)
│   ├── data/                    # products, categories, brands, coupons, banners, reviews, blog, demoOrders
│   ├── pages/
│   │   ├── Account/             # Demo Auth & Customer Dashboard
│   │   ├── Admin/               # Admin Dashboard (Recharts + CRUD)
│   │   ├── Blog/                # Blog List & Article Detail
│   │   ├── Cart/                # Shopping Bag Page
│   │   ├── Checkout/            # Checkout & Order Confirmation
│   │   ├── Home/                # Editorial Homepage
│   │   ├── Info/                # Compare, Bundles, Custom Request, Consultation, Stores, FAQ, Policies
│   │   ├── Orders/              # Interactive Order Tracking
│   │   ├── ProductDetails/      # Dynamic Customization & AR Demo
│   │   ├── Shop/                # Filterable Catalog & Category Pages
│   │   └── Wishlist/            # Saved Wishlist Page
│   ├── routes/                  # AppRoutes
│   ├── services/                # LocalStorage service wrapper
│   ├── styles/                  # Tailwind & editorial custom styles
│   └── utils/                   # Currency, date & dynamic pricing helpers
└── package.json
```
