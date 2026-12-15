import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, Tag, Truck, ArrowRight, ShoppingBag } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatPrice } from '../../utils/formatters';
import SafeImage from '../../components/common/SafeImage';

export default function CartPage() {
  const {
    cart,
    products,
    coupons,
    settings,
    appliedCouponCode,
    setAppliedCouponCode,
    updateCartQuantity,
    removeFromCart,
    updateCartItemVariation,
    computeCartSummary,
    showToast,
  } = useStore();

  const [couponInput, setCouponInput] = useState(appliedCouponCode);
  const [deliveryMethod, setDeliveryMethod] = useState('Standard Delivery');

  const summary = computeCartSummary(deliveryMethod);
  const progressPct = Math.min(
    100,
    Math.round((summary.subtotal / Math.max(1, settings.freeDeliveryThreshold)) * 100)
  );

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    setAppliedCouponCode(couponInput.trim().toUpperCase());
    const check = computeCartSummary(deliveryMethod, couponInput.trim().toUpperCase());
    if (check.couponValid) {
      showToast(`Coupon ${check.appliedCoupon.code} applied!`);
    } else if (check.couponError) {
      showToast(check.couponError, 'error');
    }
  };

  return (
    <div className="container-editorial py-8 pb-16">
      <h1 className="font-serif text-3xl sm:text-5xl text-secondary mb-2">Shopping Bag</h1>
      <p className="text-sm text-muted mb-8">
        Review your customized furniture pieces, apply atelier codes, and estimate delivery.
      </p>

      {cart.length === 0 ? (
        <div className="bg-white border border-border p-14 text-center max-w-2xl mx-auto">
          <ShoppingBag className="w-12 h-12 text-border mx-auto mb-4" />
          <h2 className="font-serif text-2xl text-secondary">Your shopping bag is empty</h2>
          <p className="text-sm text-muted mt-2">
            Discover Scandinavian sofas, solid walnut dining tables, and sculptural lighting.
          </p>
          <Link to="/shop" className="btn-primary mt-6 text-xs uppercase tracking-widest">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-8 space-y-4">
            {/* Free delivery threshold banner */}
            <div className="bg-white border border-border p-5">
              <div className="flex items-center gap-2.5 text-sm text-secondary mb-2.5">
                <Truck className="w-4 h-4 text-accent" />
                {summary.qualifiesFreeDelivery ? (
                  <span className="font-medium text-emerald-700">
                    Complimentary White-Glove Delivery unlocked on this order!
                  </span>
                ) : (
                  <span>
                    Add <strong>{formatPrice(summary.remainingForFreeDelivery)}</strong> more to
                    unlock complimentary delivery (Threshold: {formatPrice(settings.freeDeliveryThreshold)})
                  </span>
                )}
              </div>
              <div className="w-full h-2 bg-primary overflow-hidden">
                <div
                  className="h-full bg-accent transition-all duration-500"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            {cart.map((item) => {
              const fullProduct = products.find((p) => p.id === item.productId);
              return (
                <div
                  key={item.variantKey}
                  className="bg-white border border-border p-5 flex flex-col sm:flex-row gap-5"
                >
                  <Link
                    to={`/product/${item.slug}`}
                    className="w-full sm:w-32 h-36 bg-primary shrink-0 overflow-hidden"
                  >
                    <SafeImage
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <Link
                            to={`/product/${item.slug}`}
                            className="font-serif text-xl text-secondary hover:text-accent"
                          >
                            {item.name}
                          </Link>
                          <p className="text-xs text-muted mt-0.5">SKU: {item.sku}</p>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.variantKey)}
                          className="text-muted hover:text-rose-600 p-1"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Inline variation selectors */}
                      {fullProduct && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-4">
                          {fullProduct.variations?.colors?.length > 1 && (
                            <select
                              value={item.selections?.color || ''}
                              onChange={(e) =>
                                updateCartItemVariation(item.variantKey, {
                                  ...item.selections,
                                  color: e.target.value,
                                })
                              }
                              className="bg-primary border border-border px-2.5 py-1.5 text-xs"
                            >
                              {fullProduct.variations.colors.map((c) => (
                                <option key={c.name} value={c.name}>
                                  Color: {c.name}
                                </option>
                              ))}
                            </select>
                          )}
                          {fullProduct.variations?.sizes?.length > 1 && (
                            <select
                              value={item.selections?.size || ''}
                              onChange={(e) =>
                                updateCartItemVariation(item.variantKey, {
                                  ...item.selections,
                                  size: e.target.value,
                                })
                              }
                              className="bg-primary border border-border px-2.5 py-1.5 text-xs"
                            >
                              {fullProduct.variations.sizes.map((s) => (
                                <option key={s.name} value={s.name}>
                                  Size: {s.name}
                                </option>
                              ))}
                            </select>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between mt-5 pt-4 border-t border-border/60">
                      <div className="inline-flex items-center border border-border">
                        <button
                          onClick={() => updateCartQuantity(item.variantKey, item.quantity - 1)}
                          className="p-2 hover:bg-primary"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-4 text-sm font-medium">{item.quantity}</span>
                        <button
                          onClick={() => updateCartQuantity(item.variantKey, item.quantity + 1)}
                          className="p-2 hover:bg-primary"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="text-xs text-muted">{formatPrice(item.unitPrice)} each</p>
                        <p className="text-lg font-semibold text-secondary">
                          {formatPrice(item.unitPrice * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            <div className="pt-2">
              <Link
                to="/shop"
                className="text-xs uppercase tracking-widest text-secondary hover:text-accent font-semibold"
              >
                ← Continue Shopping
              </Link>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-4">
            <div className="bg-white border border-border p-6 sm:p-7 space-y-6 sticky top-28">
              <h2 className="font-serif text-2xl text-secondary">Order Summary</h2>

              {/* Coupon Form */}
              <form onSubmit={handleApplyCoupon} className="space-y-2">
                <label className="text-xs uppercase tracking-wider font-semibold text-secondary flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-accent" /> Coupon Code
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Try NORD10 or WELCOME150"
                    className="input-editorial py-2.5 text-xs uppercase"
                  />
                  <button
                    type="submit"
                    className="bg-secondary text-white px-4 text-xs uppercase tracking-wider hover:bg-accent transition-colors"
                  >
                    Apply
                  </button>
                </div>
                {summary.couponError && (
                  <p className="text-xs text-rose-600">{summary.couponError}</p>
                )}
                {summary.appliedCoupon && (
                  <div className="flex items-center justify-between gap-2 text-xs text-emerald-700 font-medium bg-emerald-50 border border-emerald-200 px-3 py-2">
                    <span>
                      Applied: {summary.appliedCoupon.code} ({summary.appliedCoupon.description})
                    </span>
                    <button
                      type="button"
                      aria-label="Remove coupon"
                      onClick={() => {
                        setAppliedCouponCode('');
                        setCouponInput('');
                        showToast('Coupon removed', 'info');
                      }}
                      className="text-rose-600 hover:underline font-semibold shrink-0"
                    >
                      Remove
                    </button>
                  </div>
                )}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {coupons
                    .filter((c) => c.active)
                    .map((c) => (
                      <button
                        type="button"
                        key={c.code}
                        onClick={() => {
                          setCouponInput(c.code);
                          setAppliedCouponCode(c.code);
                        }}
                        className="text-[10px] bg-primary border border-border px-2 py-0.5 text-muted hover:border-accent hover:text-secondary"
                      >
                        {c.code}
                      </button>
                    ))}
                </div>
              </form>

              {/* Delivery Estimator */}
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-secondary mb-2">
                  Delivery Method
                </label>
                <select
                  value={deliveryMethod}
                  onChange={(e) => setDeliveryMethod(e.target.value)}
                  className="input-editorial py-2.5 text-xs"
                >
                  <option value="Standard Delivery">
                    Standard Delivery ({formatPrice(settings.standardDeliveryFee)})
                  </option>
                  <option value="Express Delivery">
                    Express Delivery ({formatPrice(settings.expressDeliveryFee)})
                  </option>
                  <option value="White-Glove Assembly">
                    White-Glove Assembly ({formatPrice(settings.whiteGloveDeliveryFee)})
                  </option>
                </select>
              </div>

              {/* Breakdown */}
              <div className="space-y-3 text-sm pt-4 border-t border-border">
                <div className="flex justify-between">
                  <span className="text-muted">Subtotal</span>
                  <span className="font-medium text-secondary">{formatPrice(summary.subtotal)}</span>
                </div>
                {summary.discount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Coupon Discount</span>
                    <span>−{formatPrice(summary.discount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-muted">Delivery Charge</span>
                  <span className="font-medium text-secondary">
                    {summary.deliveryFee === 0 ? 'Complimentary' : formatPrice(summary.deliveryFee)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">
                    Handling & Service ({(settings.serviceChargeRate * 100).toFixed(1)}%)
                  </span>
                  <span className="font-medium text-secondary">
                    {formatPrice(summary.serviceCharge)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">
                    Estimated Tax ({(settings.taxRate * 100).toFixed(1)}%)
                  </span>
                  <span className="font-medium text-secondary">{formatPrice(summary.tax)}</span>
                </div>
                <div className="flex justify-between text-lg font-semibold text-secondary pt-3 border-t border-border">
                  <span>Final Total</span>
                  <span>{formatPrice(summary.total)}</span>
                </div>
              </div>

              <Link
                to="/checkout"
                className="btn-primary w-full py-4 text-xs uppercase tracking-[0.18em]"
              >
                Proceed to Checkout <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

