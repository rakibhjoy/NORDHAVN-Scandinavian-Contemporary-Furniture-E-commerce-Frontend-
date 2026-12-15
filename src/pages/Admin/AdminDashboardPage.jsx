import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Tag,
  Settings,
  Image,
  MessageSquare,
  FileText,
  Plus,
  Trash2,
  Edit3,
  Printer,
  X,
  ArrowLeft,
  ShieldCheck,
  TrendingUp,
  Users,
  DollarSign,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { useStore } from '../../context/StoreContext';
import { formatPrice, formatDate } from '../../utils/formatters';
import SafeImage from '../../components/common/SafeImage';

const MONTHLY_SALES = [
  { month: 'Jul', revenue: 42800, orders: 18 },
  { month: 'Aug', revenue: 51200, orders: 22 },
  { month: 'Sep', revenue: 48600, orders: 21 },
  { month: 'Oct', revenue: 63900, orders: 29 },
  { month: 'Nov', revenue: 78400, orders: 34 },
  { month: 'Dec', revenue: 91500, orders: 41 },
];

const ORDER_STATUSES = [
  'Order Confirmed',
  'Processing',
  'Preparing',
  'Shipped',
  'Out for Delivery',
  'Delivered',
  'Cancelled',
];

export default function AdminDashboardPage() {
  const {
    products,
    categories,
    orders,
    usersDb,
    coupons,
    reviews,
    banners,
    blogPosts,
    settings,
    saveProduct,
    deleteProduct,
    updateOrderStatus,
    addCoupon,
    toggleCoupon,
    deleteCoupon,
    updateBanner,
    deleteReview,
    addBlogPost,
    deleteBlogPost,
    updateSettings,
  } = useStore();

  const [activeTab, setActiveTab] = useState('overview');
  const [invoiceOrder, setInvoiceOrder] = useState(null);

  // Product editor modal state
  const [editingProduct, setEditingProduct] = useState(null);
  const [prodForm, setProdForm] = useState({
    name: '',
    sku: '',
    category: 'sofas-sectionals',
    room: 'Living',
    brand: 'Nordhavn Atelier',
    price: 1200,
    discountPrice: '',
    stock: 10,
    image: '',
    shortDescription: '',
    madeToOrder: false,
  });

  // Coupon form
  const [couponForm, setCouponForm] = useState({
    code: '',
    type: 'percent',
    value: 15,
    minOrder: 500,
    description: '',
  });

  // Settings form
  const [settingsForm, setSettingsForm] = useState(settings);

  // Blog form
  const [blogForm, setBlogForm] = useState({
    title: '',
    category: 'Design Philosophy',
    author: 'Nordhavn Editorial',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80',
    excerpt: '',
    content: '',
  });

  const totalSales = useMemo(
    () => orders.filter((o) => o.status !== 'Cancelled').reduce((s, o) => s + (o.total || 0), 0),
    [orders]
  );

  const openNewProduct = () => {
    setEditingProduct('new');
    setProdForm({
      name: '',
      sku: `NH-NEW-${Math.floor(100 + Math.random() * 900)}`,
      category: 'sofas-sectionals',
      room: 'Living',
      brand: 'Nordhavn Atelier',
      price: 1490,
      discountPrice: '',
      stock: 10,
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=85',
      shortDescription: 'Handcrafted Scandinavian furniture piece in solid European oak.',
      madeToOrder: false,
    });
  };

  const openEditProduct = (p) => {
    setEditingProduct(p);
    setProdForm({
      name: p.name,
      sku: p.sku,
      category: p.category,
      room: p.room,
      brand: p.brand,
      price: p.price,
      discountPrice: p.discountPrice || '',
      stock: p.stock,
      image: p.images[0] || '',
      shortDescription: p.shortDescription,
      madeToOrder: !!p.madeToOrder,
    });
  };

  const handleImageFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setProdForm((prev) => ({ ...prev, image: String(reader.result) }));
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    const numericPrice = Number(prodForm.price);
    const numericDiscount = prodForm.discountPrice ? Number(prodForm.discountPrice) : null;
    const numericStock = Number(prodForm.stock);

    if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
      return;
    }
    if (numericDiscount !== null && (numericDiscount < 0 || numericDiscount >= numericPrice)) {
      return;
    }
    if (!Number.isFinite(numericStock) || numericStock < 0) {
      return;
    }

    const isNew = editingProduct === 'new';
    const base = isNew ? {} : editingProduct;
    const slug = prodForm.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    const productObj = {
      ...base,
      id: isNew ? `prod-${Date.now()}` : base.id,
      slug: isNew ? `${slug}-${Date.now().toString().slice(-3)}` : base.slug,
      sku: prodForm.sku,
      name: prodForm.name,
      category: prodForm.category,
      room: prodForm.room,
      brand: prodForm.brand,
      price: Number(prodForm.price),
      discountPrice: prodForm.discountPrice ? Number(prodForm.discountPrice) : null,
      startingPrice: Number(prodForm.discountPrice || prodForm.price),
      rating: base.rating || 4.9,
      reviewCount: base.reviewCount || 1,
      stock: Number(prodForm.stock),
      inStock: Number(prodForm.stock) > 0 || prodForm.madeToOrder,
      madeToOrder: prodForm.madeToOrder,
      manufacturingTime: prodForm.madeToOrder ? '3 Weeks' : 'In Stock · Ships in 3–5 Days',
      isBestSeller: base.isBestSeller || false,
      isNewArrival: isNew ? true : base.isNewArrival,
      isTrending: base.isTrending || false,
      isFeatured: base.isFeatured || false,
      images: [prodForm.image, ...(base.images?.slice(1) || [])],
      shortDescription: prodForm.shortDescription,
      description: base.description || prodForm.shortDescription,
      dimensions: base.dimensions || { width: '180 cm', depth: '90 cm', height: '76 cm', weight: '45 kg' },
      specs: base.specs || {
        frame: 'FSC-Certified Solid European Oak',
        warranty: '10-Year Structural Warranty',
        origin: 'Denmark',
      },
      variations: base.variations || {
        materials: [{ name: 'Solid Oak', priceDelta: 0 }, { name: 'American Walnut', priceDelta: 180 }],
        fabrics: [{ name: 'Oatmeal Bouclé', priceDelta: 0 }, { name: 'Belgian Linen', priceDelta: 110 }],
        colors: [{ name: 'Natural Oak', hex: '#CBB191', priceDelta: 0 }, { name: 'Warm Sand', hex: '#D8CFC2', priceDelta: 0 }],
        sizes: [{ name: 'Standard', priceDelta: 0, dims: '180 × 90 × 76 cm' }],
      },
    };

    saveProduct(productObj);
    setEditingProduct(null);
  };

  const handleAddCoupon = (e) => {
    e.preventDefault();
    if (!couponForm.code.trim()) return;
    addCoupon({
      code: couponForm.code.trim().toUpperCase(),
      type: couponForm.type,
      value: Number(couponForm.value),
      minOrder: Number(couponForm.minOrder),
      description: couponForm.description || `${couponForm.value}${couponForm.type === 'percent' ? '%' : '$'} off`,
      active: true,
      expiresAt: '2026-12-31',
    });
    setCouponForm({ code: '', type: 'percent', value: 15, minOrder: 500, description: '' });
  };

  const handleAddBlog = (e) => {
    e.preventDefault();
    if (!blogForm.title.trim()) return;
    addBlogPost({
      id: `blog-${Date.now()}`,
      slug: blogForm.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      title: blogForm.title,
      category: blogForm.category,
      author: blogForm.author,
      date: new Date().toISOString().slice(0, 10),
      readTime: '4 min read',
      image: blogForm.image,
      excerpt: blogForm.excerpt,
      content: blogForm.content.split('\n').filter(Boolean),
    });
    setBlogForm({
      title: '',
      category: 'Design Philosophy',
      author: 'Nordhavn Editorial',
      image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80',
      excerpt: '',
      content: '',
    });
  };

  const navItems = [
    { id: 'overview', label: 'Analytics Overview', icon: LayoutDashboard },
    { id: 'products', label: `Products (${products.length})`, icon: Package },
    { id: 'orders', label: `Orders (${orders.length})`, icon: ShoppingCart },
    { id: 'coupons', label: `Coupons (${coupons.length})`, icon: Tag },
    { id: 'settings', label: 'Delivery & Charges', icon: Settings },
    { id: 'banners', label: 'Homepage Banners', icon: Image },
    { id: 'reviews', label: `Reviews (${reviews.length})`, icon: MessageSquare },
    { id: 'blog', label: `Blog Posts (${blogPosts.length})`, icon: FileText },
  ];

  return (
    <div className="min-h-screen bg-primary">
      {/* Top Admin Header */}
      <div className="bg-secondary text-white border-b border-white/10 no-print">
        <div className="container-editorial py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-accent-light" />
            <div>
              <span className="font-serif text-lg tracking-[0.18em] text-white">NORDHAVN ADMIN</span>
              <span className="ml-3 text-[10px] uppercase tracking-widest bg-accent/30 text-accent-light px-2 py-0.5">
                Frontend LocalStorage Demo
              </span>
            </div>
          </div>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-white/80 hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" /> Return to Storefront
          </Link>
        </div>
      </div>

      <div className="container-editorial py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar */}
        <aside className="lg:col-span-3 no-print">
          <div className="bg-white border border-border divide-y divide-border/70">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-5 py-3.5 text-sm transition-colors ${
                  activeTab === item.id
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

        {/* Main Panel */}
        <div className="lg:col-span-9 space-y-6">
          {/* OVERVIEW */}
          {activeTab === 'overview' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {[
                  { label: 'Total Sales (Demo)', value: formatPrice(totalSales + 376400), icon: DollarSign },
                  { label: 'Total Orders', value: orders.length + 165, icon: ShoppingCart },
                  { label: 'Total Customers', value: usersDb.length + 142, icon: Users },
                  { label: 'Catalog Products', value: products.length, icon: Package },
                ].map((kpi) => (
                  <div key={kpi.label} className="bg-white border border-border p-5">
                    <div className="flex items-center justify-between text-muted mb-2">
                      <span className="text-xs uppercase tracking-wider">{kpi.label}</span>
                      <kpi.icon className="w-4 h-4 text-accent" />
                    </div>
                    <p className="font-serif text-2xl sm:text-3xl text-secondary">{kpi.value}</p>
                  </div>
                ))}
              </div>

              {/* Charts */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                <div className="bg-white border border-border p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-serif text-xl text-secondary">Revenue Overview</h3>
                    <TrendingUp className="w-4 h-4 text-accent" />
                  </div>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={MONTHLY_SALES}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E6E2DA" />
                        <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                        <YAxis tick={{ fontSize: 12 }} />
                        <Tooltip formatter={(val) => formatPrice(val)} />
                        <Area
                          type="monotone"
                          dataKey="revenue"
                          stroke="#A67C52"
                          fill="#A67C52"
                          fillOpacity={0.18}
                          isAnimationActive={false}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="bg-white border border-border p-6">
                  <h3 className="font-serif text-xl text-secondary mb-4">Monthly Orders</h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={MONTHLY_SALES}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E6E2DA" />
                        <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                        <YAxis tick={{ fontSize: 12 }} />
                        <Tooltip />
                        <Bar dataKey="orders" fill="#242424" radius={[2, 2, 0, 0]} isAnimationActive={false} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              {/* Recent Orders & Best Sellers */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                <div className="bg-white border border-border p-6">
                  <h3 className="font-serif text-xl text-secondary mb-4">Recent Orders</h3>
                  <div className="divide-y divide-border/70">
                    {orders.slice(0, 5).map((o) => (
                      <div key={o.id} className="py-3 flex items-center justify-between text-sm">
                        <div>
                          <p className="font-semibold text-secondary">{o.id}</p>
                          <p className="text-xs text-muted">{o.customer?.fullName}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-secondary">{formatPrice(o.total)}</p>
                          <span className="text-[11px] text-accent">{o.status}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white border border-border p-6">
                  <h3 className="font-serif text-xl text-secondary mb-4">Best-Selling Products</h3>
                  <div className="divide-y divide-border/70">
                    {products
                      .filter((p) => p.isBestSeller)
                      .slice(0, 5)
                      .map((p) => (
                        <div key={p.id} className="py-3 flex items-center justify-between gap-3 text-sm">
                          <div className="flex items-center gap-3 min-w-0">
                            <SafeImage src={p.images[0]} alt={p.name} className="w-10 h-10 object-cover shrink-0" />
                            <div className="min-w-0">
                              <p className="font-medium text-secondary truncate">{p.name}</p>
                              <p className="text-xs text-muted">Stock: {p.stock}</p>
                            </div>
                          </div>
                          <span className="font-semibold text-secondary shrink-0">
                            {formatPrice(p.discountPrice || p.price)}
                          </span>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* PRODUCTS MANAGEMENT */}
          {activeTab === 'products' && (
            <div className="bg-white border border-border p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-serif text-2xl text-secondary">Product Catalog Management</h2>
                <button onClick={openNewProduct} className="btn-primary py-2.5 text-xs uppercase tracking-wider">
                  <Plus className="w-4 h-4" /> Add Product
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm border-collapse min-w-[680px]">
                  <thead>
                    <tr className="border-b border-border text-xs uppercase tracking-wider text-muted">
                      <th className="py-3">Product</th>
                      <th className="py-3">Category</th>
                      <th className="py-3">Price</th>
                      <th className="py-3">Stock</th>
                      <th className="py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/70">
                    {products.map((p) => (
                      <tr key={p.id}>
                        <td className="py-3 flex items-center gap-3">
                          <SafeImage src={p.images[0]} alt={p.name} className="w-11 h-11 object-cover bg-primary" />
                          <div>
                            <p className="font-medium text-secondary">{p.name}</p>
                            <p className="text-xs text-muted">{p.sku} · {p.brand}</p>
                          </div>
                        </td>
                        <td className="py-3 text-xs capitalize text-muted">{p.category.replace(/-/g, ' ')}</td>
                        <td className="py-3 font-medium">
                          {formatPrice(p.discountPrice || p.price)}
                          {p.discountPrice && (
                            <span className="block text-[11px] text-muted line-through">{formatPrice(p.price)}</span>
                          )}
                        </td>
                        <td className="py-3">{p.stock}</td>
                        <td className="py-3 text-right space-x-2">
                          <button
                            onClick={() => openEditProduct(p)}
                            className="p-1.5 border border-border hover:border-secondary text-secondary"
                            title="Edit"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => deleteProduct(p.id)}
                            className="p-1.5 border border-border hover:border-rose-500 text-rose-600"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ORDERS MANAGEMENT */}
          {activeTab === 'orders' && (
            <div className="bg-white border border-border p-6 space-y-5">
              <h2 className="font-serif text-2xl text-secondary">Order Management</h2>
              <div className="space-y-4">
                {orders.map((ord) => (
                  <div key={ord.id} className="border border-border p-5 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <p className="font-semibold text-secondary">{ord.id}</p>
                        <p className="text-xs text-muted">
                          {ord.customer?.fullName} · {ord.customer?.phone} · {ord.paymentMethod}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-3">
                        <select
                          value={ord.status}
                          onChange={(e) => updateOrderStatus(ord.id, e.target.value)}
                          className="bg-primary border border-border px-3 py-1.5 text-xs font-medium"
                        >
                          {ORDER_STATUSES.map((st) => (
                            <option key={st} value={st}>{st}</option>
                          ))}
                        </select>
                        <button
                          onClick={() => setInvoiceOrder(ord)}
                          className="btn-secondary py-1.5 px-3 text-xs"
                        >
                          <Printer className="w-3.5 h-3.5" /> Invoice
                        </button>
                      </div>
                    </div>
                    <div className="text-xs text-muted flex flex-wrap justify-between pt-2 border-t border-border/60">
                      <span>{ord.items.length} item(s) · {ord.deliveryMethod}</span>
                      <span className="font-semibold text-secondary text-sm">{formatPrice(ord.total)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* COUPONS */}
          {activeTab === 'coupons' && (
            <div className="space-y-6">
              <form onSubmit={handleAddCoupon} className="bg-white border border-border p-6 space-y-4">
                <h2 className="font-serif text-2xl text-secondary">Create Coupon Code</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Code (e.g. WINTER15)"
                    value={couponForm.code}
                    onChange={(e) => setCouponForm({ ...couponForm, code: e.target.value })}
                    className="input-editorial uppercase"
                  />
                  <select
                    value={couponForm.type}
                    onChange={(e) => setCouponForm({ ...couponForm, type: e.target.value })}
                    className="input-editorial"
                  >
                    <option value="percent">Percentage (%)</option>
                    <option value="fixed">Fixed Amount ($)</option>
                  </select>
                  <input
                    type="number"
                    required
                    placeholder="Value"
                    value={couponForm.value}
                    onChange={(e) => setCouponForm({ ...couponForm, value: e.target.value })}
                    className="input-editorial"
                  />
                  <input
                    type="number"
                    required
                    placeholder="Min Order ($)"
                    value={couponForm.minOrder}
                    onChange={(e) => setCouponForm({ ...couponForm, minOrder: e.target.value })}
                    className="input-editorial"
                  />
                </div>
                <button type="submit" className="btn-primary text-xs uppercase tracking-widest">
                  Save Coupon
                </button>
              </form>

              <div className="bg-white border border-border p-6 divide-y divide-border/70">
                {coupons.map((c) => (
                  <div key={c.code} className="py-3.5 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-mono font-semibold text-secondary">{c.code}</p>
                      <p className="text-xs text-muted">
                        {c.description} · Min order {formatPrice(c.minOrder)}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => toggleCoupon(c.code)}
                        className={`px-3 py-1 text-xs font-medium ${
                          c.active ? 'bg-emerald-50 text-emerald-700' : 'bg-primary text-muted'
                        }`}
                      >
                        {c.active ? 'Active' : 'Disabled'}
                      </button>
                      <button onClick={() => deleteCoupon(c.code)} className="text-rose-600">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* DELIVERY & SERVICE CHARGES SETTINGS */}
          {activeTab === 'settings' && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                updateSettings({
                  ...settingsForm,
                  standardDeliveryFee: Number(settingsForm.standardDeliveryFee),
                  expressDeliveryFee: Number(settingsForm.expressDeliveryFee),
                  whiteGloveDeliveryFee: Number(settingsForm.whiteGloveDeliveryFee),
                  freeDeliveryThreshold: Number(settingsForm.freeDeliveryThreshold),
                  serviceChargeRate: Number(settingsForm.serviceChargeRate),
                  taxRate: Number(settingsForm.taxRate),
                });
              }}
              className="bg-white border border-border p-6 sm:p-8 space-y-5"
            >
              <h2 className="font-serif text-2xl text-secondary">
                Delivery, Service Charge & Tax Settings
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-medium text-secondary mb-1">Standard Delivery Fee ($)</label>
                  <input
                    type="number"
                    value={settingsForm.standardDeliveryFee}
                    onChange={(e) => setSettingsForm({ ...settingsForm, standardDeliveryFee: e.target.value })}
                    className="input-editorial"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-secondary mb-1">Express Delivery Fee ($)</label>
                  <input
                    type="number"
                    value={settingsForm.expressDeliveryFee}
                    onChange={(e) => setSettingsForm({ ...settingsForm, expressDeliveryFee: e.target.value })}
                    className="input-editorial"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-secondary mb-1">White-Glove Assembly Fee ($)</label>
                  <input
                    type="number"
                    value={settingsForm.whiteGloveDeliveryFee}
                    onChange={(e) => setSettingsForm({ ...settingsForm, whiteGloveDeliveryFee: e.target.value })}
                    className="input-editorial"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-secondary mb-1">Free Delivery Threshold ($)</label>
                  <input
                    type="number"
                    value={settingsForm.freeDeliveryThreshold}
                    onChange={(e) => setSettingsForm({ ...settingsForm, freeDeliveryThreshold: e.target.value })}
                    className="input-editorial"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-secondary mb-1">Service Charge Rate (e.g., 0.02 = 2%)</label>
                  <input
                    type="number"
                    step="0.005"
                    value={settingsForm.serviceChargeRate}
                    onChange={(e) => setSettingsForm({ ...settingsForm, serviceChargeRate: e.target.value })}
                    className="input-editorial"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-secondary mb-1">Tax Rate (e.g., 0.075 = 7.5%)</label>
                  <input
                    type="number"
                    step="0.005"
                    value={settingsForm.taxRate}
                    onChange={(e) => setSettingsForm({ ...settingsForm, taxRate: e.target.value })}
                    className="input-editorial"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-secondary mb-1">Top Announcement Bar Text</label>
                  <input
                    type="text"
                    value={settingsForm.announcementText}
                    onChange={(e) => setSettingsForm({ ...settingsForm, announcementText: e.target.value })}
                    className="input-editorial"
                  />
                </div>
              </div>
              <button type="submit" className="btn-primary text-xs uppercase tracking-widest">
                Save Store Settings
              </button>
            </form>
          )}

          {/* HOMEPAGE BANNERS */}
          {activeTab === 'banners' && (
            <div className="space-y-5">
              <h2 className="font-serif text-2xl text-secondary">Homepage Editorial Banners</h2>
              {banners.map((b) => (
                <div key={b.id} className="bg-white border border-border p-6 space-y-4">
                  <p className="eyebrow">Slot: {b.slot}</p>
                  <input
                    type="text"
                    value={b.title}
                    onChange={(e) => updateBanner(b.id, { title: e.target.value })}
                    className="input-editorial font-serif text-lg"
                  />
                  <input
                    type="text"
                    value={b.subtitle}
                    onChange={(e) => updateBanner(b.id, { subtitle: e.target.value })}
                    className="input-editorial text-xs"
                  />
                </div>
              ))}
            </div>
          )}

          {/* REVIEWS MODERATION */}
          {activeTab === 'reviews' && (
            <div className="bg-white border border-border p-6 space-y-4">
              <h2 className="font-serif text-2xl text-secondary">Customer Reviews Moderation</h2>
              <div className="divide-y divide-border/70">
                {reviews.map((r) => (
                  <div key={r.id} className="py-4 flex items-start justify-between gap-4">
                    <div>
                      <p className="font-semibold text-secondary text-sm">
                        {r.title} ({r.rating}/5)
                      </p>
                      <p className="text-xs text-muted mt-1">{r.comment}</p>
                      <p className="text-[11px] text-accent mt-1">
                        {r.author} · {formatDate(r.date)}
                      </p>
                    </div>
                    <button onClick={() => deleteReview(r.id)} className="text-rose-600 p-1">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* BLOG MANAGEMENT */}
          {activeTab === 'blog' && (
            <div className="space-y-6">
              <form onSubmit={handleAddBlog} className="bg-white border border-border p-6 space-y-4">
                <h2 className="font-serif text-2xl text-secondary">Publish Design Article</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="Article Title"
                    value={blogForm.title}
                    onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
                    className="input-editorial sm:col-span-2"
                  />
                  <input
                    type="text"
                    placeholder="Category"
                    value={blogForm.category}
                    onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value })}
                    className="input-editorial"
                  />
                  <input
                    type="text"
                    placeholder="Author"
                    value={blogForm.author}
                    onChange={(e) => setBlogForm({ ...blogForm, author: e.target.value })}
                    className="input-editorial"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Short Excerpt"
                    value={blogForm.excerpt}
                    onChange={(e) => setBlogForm({ ...blogForm, excerpt: e.target.value })}
                    className="input-editorial sm:col-span-2"
                  />
                  <textarea
                    rows={4}
                    required
                    placeholder="Article paragraphs (separate with new lines)"
                    value={blogForm.content}
                    onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })}
                    className="input-editorial sm:col-span-2"
                  />
                </div>
                <button type="submit" className="btn-primary text-xs uppercase tracking-widest">
                  Publish Article
                </button>
              </form>

              <div className="bg-white border border-border p-6 divide-y divide-border/70">
                {blogPosts.map((post) => (
                  <div key={post.id} className="py-3.5 flex items-center justify-between gap-4">
                    <div>
                      <p className="font-serif text-lg text-secondary">{post.title}</p>
                      <p className="text-xs text-muted">{post.category} · {post.author}</p>
                    </div>
                    <button onClick={() => deleteBlogPost(post.id)} className="text-rose-600">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Product Add/Edit Modal */}
      {editingProduct && (
        <div className="fixed inset-0 z-[95] bg-black/60 flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveProduct}
            className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-4 shadow-elevated"
          >
            <div className="flex items-center justify-between pb-3 border-b border-border">
              <h3 className="font-serif text-2xl text-secondary">
                {editingProduct === 'new' ? 'Add New Furniture Piece' : 'Edit Product'}
              </h3>
              <button type="button" onClick={() => setEditingProduct(null)}>
                <X className="w-5 h-5 text-muted" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium mb-1">Product Name *</label>
                <input
                  type="text"
                  required
                  value={prodForm.name}
                  onChange={(e) => setProdForm({ ...prodForm, name: e.target.value })}
                  className="input-editorial"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">SKU</label>
                <input
                  type="text"
                  required
                  value={prodForm.sku}
                  onChange={(e) => setProdForm({ ...prodForm, sku: e.target.value })}
                  className="input-editorial"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Category</label>
                <select
                  value={prodForm.category}
                  onChange={(e) => setProdForm({ ...prodForm, category: e.target.value })}
                  className="input-editorial"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.slug}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Regular Price ($)</label>
                <input
                  type="number"
                  min={1}
                  required
                  value={prodForm.price}
                  onChange={(e) => setProdForm({ ...prodForm, price: e.target.value })}
                  className="input-editorial"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Discounted Price ($) (Optional)</label>
                <input
                  type="number"
                  min={0}
                  value={prodForm.discountPrice}
                  onChange={(e) => setProdForm({ ...prodForm, discountPrice: e.target.value })}
                  className="input-editorial"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Inventory Stock</label>
                <input
                  type="number"
                  min={0}
                  required
                  value={prodForm.stock}
                  onChange={(e) => setProdForm({ ...prodForm, stock: e.target.value })}
                  className="input-editorial"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Design House / Brand</label>
                <input
                  type="text"
                  value={prodForm.brand}
                  onChange={(e) => setProdForm({ ...prodForm, brand: e.target.value })}
                  className="input-editorial"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium mb-1">Image URL or Local Upload Preview</label>
                <input
                  type="text"
                  value={prodForm.image}
                  onChange={(e) => setProdForm({ ...prodForm, image: e.target.value })}
                  className="input-editorial mb-2"
                />
                <input type="file" accept="image/*" onChange={handleImageFileUpload} className="text-xs" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium mb-1">Short Description</label>
                <textarea
                  rows={2}
                  value={prodForm.shortDescription}
                  onChange={(e) => setProdForm({ ...prodForm, shortDescription: e.target.value })}
                  className="input-editorial"
                />
              </div>
              <label className="flex items-center gap-2 text-xs sm:col-span-2">
                <input
                  type="checkbox"
                  checked={prodForm.madeToOrder}
                  onChange={(e) => setProdForm({ ...prodForm, madeToOrder: e.target.checked })}
                />
                Made-to-Order Piece
              </label>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-border">
              <button type="button" onClick={() => setEditingProduct(null)} className="btn-secondary py-2.5 text-xs">
                Cancel
              </button>
              <button type="submit" className="btn-primary py-2.5 text-xs uppercase tracking-widest">
                Save Product
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Printable Demo Invoice Modal */}
      {invoiceOrder && (
        <div className="fixed inset-0 z-[95] bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl p-8 space-y-6 shadow-elevated">
            <div className="flex items-start justify-between border-b border-border pb-4">
              <div>
                <h3 className="font-serif text-2xl tracking-[0.18em] text-secondary">NORDHAVN</h3>
                <p className="text-xs text-muted">Demo Tax Invoice · {invoiceOrder.id}</p>
              </div>
              <button onClick={() => setInvoiceOrder(null)} className="no-print text-muted">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 text-xs gap-4">
              <div>
                <p className="font-semibold text-secondary mb-1">Billed To</p>
                <p>{invoiceOrder.customer?.fullName}</p>
                <p>{invoiceOrder.customer?.email}</p>
                <p>{invoiceOrder.customer?.phone}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-secondary mb-1">Order Info</p>
                <p>Date: {formatDate(invoiceOrder.createdAt)}</p>
                <p>Status: {invoiceOrder.status}</p>
                <p>Payment: {invoiceOrder.paymentMethod}</p>
              </div>
            </div>

            <table className="w-full text-xs border-t border-b border-border">
              <thead>
                <tr className="text-left text-muted border-b border-border">
                  <th className="py-2">Item</th>
                  <th className="py-2 text-center">Qty</th>
                  <th className="py-2 text-right">Amount</th>
                </tr>
              </thead>
              <tbody>
                {invoiceOrder.items.map((item, i) => (
                  <tr key={i} className="border-b border-border/50 last:border-0">
                    <td className="py-2.5">{item.name}</td>
                    <td className="py-2.5 text-center">{item.quantity}</td>
                    <td className="py-2.5 text-right">{formatPrice(item.unitPrice * item.quantity)}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="text-sm space-y-1 text-right">
              <p className="text-muted">Subtotal: {formatPrice(invoiceOrder.subtotal)}</p>
              {invoiceOrder.discount > 0 && (
                <p className="text-emerald-700">Discount: −{formatPrice(invoiceOrder.discount)}</p>
              )}
              <p className="text-muted">Delivery: {formatPrice(invoiceOrder.deliveryFee)}</p>
              <p className="text-muted">Service & Tax: {formatPrice(invoiceOrder.serviceCharge + invoiceOrder.tax)}</p>
              <p className="font-semibold text-lg text-secondary pt-2">
                Grand Total: {formatPrice(invoiceOrder.total)}
              </p>
            </div>

            <div className="flex justify-end gap-3 no-print">
              <button onClick={() => window.print()} className="btn-primary py-2.5 text-xs uppercase tracking-wider">
                <Printer className="w-4 h-4" /> Print Invoice
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

