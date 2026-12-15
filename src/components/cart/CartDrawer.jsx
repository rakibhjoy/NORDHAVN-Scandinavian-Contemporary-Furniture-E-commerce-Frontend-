import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, Trash2, ShoppingBag, Truck, ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatPrice } from '../../utils/formatters';
import SafeImage from '../common/SafeImage';

export default function CartDrawer() {
  const {
    cart,
    cartDrawerOpen,
    setCartDrawerOpen,
    updateCartQuantity,
    removeFromCart,
    computeCartSummary,
    settings,
  } = useStore();

  useEffect(() => {
    if (!cartDrawerOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setCartDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [cartDrawerOpen, setCartDrawerOpen]);

  const summary = computeCartSummary('Standard Delivery');
  const progressPct = Math.min(
    100,
    Math.round((summary.subtotal / Math.max(1, settings.freeDeliveryThreshold)) * 100)
  );

  return (
    <AnimatePresence>
      {cartDrawerOpen && (
        <div className="fixed inset-0 z-[85] flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartDrawerOpen(false)}
            className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping Bag"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.28 }}
            className="relative z-10 w-full max-w-md bg-white h-full flex flex-col shadow-elevated"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-secondary" />
                <h2 className="font-serif text-xl text-secondary">
                  Shopping Bag ({cart.reduce((s, i) => s + i.quantity, 0)})
                </h2>
              </div>
              <button
                onClick={() => setCartDrawerOpen(false)}
                className="p-1.5 text-muted hover:text-secondary transition-colors"
                aria-label="Close bag"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Delivery Progress */}
            <div className="px-6 py-3.5 bg-primary border-b border-border">
              <div className="flex items-center gap-2 text-xs text-secondary mb-2">
                <Truck className="w-4 h-4 text-accent shrink-0" />
                {summary.qualifiesFreeDelivery ? (
                  <span className="font-medium text-emerald-700">
                    You unlocked complimentary White-Glove Delivery!
                  </span>
                ) : (
                  <span>
                    Add <strong>{formatPrice(summary.remainingForFreeDelivery)}</strong> more for
                    complimentary delivery
                  </span>
                )}
              </div>
              <div className="w-full h-1.5 bg-border overflow-hidden">
                <div
                  className="h-full bg-accent transition-all duration-500"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5 divide-y divide-border/70">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <ShoppingBag className="w-12 h-12 text-border mb-4" />
                  <p className="font-serif text-xl text-secondary">Your bag is empty</p>
                  <p className="text-sm text-muted mt-1.5 max-w-xs">
                    Explore our Scandinavian collections crafted from solid oak, walnut, and natural linen.
                  </p>
                  <Link
                    to="/shop"
                    onClick={() => setCartDrawerOpen(false)}
                    className="btn-primary mt-6 text-xs uppercase tracking-widest"
                  >
                    Explore Furniture
                  </Link>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.variantKey} className="py-4 first:pt-0 flex gap-4">
                    <Link
                      to={`/product/${item.slug}`}
                      onClick={() => setCartDrawerOpen(false)}
                      className="w-20 h-24 bg-primary shrink-0 overflow-hidden"
                    >
                      <SafeImage
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </Link>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          to={`/product/${item.slug}`}
                          onClick={() => setCartDrawerOpen(false)}
                          className="font-serif text-sm font-medium text-secondary hover:text-accent line-clamp-1"
                        >
                          {item.name}
                        </Link>
                        <button
                          onClick={() => removeFromCart(item.variantKey)}
                          className="text-muted hover:text-rose-600 transition-colors"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <p className="text-[11px] text-muted mt-1 line-clamp-2">
                        {[
                          item.selections?.color,
                          item.selections?.material,
                          item.selections?.fabric,
                          item.selections?.size,
                        ]
                          .filter(Boolean)
                          .join(' · ')}
                      </p>

                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center border border-border">
                          <button
                            onClick={() => updateCartQuantity(item.variantKey, item.quantity - 1)}
                            className="p-1.5 hover:bg-primary"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 text-xs font-medium">{item.quantity}</span>
                          <button
                            onClick={() => updateCartQuantity(item.variantKey, item.quantity + 1)}
                            className="p-1.5 hover:bg-primary"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="text-sm font-semibold text-secondary">
                          {formatPrice(item.unitPrice * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="px-6 py-5 border-t border-border bg-primary/50 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted">Subtotal</span>
                  <span className="font-semibold text-secondary text-base">
                    {formatPrice(summary.subtotal)}
                  </span>
                </div>
                <p className="text-[11px] text-muted">
                  Taxes, coupons, and delivery options calculated at checkout.
                </p>
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <Link
                    to="/cart"
                    onClick={() => setCartDrawerOpen(false)}
                    className="btn-secondary py-3 text-xs uppercase tracking-wider text-center"
                  >
                    View Bag
                  </Link>
                  <Link
                    to="/checkout"
                    onClick={() => setCartDrawerOpen(false)}
                    className="btn-primary py-3 text-xs uppercase tracking-wider text-center"
                  >
                    Checkout
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

