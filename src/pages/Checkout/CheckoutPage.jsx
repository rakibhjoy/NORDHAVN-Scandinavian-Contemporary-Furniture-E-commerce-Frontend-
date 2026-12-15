import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, Truck, CreditCard, CheckCircle2, Printer, ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatPrice, formatDate } from '../../utils/formatters';
import SafeImage from '../../components/common/SafeImage';

const PAYMENT_METHODS = [
  {
    id: 'Cash on Delivery',
    label: 'Cash on Delivery',
    desc: 'Pay in cash or card upon White-Glove delivery inspection.',
  },
  {
    id: 'bKash (Demo)',
    label: 'bKash (Demo Payment)',
    desc: 'Simulated mobile wallet checkout — no real charge is processed.',
  },
  {
    id: 'Nagad (Demo)',
    label: 'Nagad (Demo Payment)',
    desc: 'Simulated Nagad confirmation — frontend demonstration only.',
  },
  {
    id: 'SSLCommerz (Demo)',
    label: 'SSLCommerz Cards & Banking (Demo)',
    desc: 'Simulated Visa / Mastercard / Amex gateway confirmation.',
  },
];

export default function CheckoutPage() {
  const navigate = useNavigate();
  const {
    cart,
    currentUser,
    settings,
    appliedCouponCode,
    computeCartSummary,
    placeOrder,
  } = useStore();

  const defaultAddr = currentUser?.addresses?.[0];

  const [form, setForm] = useState({
    fullName: currentUser?.fullName || '',
    email: currentUser?.email || '',
    phone: currentUser?.phone || '',
    country: defaultAddr?.country || 'Bangladesh',
    city: defaultAddr?.city || 'Dhaka',
    area: defaultAddr?.area || '',
    address: defaultAddr?.address || '',
    postcode: defaultAddr?.postcode || '',
    instructions: '',
  });

  const [deliveryMethod, setDeliveryMethod] = useState('White-Glove Assembly');
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');
  const [confirmedOrder, setConfirmedOrder] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [validationError, setValidationError] = useState('');

  const summary = computeCartSummary(deliveryMethod, appliedCouponCode);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cart.length === 0 || isSubmitting) return;
    setValidationError('');

    const cleanPhone = form.phone.replace(/[\s\-()]/g, '');
    if (cleanPhone.length < 7 || !/^\+?\d+$/.test(cleanPhone)) {
      setValidationError('Please enter a valid phone number (at least 7 digits).');
      return;
    }
    if (form.postcode.trim().length < 3) {
      setValidationError('Please enter a valid postcode.');
      return;
    }

    setIsSubmitting(true);
    const order = placeOrder({
      customer: form,
      deliveryMethod,
      paymentMethod,
      couponCode: appliedCouponCode,
    });
    setConfirmedOrder(order);
    setIsSubmitting(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (confirmedOrder) {
    return (
      <div className="container-editorial py-14 pb-24 max-w-3xl">
        <div className="bg-white border border-border p-8 sm:p-12 space-y-8">
          <div className="text-center space-y-3">
            <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto" />
            <p className="eyebrow">Order Confirmed (Frontend Demo)</p>
            <h1 className="font-serif text-3xl sm:text-4xl text-secondary">
              Thank you, {confirmedOrder.customer.fullName}
            </h1>
            <p className="text-sm text-muted">
              Your demo order <strong>{confirmedOrder.id}</strong> has been recorded in LocalStorage.
              No real payment was processed.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-primary p-6 text-sm">
            <div>
              <p className="text-xs uppercase tracking-wider text-muted mb-1">Order Number</p>
              <p className="font-semibold text-secondary">{confirmedOrder.id}</p>
              <p className="text-xs text-muted mt-2">{formatDate(confirmedOrder.createdAt)}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-muted mb-1">Payment & Delivery</p>
              <p className="font-medium text-secondary">{confirmedOrder.paymentMethod}</p>
              <p className="text-xs text-muted mt-1">{confirmedOrder.deliveryMethod}</p>
            </div>
            <div className="sm:col-span-2 pt-3 border-t border-border">
              <p className="text-xs uppercase tracking-wider text-muted mb-1">Delivery Address</p>
              <p className="text-secondary">
                {confirmedOrder.customer.address}, {confirmedOrder.customer.area},{' '}
                {confirmedOrder.customer.city} {confirmedOrder.customer.postcode},{' '}
                {confirmedOrder.customer.country}
              </p>
            </div>
          </div>

          <div className="divide-y divide-border/70">
            {confirmedOrder.items.map((item) => (
              <div key={item.variantKey} className="py-3.5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <SafeImage src={item.image} alt={item.name} className="w-14 h-14 object-cover bg-primary" />
                  <div>
                    <p className="font-medium text-sm text-secondary">{item.name}</p>
                    <p className="text-xs text-muted">Qty: {item.quantity} · {item.selections?.color}</p>
                  </div>
                </div>
                <span className="font-semibold text-sm text-secondary">
                  {formatPrice(item.unitPrice * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-2 text-sm pt-4 border-t border-border">
            <div className="flex justify-between"><span className="text-muted">Subtotal</span><span>{formatPrice(confirmedOrder.subtotal)}</span></div>
            {confirmedOrder.discount > 0 && (
              <div className="flex justify-between text-emerald-700"><span>Discount</span><span>−{formatPrice(confirmedOrder.discount)}</span></div>
            )}
            <div className="flex justify-between"><span className="text-muted">Delivery</span><span>{confirmedOrder.deliveryFee === 0 ? 'Complimentary' : formatPrice(confirmedOrder.deliveryFee)}</span></div>
            <div className="flex justify-between"><span className="text-muted">Service Charge</span><span>{formatPrice(confirmedOrder.serviceCharge)}</span></div>
            <div className="flex justify-between"><span className="text-muted">Tax</span><span>{formatPrice(confirmedOrder.tax)}</span></div>
            <div className="flex justify-between text-lg font-semibold text-secondary pt-3 border-t border-border">
              <span>Total</span>
              <span>{formatPrice(confirmedOrder.total)}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2 no-print">
            <Link
              to={`/track-order?id=${confirmedOrder.id}`}
              className="btn-primary text-xs uppercase tracking-widest"
            >
              Track Order Live <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              onClick={() => window.print()}
              className="btn-secondary text-xs uppercase tracking-widest"
            >
              <Printer className="w-4 h-4" /> Print Demo Invoice
            </button>
            <Link to="/shop" className="text-xs uppercase tracking-widest text-muted hover:text-secondary px-4">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="container-editorial py-20 text-center">
        <h1 className="font-serif text-3xl text-secondary">Your bag is empty</h1>
        <p className="text-sm text-muted mt-2">Add furniture pieces before proceeding to checkout.</p>
        <button onClick={() => navigate('/shop')} className="btn-primary mt-6 text-xs uppercase tracking-widest">
          Return to Shop
        </button>
      </div>
    );
  }

  return (
    <div className="container-editorial py-8 pb-16">
      <div className="mb-8">
        <p className="eyebrow mb-1">Simulated Frontend Checkout</p>
        <h1 className="font-serif text-3xl sm:text-5xl text-secondary">Checkout</h1>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Customer, Delivery, Payment */}
        <div className="lg:col-span-7 space-y-8">
          {/* Customer Information */}
          <div className="bg-white border border-border p-6 sm:p-8 space-y-5">
            <h2 className="font-serif text-2xl text-secondary">1. Customer & Delivery Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-secondary mb-1.5">Full Name *</label>
                <input
                  type="text"
                  required
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  className="input-editorial"
                  placeholder="Amina Chowdhury"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-secondary mb-1.5">Email Address *</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="input-editorial"
                  placeholder="name@example.com"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-secondary mb-1.5">Phone Number *</label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="input-editorial"
                  placeholder="+880 17XX-XXXXXX"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-secondary mb-1.5">Country *</label>
                <input
                  type="text"
                  required
                  value={form.country}
                  onChange={(e) => setForm({ ...form, country: e.target.value })}
                  className="input-editorial"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-secondary mb-1.5">City *</label>
                <input
                  type="text"
                  required
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className="input-editorial"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-secondary mb-1.5">Area / Neighborhood *</label>
                <input
                  type="text"
                  required
                  value={form.area}
                  onChange={(e) => setForm({ ...form, area: e.target.value })}
                  className="input-editorial"
                  placeholder="Gulshan 2 / Frederiksberg"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-secondary mb-1.5">Postcode *</label>
                <input
                  type="text"
                  required
                  value={form.postcode}
                  onChange={(e) => setForm({ ...form, postcode: e.target.value })}
                  className="input-editorial"
                  placeholder="1212"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-secondary mb-1.5">Street Delivery Address *</label>
                <input
                  type="text"
                  required
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className="input-editorial"
                  placeholder="House, Road, Floor, Apartment"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-secondary mb-1.5">
                  Delivery Instructions (Optional)
                </label>
                <textarea
                  rows={2}
                  value={form.instructions}
                  onChange={(e) => setForm({ ...form, instructions: e.target.value })}
                  className="input-editorial"
                  placeholder="Elevator access, gate code, preferred time window..."
                />
              </div>
            </div>
          </div>

          {/* Delivery Method */}
          <div className="bg-white border border-border p-6 sm:p-8 space-y-4">
            <h2 className="font-serif text-2xl text-secondary flex items-center gap-2">
              <Truck className="w-5 h-5 text-accent" /> 2. Delivery Method
            </h2>
            <div className="space-y-3">
              {[
                {
                  id: 'Standard Delivery',
                  fee: settings.standardDeliveryFee,
                  eta: '5–8 business days · Threshold drop-off',
                },
                {
                  id: 'Express Delivery',
                  fee: settings.expressDeliveryFee,
                  eta: '2–4 business days · Priority scheduled dispatch',
                },
                {
                  id: 'White-Glove Assembly',
                  fee: settings.whiteGloveDeliveryFee,
                  eta: 'In-room placement, full assembly & packaging removal',
                },
              ].map((m) => (
                <label
                  key={m.id}
                  className={`flex items-start justify-between gap-4 p-4 border cursor-pointer transition-colors ${
                    deliveryMethod === m.id ? 'border-secondary bg-primary' : 'border-border'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <input
                      type="radio"
                      name="deliveryMethod"
                      checked={deliveryMethod === m.id}
                      onChange={() => setDeliveryMethod(m.id)}
                      className="mt-1 accent-[#A67C52]"
                    />
                    <div>
                      <p className="text-sm font-semibold text-secondary">{m.id}</p>
                      <p className="text-xs text-muted mt-0.5">{m.eta}</p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-secondary shrink-0">
                    {summary.qualifiesFreeDelivery && m.id !== 'Express Delivery'
                      ? 'Free'
                      : formatPrice(m.fee)}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Payment Method */}
          <div className="bg-white border border-border p-6 sm:p-8 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-serif text-2xl text-secondary flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-accent" /> 3. Payment Method
              </h2>
              <span className="text-[11px] bg-amber-50 text-amber-800 border border-amber-200 px-2.5 py-1">
                Demo Simulation Only — No Real Charges
              </span>
            </div>
            <div className="space-y-3">
              {PAYMENT_METHODS.map((pm) => (
                <label
                  key={pm.id}
                  className={`flex items-start gap-3 p-4 border cursor-pointer transition-colors ${
                    paymentMethod === pm.id ? 'border-secondary bg-primary' : 'border-border'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === pm.id}
                    onChange={() => setPaymentMethod(pm.id)}
                    className="mt-1 accent-[#A67C52]"
                  />
                  <div>
                    <p className="text-sm font-semibold text-secondary">{pm.label}</p>
                    <p className="text-xs text-muted mt-0.5">{pm.desc}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Order Summary */}
        <div className="lg:col-span-5">
          <div className="bg-white border border-border p-6 sm:p-8 space-y-6 sticky top-28">
            <h2 className="font-serif text-2xl text-secondary">Order Summary</h2>

            <div className="divide-y divide-border/70 max-h-72 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={item.variantKey} className="py-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <SafeImage
                      src={item.image}
                      alt={item.name}
                      className="w-14 h-14 object-cover bg-primary shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-secondary truncate">{item.name}</p>
                      <p className="text-[11px] text-muted truncate">
                        Qty {item.quantity} · {item.selections?.color} · {item.selections?.size}
                      </p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-secondary shrink-0">
                    {formatPrice(item.unitPrice * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-2.5 text-sm pt-4 border-t border-border">
              <div className="flex justify-between">
                <span className="text-muted">Subtotal</span>
                <span>{formatPrice(summary.subtotal)}</span>
              </div>
              {summary.discount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Discount ({summary.appliedCoupon?.code})</span>
                  <span>−{formatPrice(summary.discount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-muted">Delivery ({deliveryMethod})</span>
                <span>{summary.deliveryFee === 0 ? 'Complimentary' : formatPrice(summary.deliveryFee)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Service Charge</span>
                <span>{formatPrice(summary.serviceCharge)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Tax</span>
                <span>{formatPrice(summary.tax)}</span>
              </div>
              <div className="flex justify-between text-xl font-semibold text-secondary pt-3 border-t border-border">
                <span>Final Total</span>
                <span>{formatPrice(summary.total)}</span>
              </div>
            </div>

            {validationError && (
              <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 p-3">
                {validationError}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary w-full py-4 text-xs uppercase tracking-[0.2em]"
            >
              {isSubmitting ? 'Confirming Order...' : `Place Order (Demo) · ${formatPrice(summary.total)}`}
            </button>

            <p className="text-[11px] text-muted flex items-center justify-center gap-1.5 text-center">
              <ShieldCheck className="w-4 h-4 text-accent shrink-0" />
              Frontend demo checkout — generates an instant trackable Order ID.
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}

