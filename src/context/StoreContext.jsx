import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import { storage, STORAGE_KEYS } from '../services/storage';
import { productsData } from '../data/products';
import { categoriesData } from '../data/categories';
import { couponsData, defaultStoreSettings } from '../data/coupons';
import { reviewsData } from '../data/reviews';
import { bannersData } from '../data/banners';
import { blogData } from '../data/blog';
import { demoOrdersData } from '../data/demoOrders';
import { calculateCustomizedPrice, generateOrderId } from '../utils/formatters';

const StoreContext = createContext(null);

const DEFAULT_DEMO_USER = {
  id: 'user-demo-1',
  fullName: 'Amina Chowdhury',
  email: 'amina.demo@nordhavn.com',
  phone: '+880 1711-002341',
  role: 'customer',
  referralCode: 'AMINA-NORD26',
  addresses: [
    {
      id: 'addr-1',
      label: 'Home (Gulshan)',
      fullName: 'Amina Chowdhury',
      phone: '+880 1711-002341',
      country: 'Bangladesh',
      city: 'Dhaka',
      area: 'Gulshan 2',
      address: 'House 14, Road 71, Apartment 4B',
      postcode: '1212',
      isDefault: true,
    },
  ],
};

export function StoreProvider({ children }) {
  // Core catalog & admin-managed state (validated against corrupted LocalStorage shapes)
  const [products, setProducts] = useState(() => storage.getArray(STORAGE_KEYS.PRODUCTS, productsData));
  const [categories, setCategories] = useState(categoriesData);
  const [coupons, setCoupons] = useState(() => storage.getArray(STORAGE_KEYS.COUPONS, couponsData));
  const [reviews, setReviews] = useState(() => storage.getArray(STORAGE_KEYS.REVIEWS, reviewsData));
  const [banners, setBanners] = useState(() => storage.getArray(STORAGE_KEYS.BANNERS, bannersData));
  const [blogPosts, setBlogPosts] = useState(() => storage.getArray(STORAGE_KEYS.BLOG, blogData));
  const [settings, setSettings] = useState(() => ({
    ...defaultStoreSettings,
    ...storage.getObject(STORAGE_KEYS.SETTINGS, defaultStoreSettings),
  }));

  // Customer shopping state
  const [cart, setCart] = useState(() => storage.getArray(STORAGE_KEYS.CART, []));
  const [wishlist, setWishlist] = useState(() => storage.getArray(STORAGE_KEYS.WISHLIST, ['prod-1', 'prod-5']));
  const [compareIds, setCompareIds] = useState(() => storage.getArray(STORAGE_KEYS.COMPARE, []));
  const [recentlyViewed, setRecentlyViewed] = useState(() =>
    storage.getArray(STORAGE_KEYS.RECENTLY_VIEWED, ['prod-1', 'prod-3', 'prod-7'])
  );
  const [appliedCouponCode, setAppliedCouponCode] = useState('');

  // Demo auth & orders
  const [usersDb, setUsersDb] = useState(() =>
    storage.getArray(STORAGE_KEYS.USERS, [{ ...DEFAULT_DEMO_USER, password: 'password123' }])
  );
  const [currentUser, setCurrentUser] = useState(() => storage.get(STORAGE_KEYS.USER, null));
  const [orders, setOrders] = useState(() => storage.getArray(STORAGE_KEYS.ORDERS, demoOrdersData));
  const [returnRequests, setReturnRequests] = useState(() => storage.getArray(STORAGE_KEYS.RETURNS, []));
  const [customRequests, setCustomRequests] = useState(() => storage.getArray(STORAGE_KEYS.CUSTOM_REQUESTS, []));
  const [consultations, setConsultations] = useState(() => storage.getArray(STORAGE_KEYS.CONSULTATIONS, []));
  const [newsletterSubscribers, setNewsletterSubscribers] = useState(() =>
    storage.getArray(STORAGE_KEYS.NEWSLETTER, [])
  );

  // UI overlays
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [toasts, setToasts] = useState([]);

  // Persist to LocalStorage
  useEffect(() => { storage.set(STORAGE_KEYS.PRODUCTS, products); }, [products]);
  useEffect(() => { storage.set(STORAGE_KEYS.COUPONS, coupons); }, [coupons]);
  useEffect(() => { storage.set(STORAGE_KEYS.REVIEWS, reviews); }, [reviews]);
  useEffect(() => { storage.set(STORAGE_KEYS.BANNERS, banners); }, [banners]);
  useEffect(() => { storage.set(STORAGE_KEYS.BLOG, blogPosts); }, [blogPosts]);
  useEffect(() => { storage.set(STORAGE_KEYS.SETTINGS, settings); }, [settings]);
  useEffect(() => { storage.set(STORAGE_KEYS.CART, cart); }, [cart]);
  useEffect(() => { storage.set(STORAGE_KEYS.WISHLIST, wishlist); }, [wishlist]);
  useEffect(() => { storage.set(STORAGE_KEYS.COMPARE, compareIds); }, [compareIds]);
  useEffect(() => { storage.set(STORAGE_KEYS.RECENTLY_VIEWED, recentlyViewed); }, [recentlyViewed]);
  useEffect(() => { storage.set(STORAGE_KEYS.USERS, usersDb); }, [usersDb]);
  useEffect(() => { storage.set(STORAGE_KEYS.USER, currentUser); }, [currentUser]);
  useEffect(() => { storage.set(STORAGE_KEYS.ORDERS, orders); }, [orders]);
  useEffect(() => { storage.set(STORAGE_KEYS.RETURNS, returnRequests); }, [returnRequests]);
  useEffect(() => { storage.set(STORAGE_KEYS.CUSTOM_REQUESTS, customRequests); }, [customRequests]);
  useEffect(() => { storage.set(STORAGE_KEYS.CONSULTATIONS, consultations); }, [consultations]);
  useEffect(() => { storage.set(STORAGE_KEYS.NEWSLETTER, newsletterSubscribers); }, [newsletterSubscribers]);

  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Cart actions with stock validation & variation collision merging
  const addToCart = useCallback(
    (product, quantity = 1, customSelections = null, openDrawer = true) => {
      const safeQty = Math.floor(Number(quantity));
      if (!product || !Number.isFinite(safeQty) || safeQty <= 0) {
        showToast('Please select a valid quantity.', 'error');
        return;
      }
      if (!product.inStock && !product.madeToOrder) {
        showToast(`"${product.name}" is currently out of stock.`, 'error');
        return;
      }

      const maxAllowed = product.madeToOrder ? 99 : Math.max(0, Number(product.stock) || 0);
      if (!product.madeToOrder && maxAllowed === 0) {
        showToast(`"${product.name}" is currently out of stock.`, 'error');
        return;
      }

      const selections = customSelections || {
        material: product.variations?.materials?.[0]?.name || '',
        fabric: product.variations?.fabrics?.[0]?.name || '',
        color: product.variations?.colors?.[0]?.name || '',
        size: product.variations?.sizes?.[0]?.name || '',
      };

      const unitPrice = calculateCustomizedPrice(product, selections);
      const variantKey = `${product.id}__${selections.material}__${selections.fabric}__${selections.color}__${selections.size}`;

      let capped = false;
      setCart((prev) => {
        const existing = prev.find((item) => item.variantKey === variantKey);
        if (existing) {
          const nextQty = Math.min(maxAllowed, existing.quantity + safeQty);
          if (existing.quantity + safeQty > maxAllowed) capped = true;
          return prev.map((item) =>
            item.variantKey === variantKey ? { ...item, quantity: nextQty } : item
          );
        }
        const initialQty = Math.min(maxAllowed, safeQty);
        if (safeQty > maxAllowed) capped = true;
        return [
          ...prev,
          {
            variantKey,
            productId: product.id,
            slug: product.slug,
            sku: product.sku,
            name: product.name,
            image: product.images[0],
            unitPrice,
            quantity: initialQty,
            selections,
          },
        ];
      });

      if (capped) {
        showToast(`Adjusted to maximum available stock (${maxAllowed}) for "${product.name}".`, 'info');
      } else {
        showToast(`Added "${product.name}" to your bag`);
      }
      if (openDrawer) setCartDrawerOpen(true);
    },
    [showToast]
  );

  const removeFromCart = useCallback((variantKey) => {
    setCart((prev) => prev.filter((item) => item.variantKey !== variantKey));
  }, []);

  const updateCartQuantity = useCallback(
    (variantKey, quantity) => {
      const safeQty = Math.floor(Number(quantity));
      if (!Number.isFinite(safeQty)) return;
      if (safeQty <= 0) {
        setCart((prev) => prev.filter((item) => item.variantKey !== variantKey));
        return;
      }
      setCart((prev) =>
        prev.map((item) => {
          if (item.variantKey !== variantKey) return item;
          const product = products.find((p) => p.id === item.productId);
          const maxAllowed =
            !product || product.madeToOrder ? 99 : Math.max(1, Number(product.stock) || 1);
          if (safeQty > maxAllowed) {
            showToast(`Only ${maxAllowed} available in stock for "${item.name}".`, 'info');
          }
          return { ...item, quantity: Math.min(maxAllowed, safeQty) };
        })
      );
    },
    [products, showToast]
  );

  const updateCartItemVariation = useCallback(
    (oldVariantKey, newSelections) => {
      setCart((prev) => {
        const targetItem = prev.find((i) => i.variantKey === oldVariantKey);
        if (!targetItem) return prev;
        const product = products.find((p) => p.id === targetItem.productId);
        if (!product) return prev;

        const unitPrice = calculateCustomizedPrice(product, newSelections);
        const newKey = `${product.id}__${newSelections.material}__${newSelections.fabric}__${newSelections.color}__${newSelections.size}`;
        const maxAllowed = product.madeToOrder ? 99 : Math.max(1, Number(product.stock) || 1);

        // Merge if another cart row already has the exact new variantKey
        const existingMatch = prev.find(
          (i) => i.variantKey === newKey && i.variantKey !== oldVariantKey
        );
        if (existingMatch) {
          return prev
            .filter((i) => i.variantKey !== oldVariantKey)
            .map((i) =>
              i.variantKey === newKey
                ? { ...i, quantity: Math.min(maxAllowed, i.quantity + targetItem.quantity) }
                : i
            );
        }

        return prev.map((item) =>
          item.variantKey === oldVariantKey
            ? { ...item, variantKey: newKey, selections: newSelections, unitPrice }
            : item
        );
      });
      showToast('Updated item configuration');
    },
    [products, showToast]
  );

  const clearCart = useCallback(() => {
    setCart([]);
    setAppliedCouponCode('');
  }, []);

  // Cart totals helper
  const computeCartSummary = useCallback(
    (deliveryMethod = 'Standard Delivery', couponOverride = null) => {
      const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
      const code = (couponOverride !== null ? couponOverride : appliedCouponCode).trim().toUpperCase();
      const coupon = coupons.find((c) => c.code.toUpperCase() === code && c.active);

      let discount = 0;
      let couponValid = false;
      let couponError = '';

      if (code) {
        const isExpired =
          coupon?.expiresAt && new Date(`${coupon.expiresAt}T23:59:59Z`) < new Date();
        if (!coupon) {
          couponError = 'Invalid or inactive coupon code.';
        } else if (isExpired) {
          couponError = `Coupon ${coupon.code} has expired.`;
        } else if (subtotal < coupon.minOrder) {
          couponError = `Minimum order of $${coupon.minOrder} required for ${coupon.code}.`;
        } else {
          couponValid = true;
          discount =
            coupon.type === 'percent'
              ? Math.round((subtotal * coupon.value) / 100)
              : Math.min(subtotal, coupon.value);
        }
      }

      const discountedSubtotal = Math.max(0, subtotal - discount);

      let baseDelivery = settings.standardDeliveryFee;
      if (deliveryMethod === 'Express Delivery') baseDelivery = settings.expressDeliveryFee;
      if (deliveryMethod === 'White-Glove Assembly') baseDelivery = settings.whiteGloveDeliveryFee;

      const qualifiesFreeDelivery = subtotal >= settings.freeDeliveryThreshold && subtotal > 0;
      const deliveryFee =
        subtotal === 0
          ? 0
          : qualifiesFreeDelivery && deliveryMethod === 'Standard Delivery'
          ? 0
          : qualifiesFreeDelivery && deliveryMethod === 'White-Glove Assembly'
          ? 0
          : baseDelivery;

      const serviceCharge = Math.round(discountedSubtotal * (settings.serviceChargeRate || 0));
      const tax = Math.round(discountedSubtotal * (settings.taxRate || 0));
      const total = discountedSubtotal + deliveryFee + serviceCharge + tax;
      const remainingForFreeDelivery = Math.max(0, settings.freeDeliveryThreshold - subtotal);

      return {
        subtotal,
        discount,
        couponValid,
        couponError,
        appliedCoupon: couponValid ? coupon : null,
        deliveryFee,
        qualifiesFreeDelivery,
        remainingForFreeDelivery,
        serviceCharge,
        tax,
        total,
      };
    },
    [cart, appliedCouponCode, coupons, settings]
  );

  // Wishlist & Compare & Recently Viewed
  const toggleWishlist = useCallback(
    (productId) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        showToast(exists ? 'Removed from wishlist' : 'Saved to wishlist', 'info');
        return exists ? prev.filter((id) => id !== productId) : [productId, ...prev];
      });
    },
    [showToast]
  );

  const toggleCompare = useCallback(
    (productId) => {
      setCompareIds((prev) => {
        if (prev.includes(productId)) {
          showToast('Removed from comparison', 'info');
          return prev.filter((id) => id !== productId);
        }
        if (prev.length >= 4) {
          showToast('You can compare up to 4 pieces at a time', 'error');
          return prev;
        }
        showToast('Added to product comparison');
        return [...prev, productId];
      });
    },
    [showToast]
  );

  const recordRecentlyViewed = useCallback((productId) => {
    setRecentlyViewed((prev) => [productId, ...prev.filter((id) => id !== productId)].slice(0, 8));
  }, []);

  // Demo Auth Actions
  const loginDemoUser = useCallback(
    (email, password) => {
      const found = usersDb.find(
        (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
      );
      if (!found) {
        return { ok: false, message: 'Invalid email or password. Try amina.demo@nordhavn.com / password123' };
      }
      const { password: _, ...safeUser } = found;
      setCurrentUser(safeUser);
      showToast(`Welcome back, ${safeUser.fullName}`);
      return { ok: true, user: safeUser };
    },
    [usersDb, showToast]
  );

  const registerDemoUser = useCallback(
    ({ fullName, email, phone, password }) => {
      if (usersDb.some((u) => u.email.toLowerCase() === email.trim().toLowerCase())) {
        return { ok: false, message: 'An account with this email already exists.' };
      }
      const newUser = {
        id: `user-${Date.now()}`,
        fullName,
        email: email.trim(),
        phone,
        password,
        role: 'customer',
        referralCode: `${fullName.split(' ')[0].toUpperCase()}-NORD26`,
        addresses: [],
      };
      setUsersDb((prev) => [...prev, newUser]);
      const { password: _, ...safeUser } = newUser;
      setCurrentUser(safeUser);
      showToast(`Account created for ${fullName} (Demo Auth)`);
      return { ok: true, user: safeUser };
    },
    [usersDb, showToast]
  );

  const logoutDemoUser = useCallback(() => {
    setCurrentUser(null);
    showToast('Signed out successfully', 'info');
  }, [showToast]);

  const updateUserProfile = useCallback(
    (updates) => {
      if (!currentUser) return;
      const updated = { ...currentUser, ...updates };
      setCurrentUser(updated);
      setUsersDb((prev) =>
        prev.map((u) => (u.id === currentUser.id ? { ...u, ...updates } : u))
      );
      showToast('Profile updated');
    },
    [currentUser, showToast]
  );

  // Order placement & tracking
  const placeOrder = useCallback(
    ({ customer, deliveryMethod, paymentMethod, couponCode }) => {
      const summary = computeCartSummary(deliveryMethod, couponCode);
      const orderId = generateOrderId();
      const now = new Date();
      const formattedTime = `${now.toISOString().slice(0, 10)} ${now.toTimeString().slice(0, 5)}`;

      const newOrder = {
        id: orderId,
        createdAt: now.toISOString(),
        status: 'Order Confirmed',
        customer,
        deliveryMethod,
        paymentMethod,
        paymentStatus:
          paymentMethod === 'Cash on Delivery' ? 'Pay on Delivery' : 'Simulated Paid (Demo)',
        couponCode: summary.appliedCoupon?.code || '',
        subtotal: summary.subtotal,
        discount: summary.discount,
        deliveryFee: summary.deliveryFee,
        serviceCharge: summary.serviceCharge,
        tax: summary.tax,
        total: summary.total,
        items: cart.map((item) => ({ ...item })),
        timeline: [
          {
            status: 'Order Confirmed',
            date: formattedTime,
            note: `Order placed via ${paymentMethod}. Demo confirmation generated.`,
          },
        ],
      };

      setOrders((prev) => [newOrder, ...prev]);

      // Decrease stock locally
      setProducts((prev) =>
        prev.map((p) => {
          const orderedQty = cart
            .filter((item) => item.productId === p.id)
            .reduce((sum, i) => sum + i.quantity, 0);
          if (!orderedQty) return p;
          const nextStock = Math.max(0, p.stock - orderedQty);
          return { ...p, stock: nextStock, inStock: nextStock > 0 || p.madeToOrder };
        })
      );

      clearCart();
      showToast(`Order ${orderId} confirmed!`);
      return newOrder;
    },
    [cart, computeCartSummary, clearCart, showToast]
  );

  const updateOrderStatus = useCallback(
    (orderId, newStatus) => {
      const now = new Date();
      const formattedTime = `${now.toISOString().slice(0, 10)} ${now.toTimeString().slice(0, 5)}`;
      setOrders((prev) =>
        prev.map((ord) => {
          if (ord.id !== orderId) return ord;
          return {
            ...ord,
            status: newStatus,
            timeline: [
              ...ord.timeline,
              {
                status: newStatus,
                date: formattedTime,
                note: `Status updated to ${newStatus} by Nordhavn Operations.`,
              },
            ],
          };
        })
      );
      showToast(`Order ${orderId} updated to ${newStatus}`);
    },
    [showToast]
  );

  // Reviews, Returns, Custom Requests, Consultations, Newsletter
  const addReview = useCallback(
    (review) => {
      const newRev = {
        id: `rev-${Date.now()}`,
        date: new Date().toISOString().slice(0, 10),
        verified: true,
        status: 'approved',
        ...review,
      };
      setReviews((prev) => [newRev, ...prev]);
      showToast('Thank you! Your review has been published.');
    },
    [showToast]
  );

  const deleteReview = useCallback((id) => {
    setReviews((prev) => prev.filter((r) => r.id !== id));
    showToast('Review removed', 'info');
  }, [showToast]);

  const submitReturnRequest = useCallback(
    (req) => {
      const entry = {
        id: `RET-${Math.floor(1000 + Math.random() * 9000)}`,
        createdAt: new Date().toISOString(),
        status: 'Under Review (Demo)',
        ...req,
      };
      setReturnRequests((prev) => [entry, ...prev]);
      showToast(`Return request ${entry.id} submitted`);
      return entry;
    },
    [showToast]
  );

  const submitCustomRequest = useCallback(
    (req) => {
      const entry = { id: `CST-${Date.now()}`, createdAt: new Date().toISOString(), ...req };
      setCustomRequests((prev) => [entry, ...prev]);
      showToast('Bespoke furniture request received!');
      return entry;
    },
    [showToast]
  );

  const submitConsultation = useCallback(
    (req) => {
      const entry = { id: `CNS-${Date.now()}`, createdAt: new Date().toISOString(), ...req };
      setConsultations((prev) => [entry, ...prev]);
      showToast('Interior design consultation booked!');
      return entry;
    },
    [showToast]
  );

  const subscribeNewsletter = useCallback(
    (email) => {
      const clean = email.trim().toLowerCase();
      if (!clean || !clean.includes('@')) {
        showToast('Please enter a valid email address', 'error');
        return false;
      }
      if (!newsletterSubscribers.includes(clean)) {
        setNewsletterSubscribers((prev) => [clean, ...prev]);
      }
      showToast('Welcome to the Nordhavn Journal! Use code NORD10 for 10% off.');
      return true;
    },
    [newsletterSubscribers, showToast]
  );

  // Admin Product / Coupon / Banner / Blog CRUD
  const saveProduct = useCallback(
    (productObj) => {
      setProducts((prev) => {
        const exists = prev.some((p) => p.id === productObj.id);
        if (exists) {
          return prev.map((p) => (p.id === productObj.id ? productObj : p));
        }
        return [productObj, ...prev];
      });
      showToast(`Saved product "${productObj.name}"`);
    },
    [showToast]
  );

  const deleteProduct = useCallback(
    (productId) => {
      setProducts((prev) => prev.filter((p) => p.id !== productId));
      showToast('Product deleted from catalog', 'info');
    },
    [showToast]
  );

  const addCoupon = useCallback(
    (coupon) => {
      setCoupons((prev) => [coupon, ...prev.filter((c) => c.code !== coupon.code)]);
      showToast(`Coupon ${coupon.code} saved`);
    },
    [showToast]
  );

  const toggleCoupon = useCallback((code) => {
    setCoupons((prev) =>
      prev.map((c) => (c.code === code ? { ...c, active: !c.active } : c))
    );
  }, []);

  const deleteCoupon = useCallback((code) => {
    setCoupons((prev) => prev.filter((c) => c.code !== code));
    showToast(`Coupon ${code} deleted`, 'info');
  }, [showToast]);

  const updateBanner = useCallback(
    (bannerId, updates) => {
      setBanners((prev) => prev.map((b) => (b.id === bannerId ? { ...b, ...updates } : b)));
      showToast('Homepage banner updated');
    },
    [showToast]
  );

  const addBlogPost = useCallback(
    (post) => {
      setBlogPosts((prev) => [post, ...prev]);
      showToast(`Published article "${post.title}"`);
    },
    [showToast]
  );

  const deleteBlogPost = useCallback((id) => {
    setBlogPosts((prev) => prev.filter((b) => b.id !== id));
    showToast('Blog post deleted', 'info');
  }, [showToast]);

  const updateSettings = useCallback(
    (updates) => {
      setSettings((prev) => ({ ...prev, ...updates }));
      showToast('Store settings saved');
    },
    [showToast]
  );

  const cartCount = useMemo(() => cart.reduce((sum, i) => sum + i.quantity, 0), [cart]);

  const value = {
    products,
    categories,
    setCategories,
    coupons,
    reviews,
    banners,
    blogPosts,
    settings,
    cart,
    cartCount,
    wishlist,
    compareIds,
    recentlyViewed,
    appliedCouponCode,
    setAppliedCouponCode,
    currentUser,
    usersDb,
    orders,
    returnRequests,
    customRequests,
    consultations,
    newsletterSubscribers,
    cartDrawerOpen,
    setCartDrawerOpen,
    quickViewProduct,
    setQuickViewProduct,
    toasts,
    showToast,
    dismissToast,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    updateCartItemVariation,
    clearCart,
    computeCartSummary,
    toggleWishlist,
    toggleCompare,
    recordRecentlyViewed,
    loginDemoUser,
    registerDemoUser,
    logoutDemoUser,
    updateUserProfile,
    placeOrder,
    updateOrderStatus,
    addReview,
    deleteReview,
    submitReturnRequest,
    submitCustomRequest,
    submitConsultation,
    subscribeNewsletter,
    saveProduct,
    deleteProduct,
    addCoupon,
    toggleCoupon,
    deleteCoupon,
    updateBanner,
    addBlogPost,
    deleteBlogPost,
    updateSettings,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}

