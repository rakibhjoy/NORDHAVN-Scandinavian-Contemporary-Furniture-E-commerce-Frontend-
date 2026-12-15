import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { GitCompare, X, ShoppingBag, CheckCircle2, Sparkles, Compass, ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { bundlesData } from '../../data/banners';
import { formatPrice } from '../../utils/formatters';
import SafeImage from '../../components/common/SafeImage';

export function ComparePage() {
  const { products, compareIds, toggleCompare, addToCart } = useStore();
  const items = compareIds.map((id) => products.find((p) => p.id === id)).filter(Boolean);

  return (
    <div className="container-editorial py-12 pb-24">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow mb-1">Side-by-Side Specification</p>
          <h1 className="font-serif text-3xl sm:text-5xl text-secondary">Compare Furniture</h1>
        </div>
        <Link to="/shop" className="btn-secondary text-xs uppercase tracking-widest">
          Add More Pieces
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="bg-white border border-border p-14 text-center max-w-xl mx-auto">
          <GitCompare className="w-12 h-12 text-border mx-auto mb-4" />
          <h2 className="font-serif text-2xl text-secondary">No pieces selected for comparison</h2>
          <p className="text-sm text-muted mt-2">
            Click the compare icon on up to 4 furniture pieces to evaluate dimensions, materials, and pricing side by side.
          </p>
          <Link to="/shop" className="btn-primary mt-6 text-xs uppercase tracking-widest">
            Browse Catalog
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto bg-white border border-border">
          <table className="w-full min-w-[700px] text-left border-collapse">
            <thead>
              <tr className="border-b border-border">
                <th className="p-5 w-48 text-xs uppercase tracking-wider text-muted font-semibold">
                  Specification
                </th>
                {items.map((p) => (
                  <th key={p.id} className="p-5 align-top border-l border-border/70">
                    <div className="relative">
                      <button
                        onClick={() => toggleCompare(p.id)}
                        className="absolute top-2 right-2 w-7 h-7 bg-white/90 flex items-center justify-center text-secondary hover:bg-secondary hover:text-white"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                      <SafeImage
                        src={p.images[0]}
                        alt={p.name}
                        className="w-full h-44 object-cover bg-primary mb-3"
                      />
                      <Link
                        to={`/product/${p.slug}`}
                        className="font-serif text-lg text-secondary hover:text-accent block"
                      >
                        {p.name}
                      </Link>
                      <p className="text-base font-semibold text-accent mt-1">
                        {formatPrice(p.discountPrice || p.price)}
                      </p>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70 text-sm">
              {[
                { label: 'Design House', fn: (p) => p.brand },
                { label: 'SKU', fn: (p) => p.sku },
                { label: 'Dimensions (W × D × H)', fn: (p) => `${p.dimensions?.width} × ${p.dimensions?.depth} × ${p.dimensions?.height}` },
                { label: 'Weight', fn: (p) => p.dimensions?.weight },
                { label: 'Lead Time', fn: (p) => p.manufacturingTime },
                { label: 'Frame & Material', fn: (p) => p.specs?.frame },
                { label: 'Warranty', fn: (p) => p.specs?.warranty },
                { label: 'Origin', fn: (p) => p.specs?.origin },
              ].map((row) => (
                <tr key={row.label}>
                  <td className="p-4 text-xs uppercase tracking-wider text-muted font-medium bg-primary/50">
                    {row.label}
                  </td>
                  {items.map((p) => (
                    <td key={p.id} className="p-4 border-l border-border/70 text-ink">
                      {row.fn(p)}
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <td className="p-4 bg-primary/50" />
                {items.map((p) => (
                  <td key={p.id} className="p-4 border-l border-border/70">
                    <button
                      onClick={() => addToCart(p, 1)}
                      className="btn-primary w-full py-2.5 text-xs uppercase tracking-wider"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" /> Add to Bag
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export function BundlesPage() {
  const { products, addToCart, showToast } = useStore();

  const handleAddBundle = (bundle) => {
    const bundleProducts = bundle.productIds
      .map((id) => products.find((p) => p.id === id))
      .filter(Boolean);
    bundleProducts.forEach((p, idx) => {
      addToCart(p, 1, null, idx === bundleProducts.length - 1);
    });
    showToast(`Added "${bundle.name}" pieces to your bag!`);
  };

  return (
    <div className="container-editorial py-12 pb-24">
      <div className="max-w-2xl mb-12">
        <p className="eyebrow mb-2">Curated Room Ensembles</p>
        <h1 className="font-serif text-3xl sm:text-5xl text-secondary">
          Signature Furniture Bundles
        </h1>
        <p className="text-sm sm:text-base text-muted mt-3">
          Harmonized room sets designed by our Copenhagen stylists—paired for proportion, timber tone, and effortless savings.
        </p>
      </div>

      <div className="space-y-10">
        {bundlesData.map((bundle) => {
          const items = bundle.productIds
            .map((id) => products.find((p) => p.id === id))
            .filter(Boolean);
          const originalTotal = items.reduce((s, p) => s + (p.discountPrice || p.price), 0);
          const bundlePrice = Math.round(originalTotal * (1 - bundle.discountPercent / 100));

          return (
            <div
              key={bundle.id}
              className="bg-white border border-border grid grid-cols-1 lg:grid-cols-12 overflow-hidden"
            >
              <div className="lg:col-span-5 relative min-h-[280px] bg-primary">
                <SafeImage
                  src={bundle.image}
                  alt={bundle.name}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-4 left-4 bg-accent text-white text-xs uppercase tracking-widest px-3 py-1.5 font-semibold">
                  Save {bundle.discountPercent}%
                </span>
              </div>

              <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between space-y-6">
                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl text-secondary">{bundle.name}</h2>
                  <p className="text-sm text-muted mt-1">{bundle.subtitle}</p>

                  <div className="mt-6 space-y-3">
                    <p className="text-xs uppercase tracking-wider font-semibold text-secondary">
                      Included Pieces ({items.length})
                    </p>
                    {items.map((p) => (
                      <Link
                        key={p.id}
                        to={`/product/${p.slug}`}
                        className="flex items-center justify-between p-3 bg-primary hover:bg-border/40 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <SafeImage src={p.images[0]} alt={p.name} className="w-12 h-12 object-cover" />
                          <span className="text-sm font-medium text-secondary">{p.name}</span>
                        </div>
                        <span className="text-xs text-muted">
                          {formatPrice(p.discountPrice || p.price)}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-border">
                  <div>
                    <p className="text-xs text-muted line-through">{formatPrice(originalTotal)}</p>
                    <p className="text-2xl font-semibold text-secondary">
                      {formatPrice(bundlePrice)}{' '}
                      <span className="text-xs font-normal text-emerald-700">
                        (Bundle Estimate · Use code NORD10 at checkout)
                      </span>
                    </p>
                  </div>
                  <button
                    onClick={() => handleAddBundle(bundle)}
                    className="btn-primary text-xs uppercase tracking-widest"
                  >
                    <ShoppingBag className="w-4 h-4" /> Add Complete Set
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function CustomFurniturePage() {
  const { submitCustomRequest } = useStore();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    furnitureType: 'Dining Table',
    material: 'FSC Solid White Oak',
    fabric: 'Oatmeal Bouclé',
    dimensions: '',
    budget: '$2,000 – $4,000',
    notes: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    submitCustomRequest(form);
    setSubmitted(true);
  };

  return (
    <div className="container-editorial py-12 pb-24 max-w-4xl">
      <div className="mb-10">
        <p className="eyebrow mb-2 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" /> Nordhavn Bespoke Atelier
        </p>
        <h1 className="font-serif text-3xl sm:text-5xl text-secondary">
          Custom Furniture Request
        </h1>
        <p className="text-sm sm:text-base text-muted mt-3 max-w-2xl">
          Tailor exact dimensions, solid wood stains, stone slabs, or architectural upholstery to fit your residence or hospitality project.
        </p>
      </div>

      {submitted ? (
        <div className="bg-white border border-border p-10 text-center space-y-4">
          <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
          <h2 className="font-serif text-3xl text-secondary">Atelier Brief Received</h2>
          <p className="text-sm text-muted max-w-md mx-auto">
            Our master furniture makers will prepare a bespoke CAD drawing, swatch kit, and quote within 48 hours.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="btn-primary text-xs uppercase tracking-widest"
          >
            Submit Another Brief
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-white border border-border p-7 sm:p-10 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-medium text-secondary mb-1.5">Full Name *</label>
              <input
                type="text"
                required
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                className="input-editorial"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-secondary mb-1.5">Email *</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="input-editorial"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-secondary mb-1.5">Phone *</label>
              <input
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="input-editorial"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-secondary mb-1.5">Furniture Type</label>
              <select
                value={form.furnitureType}
                onChange={(e) => setForm({ ...form, furnitureType: e.target.value })}
                className="input-editorial"
              >
                <option>Modular Sectional Sofa</option>
                <option>Dining Table</option>
                <option>Platform Bed</option>
                <option>Wardrobe / Cabinetry</option>
                <option>Executive Study Desk</option>
                <option>Coffee / Side Table</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-secondary mb-1.5">Preferred Timber / Stone</label>
              <select
                value={form.material}
                onChange={(e) => setForm({ ...form, material: e.target.value })}
                className="input-editorial"
              >
                <option>FSC Solid White Oak</option>
                <option>American Walnut</option>
                <option>Smoked European Ash</option>
                <option>Honed Italian Travertine</option>
                <option>Grade-A Teak (Outdoor)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-secondary mb-1.5">Preferred Upholstery</label>
              <select
                value={form.fabric}
                onChange={(e) => setForm({ ...form, fabric: e.target.value })}
                className="input-editorial"
              >
                <option>Oatmeal Bouclé</option>
                <option>Belgian Linen</option>
                <option>Kvadrat Wool Weave</option>
                <option>Full-Grain Aniline Leather</option>
                <option>Timber / Stone Only</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-secondary mb-1.5">Desired Dimensions (L × W × H cm)</label>
              <input
                type="text"
                required
                placeholder="e.g., 280 × 105 × 75 cm"
                value={form.dimensions}
                onChange={(e) => setForm({ ...form, dimensions: e.target.value })}
                className="input-editorial"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-secondary mb-1.5">Target Budget</label>
              <select
                value={form.budget}
                onChange={(e) => setForm({ ...form, budget: e.target.value })}
                className="input-editorial"
              >
                <option>$1,000 – $2,000</option>
                <option>$2,000 – $4,000</option>
                <option>$4,000 – $8,000</option>
                <option>$8,000+</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-secondary mb-1.5">
                Architectural Notes & Inspiration
              </label>
              <textarea
                rows={4}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                className="input-editorial"
                placeholder="Tell us about your room lighting, doorway constraints, or edge profile preferences..."
              />
            </div>
          </div>

          <button type="submit" className="btn-primary py-4 px-8 text-xs uppercase tracking-widest">
            Request Bespoke Proposal <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      )}
    </div>
  );
}

export function ConsultationPage() {
  const { submitConsultation } = useStore();
  const [booked, setBooked] = useState(false);
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    sessionType: 'Virtual Video Consultation',
    roomFocus: 'Full Residence Styling',
    preferredDate: '',
    notes: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    submitConsultation(form);
    setBooked(true);
  };

  return (
    <div className="container-editorial py-12 pb-24 max-w-4xl">
      <div className="mb-10">
        <p className="eyebrow mb-2 flex items-center gap-1.5">
          <Compass className="w-3.5 h-3.5" /> Complimentary Design Studio
        </p>
        <h1 className="font-serif text-3xl sm:text-5xl text-secondary">
          Book an Interior Design Consultation
        </h1>
        <p className="text-sm sm:text-base text-muted mt-3 max-w-2xl">
          Meet one-on-one with a Nordhavn interior architect for floor-plan layouts, material palettes, and curated lighting schemes.
        </p>
      </div>

      {booked ? (
        <div className="bg-white border border-border p-10 text-center space-y-4">
          <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
          <h2 className="font-serif text-3xl text-secondary">Consultation Reserved</h2>
          <p className="text-sm text-muted max-w-md mx-auto">
            Your {form.sessionType} has been scheduled. A Nordhavn senior stylist will email your calendar invitation shortly.
          </p>
          <Link to="/shop" className="btn-primary text-xs uppercase tracking-widest">
            Explore Collection
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-white border border-border p-7 sm:p-10 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-medium text-secondary mb-1.5">Full Name *</label>
              <input
                type="text"
                required
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                className="input-editorial"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-secondary mb-1.5">Email *</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="input-editorial"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-secondary mb-1.5">Phone *</label>
              <input
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="input-editorial"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-secondary mb-1.5">Preferred Date *</label>
              <input
                type="date"
                required
                value={form.preferredDate}
                onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                className="input-editorial"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-secondary mb-1.5">Session Format</label>
              <select
                value={form.sessionType}
                onChange={(e) => setForm({ ...form, sessionType: e.target.value })}
                className="input-editorial"
              >
                <option>Virtual Video Consultation</option>
                <option>In-Showroom Appointment (Copenhagen)</option>
                <option>In-Showroom Appointment (Dhaka Gulshan)</option>
                <option>On-Site Home Visit</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-secondary mb-1.5">Project Scope</label>
              <select
                value={form.roomFocus}
                onChange={(e) => setForm({ ...form, roomFocus: e.target.value })}
                className="input-editorial"
              >
                <option>Full Residence Styling</option>
                <option>Living & Dining Room</option>
                <option>Master Bedroom Sanctuary</option>
                <option>Executive Home Office</option>
                <option>Commercial / Hospitality</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-secondary mb-1.5">Project Notes</label>
              <textarea
                rows={4}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                className="input-editorial"
                placeholder="Share your aesthetic goals, timeline, or floor-plan dimensions..."
              />
            </div>
          </div>

          <button type="submit" className="btn-primary py-4 px-8 text-xs uppercase tracking-widest">
            Confirm Consultation
          </button>
        </form>
      )}
    </div>
  );
}

