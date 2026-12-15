// LocalStorage persistence service designed for easy replacement with a real backend API later.

const PREFIX = 'nordhavn_v1_';

export const storage = {
  get(key, fallback = null) {
    try {
      const raw = window.localStorage.getItem(PREFIX + key);
      if (raw === null) return fallback;
      const parsed = JSON.parse(raw);
      return parsed === null || parsed === undefined ? fallback : parsed;
    } catch (err) {
      console.warn(`Storage read error for "${key}":`, err);
      return fallback;
    }
  },

  getArray(key, fallback = []) {
    const val = this.get(key, fallback);
    return Array.isArray(val) ? val : fallback;
  },

  getObject(key, fallback = {}) {
    const val = this.get(key, fallback);
    return val && typeof val === 'object' && !Array.isArray(val) ? val : fallback;
  },

  set(key, value) {
    try {
      window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
      return true;
    } catch (err) {
      console.warn(`Storage write error for "${key}":`, err);
      return false;
    }
  },

  remove(key) {
    try {
      window.localStorage.removeItem(PREFIX + key);
    } catch (err) {
      console.warn(`Storage remove error for "${key}":`, err);
    }
  },
};

export const STORAGE_KEYS = {
  PRODUCTS: 'products',
  CART: 'cart',
  WISHLIST: 'wishlist',
  COMPARE: 'compare',
  RECENTLY_VIEWED: 'recently_viewed',
  USER: 'current_user',
  USERS: 'users_db',
  ORDERS: 'orders',
  COUPONS: 'coupons',
  REVIEWS: 'reviews',
  BANNERS: 'banners',
  BLOG: 'blog_posts',
  SETTINGS: 'store_settings',
  CUSTOM_REQUESTS: 'custom_requests',
  CONSULTATIONS: 'consultations',
  NEWSLETTER: 'newsletter_subscribers',
  RETURNS: 'return_requests',
};
