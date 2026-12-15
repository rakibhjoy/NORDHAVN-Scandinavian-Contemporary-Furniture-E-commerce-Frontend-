import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import HomePage from '../pages/Home/HomePage';
import ShopPage from '../pages/Shop/ShopPage';
import ProductDetailsPage from '../pages/ProductDetails/ProductDetailsPage';
import CartPage from '../pages/Cart/CartPage';
import CheckoutPage from '../pages/Checkout/CheckoutPage';
import AccountPage from '../pages/Account/AccountPage';
import OrderTrackingPage from '../pages/Orders/OrderTrackingPage';
import WishlistPage from '../pages/Wishlist/WishlistPage';
import {
  ComparePage,
  BundlesPage,
  CustomFurniturePage,
  ConsultationPage,
} from '../pages/Info/FurnitureFeaturesPages';
import { BlogListPage, BlogDetailPage } from '../pages/Blog/BlogPages';
import {
  AboutPage,
  ContactPage,
  StoresPage,
  FaqPage,
  PolicyPage,
} from '../pages/Info/InfoAndPolicyPages';
import AdminDashboardPage from '../pages/Admin/AdminDashboardPage';
import ToastContainer from '../components/common/ToastContainer';

export default function AppRoutes() {
  return (
    <Routes>
      {/* Separate Admin Dashboard Demo Interface */}
      <Route
        path="/admin"
        element={
          <>
            <AdminDashboardPage />
            <ToastContainer />
          </>
        }
      />

      {/* Storefront Layout Routes */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/category/:categorySlug" element={<ShopPage />} />
        <Route path="/product/:slug" element={<ProductDetailsPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/account" element={<AccountPage />} />
        <Route path="/track-order" element={<OrderTrackingPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />

        {/* Furniture-specific feature pages */}
        <Route path="/compare" element={<ComparePage />} />
        <Route path="/bundles" element={<BundlesPage />} />
        <Route path="/custom-furniture" element={<CustomFurniturePage />} />
        <Route path="/consultation" element={<ConsultationPage />} />

        {/* Blog */}
        <Route path="/blog" element={<BlogListPage />} />
        <Route path="/blog/:slug" element={<BlogDetailPage />} />

        {/* Brand, Stores & Policy pages */}
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/stores" element={<StoresPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/shipping-policy" element={<PolicyPage type="shipping" />} />
        <Route path="/return-policy" element={<PolicyPage type="returns" />} />
        <Route path="/privacy-policy" element={<PolicyPage type="privacy" />} />
        <Route path="/terms" element={<PolicyPage type="terms" />} />
        <Route path="/warranty-policy" element={<PolicyPage type="warranty" />} />
        <Route path="/care-guide" element={<PolicyPage type="care" />} />

        {/* Fallback */}
        <Route path="*" element={<HomePage />} />
      </Route>
    </Routes>
  );
}

