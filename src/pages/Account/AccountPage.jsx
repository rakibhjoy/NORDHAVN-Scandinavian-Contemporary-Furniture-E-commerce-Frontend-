import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  User,
  MapPin,
  Package,
  Heart,
  Star,
  RotateCcw,
  LogOut,
  Gift,
  Copy,
  AlertCircle,
  Plus,
  Trash2,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatPrice, formatDate } from '../../utils/formatters';
import ProductCard from '../../components/product/ProductCard';

export default function AccountPage() {
  const {
    currentUser,
    loginDemoUser,
    registerDemoUser,
    logoutDemoUser,
    updateUserProfile,
    orders,
    wishlist,
    products,
    reviews,
    returnRequests,
    submitReturnRequest,
    showToast,
  } = useStore();

  // Auth form states
  const [authMode, setAuthMode] = useState('login'); // login | register | forgot
  const [email, setEmail] = useState('amina.demo@nordhavn.com');
  const [password, setPassword] = useState('password123');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [authMsg, setAuthMsg] = useState('');

  // Account dashboard tab
  const [tab, setTab] = useState('orders');
  const [profileName, setProfileName] = useState(currentUser?.fullName || '');
  const [profilePhone, setProfilePhone] = useState(currentUser?.phone || '');
  const [newAddress, setNewAddress] = useState({
    label: '',
    city: '',
    area: '',
    address: '',
    postcode: '',
    country: 'Bangladesh',
  });
  const [returnForm, setReturnForm] = useState({ orderId: '', reason: '', notes: '' });

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    setAuthMsg('');
    if (authMode === 'login') {
      const res = loginDemoUser(email, password);
      if (!res.ok) setAuthMsg(res.message);
      else {
        setProfileName(res.user.fullName);
        setProfilePhone(res.user.phone || '');
      }
    } else if (authMode === 'register') {
      const res = registerDemoUser({ fullName, email, phone, password });
      if (!res.ok) setAuthMsg(res.message);
      else {
        setProfileName(res.user.fullName);
        setProfilePhone(res.user.phone || '');
      }
    } else {
      setAuthMsg('Demo Reset: A simulated password reset link was generated for ' + email);
      showToast('Simulated password reset sent (Demo)', 'info');
    }
  };

  if (!currentUser) {
    return (
      <div className="container-editorial py-16 pb-24 max-w-lg">
        <div className="bg-white border border-border p-8 sm:p-10 space-y-6">
          <div className="bg-amber-50 border border-amber-200 p-3.5 text-xs text-amber-900 flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              <strong>Demo Authentication:</strong> Accounts and sessions are simulated in browser
              LocalStorage (not production-secure auth). Demo credentials prefilled below.
            </span>
          </div>

          <div className="text-center">
            <p className="eyebrow mb-1">Nordhavn Client Portal</p>
            <h1 className="font-serif text-3xl text-secondary">
              {authMode === 'login'
                ? 'Welcome Back'
                : authMode === 'register'
                ? 'Create Client Account'
                : 'Reset Password (Demo)'}
            </h1>
          </div>

          <div className="grid grid-cols-2 border border-border">
            <button
              type="button"
              onClick={() => { setAuthMode('login'); setAuthMsg(''); }}
              className={`py-2.5 text-xs uppercase tracking-wider font-medium ${
                authMode === 'login' ? 'bg-secondary text-white' : 'text-muted'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => { setAuthMode('register'); setAuthMsg(''); }}
              className={`py-2.5 text-xs uppercase tracking-wider font-medium ${
                authMode === 'register' ? 'bg-secondary text-white' : 'text-muted'
              }`}
            >
              Register
            </button>
          </div>

          {authMsg && (
            <p className="text-xs bg-primary border border-border p-3 text-secondary">{authMsg}</p>
          )}

          <form onSubmit={handleAuthSubmit} className="space-y-4">
            {authMode === 'register' && (
              <>
                <div>
                  <label className="block text-xs font-medium text-secondary mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="input-editorial"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-secondary mb-1">Phone</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="input-editorial"
                    placeholder="+880 17XX-XXXXXX"
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-medium text-secondary mb-1">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-editorial"
              />
            </div>

            {authMode !== 'forgot' && (
              <div>
                <label className="block text-xs font-medium text-secondary mb-1">Password</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-editorial"
                />
              </div>
            )}

            <button type="submit" className="btn-primary w-full py-3.5 text-xs uppercase tracking-widest">
              {authMode === 'login'
                ? 'Sign In (Demo)'
                : authMode === 'register'
                ? 'Create Demo Account'
                : 'Send Reset Demo'}
            </button>
          </form>

          {authMode === 'login' && (
            <div className="text-center">
              <button
                type="button"
                onClick={() => setAuthMode('forgot')}
                className="text-xs text-accent hover:underline"
              >
                Forgot password? (Demo reset)
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  const wishlistedProducts = products.filter((p) => wishlist.includes(p.id));
  const userOrders = orders.filter(
    (o) =>
      o.customer?.email?.toLowerCase() === currentUser.email.toLowerCase() ||
      currentUser.email === 'amina.demo@nordhavn.com'
  );

  const handleAddAddress = (e) => {
    e.preventDefault();
    if (!newAddress.address || !newAddress.city) return;
    const updated = [
      ...(currentUser.addresses || []),
      { id: `addr-${Date.now()}`, ...newAddress },
    ];
    updateUserProfile({ addresses: updated });
    setNewAddress({ label: '', city: '', area: '', address: '', postcode: '', country: 'Bangladesh' });
  };

  const handleDeleteAddress = (id) => {
    updateUserProfile({
      addresses: (currentUser.addresses || []).filter((a) => a.id !== id),
    });
  };

  const handleReturnSubmit = (e) => {
    e.preventDefault();
    if (!returnForm.orderId || !returnForm.reason) return;
    submitReturnRequest({ ...returnForm, email: currentUser.email });
    setReturnForm({ orderId: '', reason: '', notes: '' });
  };

  return (
    <div className="container-editorial py-12 pb-24">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-6 border-b border-border">
        <div>
          <span className="text-[10px] uppercase tracking-widest bg-amber-100 text-amber-900 px-2.5 py-0.5 font-semibold">
            LocalStorage Demo Session
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-secondary mt-2">
            Hello, {currentUser.fullName}
          </h1>
          <p className="text-sm text-muted">{currentUser.email}</p>
        </div>
        <button
          onClick={logoutDemoUser}
          className="btn-secondary py-2.5 px-5 text-xs uppercase tracking-wider self-start sm:self-auto"
        >
          <LogOut className="w-3.5 h-3.5" /> Sign Out
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar Tabs */}
        <aside className="lg:col-span-3">
          <div className="bg-white border border-border divide-y divide-border/70">
            {[
              { id: 'orders', label: 'Order History', icon: Package },
              { id: 'profile', label: 'Profile Settings', icon: User },
              { id: 'addresses', label: 'Saved Addresses', icon: MapPin },
              { id: 'wishlist', label: `Wishlist (${wishlistedProducts.length})`, icon: Heart },
              { id: 'returns', label: 'Return Request (Demo)', icon: RotateCcw },
              { id: 'reviews', label: 'My Reviews', icon: Star },
              { id: 'referral', label: 'Referral Program', icon: Gift },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={`w-full flex items-center gap-3 px-5 py-3.5 text-sm transition-colors ${
                  tab === item.id
                    ? 'bg-secondary text-white font-medium'
                    : 'text-ink hover:bg-primary'
                }`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </button>
            ))}
          </div>
        </aside>

        {/* Tab Content */}
        <div className="lg:col-span-9">
          {tab === 'orders' && (
            <div className="space-y-4">
              <h2 className="font-serif text-2xl text-secondary">Order History</h2>
              {userOrders.length === 0 ? (
                <div className="bg-white border border-border p-10 text-center">
                  <p className="text-sm text-muted">You have not placed any orders yet.</p>
                  <Link to="/shop" className="btn-primary mt-4 text-xs uppercase tracking-widest">
                    Start Shopping
                  </Link>
                </div>
              ) : (
                userOrders.map((ord) => (
                  <div key={ord.id} className="bg-white border border-border p-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-border/70">
                      <div>
                        <p className="text-xs text-muted">Order ID</p>
                        <p className="font-semibold text-secondary">{ord.id}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted">Date</p>
                        <p className="text-sm text-secondary">{formatDate(ord.createdAt)}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted">Total</p>
                        <p className="font-semibold text-secondary">{formatPrice(ord.total)}</p>
                      </div>
                      <span className="px-3 py-1 text-xs font-medium bg-primary border border-border text-secondary">
                        {ord.status}
                      </span>
                    </div>

                    <div className="space-y-2">
                      {ord.items.map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between text-sm">
                          <span className="text-ink">
                            {item.name} × {item.quantity}
                          </span>
                          <span className="text-muted">
                            {formatPrice(item.unitPrice * item.quantity)}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-3 pt-2">
                      <Link
                        to={`/track-order?id=${ord.id}`}
                        className="text-xs uppercase tracking-wider font-semibold text-accent hover:text-secondary"
                      >
                        Track Shipment →
                      </Link>
                      <button
                        onClick={() => {
                          setReturnForm((r) => ({ ...r, orderId: ord.id }));
                          setTab('returns');
                        }}
                        className="text-xs uppercase tracking-wider text-muted hover:text-secondary"
                      >
                        Request Return
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {tab === 'profile' && (
            <div className="bg-white border border-border p-6 sm:p-8 max-w-xl space-y-5">
              <h2 className="font-serif text-2xl text-secondary">Profile Information</h2>
              <div>
                <label className="block text-xs font-medium text-secondary mb-1">Full Name</label>
                <input
                  type="text"
                  value={profileName}
                  onChange={(e) => setProfileName(e.target.value)}
                  className="input-editorial"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-secondary mb-1">Email</label>
                <input
                  type="email"
                  disabled
                  value={currentUser.email}
                  className="input-editorial bg-primary opacity-75"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-secondary mb-1">Phone</label>
                <input
                  type="tel"
                  value={profilePhone}
                  onChange={(e) => setProfilePhone(e.target.value)}
                  className="input-editorial"
                />
              </div>
              <button
                onClick={() =>
                  updateUserProfile({ fullName: profileName, phone: profilePhone })
                }
                className="btn-primary text-xs uppercase tracking-widest"
              >
                Save Changes
              </button>
            </div>
          )}

          {tab === 'addresses' && (
            <div className="space-y-6">
              <h2 className="font-serif text-2xl text-secondary">Saved Addresses</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(currentUser.addresses || []).map((addr) => (
                  <div key={addr.id} className="bg-white border border-border p-5 flex justify-between gap-4">
                    <div className="text-sm space-y-1">
                      <p className="font-semibold text-secondary">{addr.label || 'Address'}</p>
                      <p className="text-muted">{addr.address}</p>
                      <p className="text-muted">
                        {addr.area}, {addr.city} {addr.postcode}
                      </p>
                      <p className="text-muted">{addr.country}</p>
                    </div>
                    <button
                      onClick={() => handleDeleteAddress(addr.id)}
                      className="text-muted hover:text-rose-600 self-start"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              <form onSubmit={handleAddAddress} className="bg-white border border-border p-6 space-y-4">
                <h3 className="font-serif text-xl text-secondary flex items-center gap-2">
                  <Plus className="w-4 h-4 text-accent" /> Add New Address
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Label (e.g., Studio, Home)"
                    value={newAddress.label}
                    onChange={(e) => setNewAddress({ ...newAddress, label: e.target.value })}
                    className="input-editorial"
                  />
                  <input
                    type="text"
                    required
                    placeholder="City"
                    value={newAddress.city}
                    onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                    className="input-editorial"
                  />
                  <input
                    type="text"
                    placeholder="Area / Neighborhood"
                    value={newAddress.area}
                    onChange={(e) => setNewAddress({ ...newAddress, area: e.target.value })}
                    className="input-editorial"
                  />
                  <input
                    type="text"
                    placeholder="Postcode"
                    value={newAddress.postcode}
                    onChange={(e) => setNewAddress({ ...newAddress, postcode: e.target.value })}
                    className="input-editorial"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Street Address"
                    value={newAddress.address}
                    onChange={(e) => setNewAddress({ ...newAddress, address: e.target.value })}
                    className="input-editorial sm:col-span-2"
                  />
                </div>
                <button type="submit" className="btn-primary text-xs uppercase tracking-widest">
                  Save Address
                </button>
              </form>
            </div>
          )}

          {tab === 'wishlist' && (
            <div className="space-y-5">
              <h2 className="font-serif text-2xl text-secondary">Saved Wishlist</h2>
              {wishlistedProducts.length === 0 ? (
                <p className="text-sm text-muted bg-white border border-border p-8">
                  No pieces saved yet. Tap the heart icon on any product to save it here.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {wishlistedProducts.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === 'returns' && (
            <div className="space-y-6">
              <form onSubmit={handleReturnSubmit} className="bg-white border border-border p-6 sm:p-8 space-y-4">
                <h2 className="font-serif text-2xl text-secondary">Submit a Return Request (Demo)</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-secondary mb-1">Order ID</label>
                    <input
                      type="text"
                      required
                      value={returnForm.orderId}
                      onChange={(e) => setReturnForm({ ...returnForm, orderId: e.target.value })}
                      placeholder="e.g., NH-2026-8421"
                      className="input-editorial"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-secondary mb-1">Reason</label>
                    <select
                      required
                      value={returnForm.reason}
                      onChange={(e) => setReturnForm({ ...returnForm, reason: e.target.value })}
                      className="input-editorial"
                    >
                      <option value="">Select reason</option>
                      <option value="Dimensions do not fit space">Dimensions do not fit space</option>
                      <option value="Finish / color mismatch">Finish / color mismatch</option>
                      <option value="Transit damage">Transit damage</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-secondary mb-1">Additional Details</label>
                  <textarea
                    rows={3}
                    value={returnForm.notes}
                    onChange={(e) => setReturnForm({ ...returnForm, notes: e.target.value })}
                    className="input-editorial"
                    placeholder="Describe your request..."
                  />
                </div>
                <button type="submit" className="btn-primary text-xs uppercase tracking-widest">
                  Submit Return Request
                </button>
              </form>

              {returnRequests.length > 0 && (
                <div className="bg-white border border-border p-6 space-y-3">
                  <h3 className="font-serif text-xl text-secondary">Submitted Return Requests</h3>
                  {returnRequests.map((r) => (
                    <div key={r.id} className="p-4 bg-primary text-sm flex justify-between items-center">
                      <div>
                        <p className="font-semibold text-secondary">{r.id} · Order {r.orderId}</p>
                        <p className="text-xs text-muted">{r.reason}</p>
                      </div>
                      <span className="text-xs font-medium text-accent">{r.status}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === 'reviews' && (
            <div className="space-y-4">
              <h2 className="font-serif text-2xl text-secondary">Recent Community & My Reviews</h2>
              <div className="space-y-3">
                {reviews.slice(0, 6).map((r) => (
                  <div key={r.id} className="bg-white border border-border p-5">
                    <div className="flex justify-between items-center">
                      <p className="font-serif text-lg text-secondary">{r.title}</p>
                      <span className="text-xs text-muted">{formatDate(r.date)}</span>
                    </div>
                    <p className="text-sm text-muted mt-1">{r.comment}</p>
                    <p className="text-xs text-accent mt-2">By {r.author} · {r.rating}/5 Stars</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'referral' && (
            <div className="bg-white border border-border p-8 space-y-5">
              <p className="eyebrow">Atelier Referral Circle</p>
              <h2 className="font-serif text-3xl text-secondary">
                Give $150, Receive $150 Toward Your Next Piece
              </h2>
              <p className="text-sm text-muted max-w-xl">
                Share your personal referral code with friends, architects, or interior designers.
                When they place their first order over $1,000, both of you earn a $150 Nordhavn credit.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <div className="bg-primary border border-border px-5 py-3 font-mono font-semibold text-secondary tracking-wider">
                  {currentUser.referralCode || 'NORD-FRIEND150'}
                </div>
                <button
                  onClick={() => {
                    navigator.clipboard?.writeText(currentUser.referralCode || 'NORD-FRIEND150');
                    showToast('Referral code copied to clipboard!');
                  }}
                  className="btn-primary text-xs uppercase tracking-widest"
                >
                  <Copy className="w-4 h-4" /> Copy Code
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

