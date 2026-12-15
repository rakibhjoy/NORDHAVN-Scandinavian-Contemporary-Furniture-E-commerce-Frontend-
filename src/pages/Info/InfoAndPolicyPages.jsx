import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Clock, ChevronDown, CheckCircle2, Mail } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import SafeImage from '../../components/common/SafeImage';

export function AboutPage() {
  return (
    <div className="pb-24">
      <div className="bg-white border-b border-border py-16">
        <div className="container-editorial max-w-4xl text-center">
          <p className="eyebrow mb-3">Est. Copenhagen · Crafted for Generations</p>
          <h1 className="font-serif text-4xl sm:text-6xl text-secondary">
            Architecture for Quiet Living
          </h1>
          <p className="text-base text-muted mt-5 leading-relaxed">
            Nordhavn was founded on a simple conviction: furniture should age with grace, anchor daily rituals, and honor the forests and craftspeople behind every joint.
          </p>
        </div>
      </div>

      <div className="container-editorial py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="aspect-[4/3] overflow-hidden bg-white border border-border">
          <SafeImage
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80"
            alt="Nordhavn Atelier"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="space-y-5">
          <p className="eyebrow">Material Integrity</p>
          <h2 className="font-serif text-3xl sm:text-4xl text-secondary">
            100% FSC Timber, Natural Textiles & Zero Shortcuts
          </h2>
          <p className="text-sm sm:text-base text-muted leading-relaxed">
            Every oak plank, walnut rail, and honed travertine slab is selected for organic character. Our upholstery ateliers work exclusively with Belgian linen, New Zealand wool bouclé, and vegetable-tanned hides.
          </p>
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
            <div>
              <p className="font-serif text-3xl text-secondary">10 Yr</p>
              <p className="text-xs text-muted mt-1">Structural Warranty</p>
            </div>
            <div>
              <p className="font-serif text-3xl text-secondary">100%</p>
              <p className="text-xs text-muted mt-1">FSC Certified Wood</p>
            </div>
            <div>
              <p className="font-serif text-3xl text-secondary">4</p>
              <p className="text-xs text-muted mt-1">Global Showrooms</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ContactPage() {
  const { showToast } = useStore();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    showToast('Your message has been sent to Nordhavn Concierge');
  };

  return (
    <div className="container-editorial py-12 pb-24 max-w-5xl">
      <div className="mb-10">
        <p className="eyebrow mb-2">Client Concierge</p>
        <h1 className="font-serif text-3xl sm:text-5xl text-secondary">Contact Us</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 bg-secondary text-white p-8 space-y-6">
          <h2 className="font-serif text-2xl text-white">Direct Concierge</h2>
          <p className="text-sm text-white/75">
            Questions about dimensions, fabric swatches, trade accounts, or delivery scheduling? Our team responds within 4 business hours.
          </p>
          <div className="space-y-4 text-sm">
            <p className="flex items-center gap-3"><Phone className="w-4 h-4 text-accent-light" /> +45 33 14 88 20</p>
            <p className="flex items-center gap-3"><Mail className="w-4 h-4 text-accent-light" /> concierge@nordhavn-atelier.com</p>
            <p className="flex items-center gap-3"><MapPin className="w-4 h-4 text-accent-light" /> Bredgade 45, Copenhagen & Gulshan 2, Dhaka</p>
            <p className="flex items-center gap-3"><Clock className="w-4 h-4 text-accent-light" /> Mon–Sat: 10:00 AM – 8:00 PM</p>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-border p-8">
          {sent ? (
            <div className="py-10 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h3 className="font-serif text-2xl text-secondary">Message Received</h3>
              <p className="text-sm text-muted">Thank you for contacting Nordhavn. We will reply shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  placeholder="Full Name *"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="input-editorial"
                />
                <input
                  type="email"
                  required
                  placeholder="Email Address *"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="input-editorial"
                />
              </div>
              <input
                type="text"
                required
                placeholder="Subject *"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="input-editorial"
              />
              <textarea
                rows={5}
                required
                placeholder="How can we assist you?"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="input-editorial"
              />
              <button type="submit" className="btn-primary text-xs uppercase tracking-widest">
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

const STORES = [
  {
    city: 'Copenhagen',
    name: 'Nordhavn Flagship Atelier',
    address: 'Bredgade 45, 1260 København K, Denmark',
    hours: 'Mon–Sat 10:00–19:00 · Sun 11:00–16:00',
    phone: '+45 33 14 88 20',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=80',
  },
  {
    city: 'Dhaka',
    name: 'Gulshan Avenue Showroom',
    address: 'Plot 18, Gulshan Avenue, Gulshan 2, Dhaka 1212',
    hours: 'Daily 10:30–21:00',
    phone: '+880 9612-880440',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=80',
  },
  {
    city: 'Stockholm',
    name: 'Östermalm Design Gallery',
    address: 'Sibyllegatan 24, 114 42 Stockholm, Sweden',
    hours: 'Mon–Sat 10:00–18:30',
    phone: '+46 8 555 21 90',
    image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=900&q=80',
  },
  {
    city: 'London',
    name: 'Marylebone Studio',
    address: '62 Chiltern Street, Marylebone, London W1U 6JT',
    hours: 'Mon–Sat 10:00–19:00',
    phone: '+44 20 7946 0821',
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80',
  },
];

export function StoresPage() {
  const [cityFilter, setCityFilter] = useState('All');
  const cities = ['All', ...STORES.map((s) => s.city)];
  const visible = cityFilter === 'All' ? STORES : STORES.filter((s) => s.city === cityFilter);

  return (
    <div className="container-editorial py-12 pb-24">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <p className="eyebrow mb-2">Experience Materials in Person</p>
          <h1 className="font-serif text-3xl sm:text-5xl text-secondary">Our Stores & Locator</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          {cities.map((c) => (
            <button
              key={c}
              onClick={() => setCityFilter(c)}
              className={`px-4 py-2 text-xs uppercase tracking-wider border transition-colors ${
                cityFilter === c
                  ? 'bg-secondary text-white border-secondary'
                  : 'bg-white text-secondary border-border hover:border-secondary'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {visible.map((store) => (
          <div key={store.name} className="bg-white border border-border overflow-hidden">
            <div className="aspect-[16/9] overflow-hidden bg-primary">
              <SafeImage src={store.image} alt={store.name} className="w-full h-full object-cover" />
            </div>
            <div className="p-6 sm:p-8 space-y-3">
              <p className="eyebrow">{store.city}</p>
              <h2 className="font-serif text-2xl text-secondary">{store.name}</h2>
              <p className="text-sm text-muted flex items-start gap-2">
                <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" /> {store.address}
              </p>
              <p className="text-sm text-muted flex items-center gap-2">
                <Clock className="w-4 h-4 text-accent shrink-0" /> {store.hours}
              </p>
              <p className="text-sm text-muted flex items-center gap-2">
                <Phone className="w-4 h-4 text-accent shrink-0" /> {store.phone}
              </p>
              <div className="pt-3">
                <Link to="/consultation" className="btn-secondary py-2.5 text-xs uppercase tracking-wider">
                  Book Showroom Appointment
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const FAQS = [
  {
    q: 'How does dynamic product customization work?',
    a: 'On every product page, you can choose timber material, upholstery fabric, color finish, and dimensions. Pricing and measurement specifications update automatically before you add to bag.',
  },
  {
    q: 'What is included with White-Glove Assembly delivery?',
    a: 'Our trained logistics team delivers your furniture to the exact room of choice, completes full assembly, levels doors or legs, and removes all protective crating and packaging.',
  },
  {
    q: 'How long do made-to-order pieces take to manufacture?',
    a: 'Made-to-order upholstery and solid-wood dining tables are crafted in 2–4 weeks depending on material selection. Ready-to-ship in-stock items dispatch within 2–5 business days.',
  },
  {
    q: 'Are online payments real in this demo storefront?',
    a: 'No. This is a frontend-only demonstration. Cash on Delivery, bKash (Demo), Nagad (Demo), and SSLCommerz (Demo) simulate order confirmation and generate a trackable demo Order ID stored in your browser.',
  },
  {
    q: 'What warranty covers Nordhavn furniture?',
    a: 'Solid wood frames and structural joinery carry a 10-year warranty, upholstery and cushions carry a 5-year warranty, and lighting electrical components carry a 3-year warranty.',
  },
];

export function FaqPage() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div className="container-editorial py-12 pb-24 max-w-3xl">
      <p className="eyebrow mb-2">Client Support</p>
      <h1 className="font-serif text-3xl sm:text-5xl text-secondary mb-8">
        Frequently Asked Questions
      </h1>

      <div className="bg-white border border-border divide-y divide-border">
        {FAQS.map((item, idx) => (
          <div key={idx}>
            <button
              onClick={() => setOpenIdx(openIdx === idx ? -1 : idx)}
              className="w-full px-6 py-5 text-left flex items-center justify-between gap-4"
            >
              <span className="font-serif text-lg text-secondary">{item.q}</span>
              <ChevronDown
                className={`w-4 h-4 text-accent shrink-0 transition-transform ${
                  openIdx === idx ? 'rotate-180' : ''
                }`}
              />
            </button>
            {openIdx === idx && (
              <div className="px-6 pb-5 text-sm text-muted leading-relaxed">{item.a}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

const POLICY_CONTENT = {
  shipping: {
    eyebrow: 'Logistics & White-Glove Care',
    title: 'Shipping & Delivery Policy',
    sections: [
      {
        heading: 'Complimentary Delivery Threshold',
        body: 'Orders exceeding $2,000 qualify for complimentary Standard or White-Glove delivery. Express scheduled delivery is available for an additional fee.',
      },
      {
        heading: 'In-Stock vs. Made-to-Order Lead Times',
        body: 'In-stock pieces ship within 2–5 business days. Made-to-order furniture crafted in your selected timber and upholstery requires 2–4 weeks prior to dispatch.',
      },
      {
        heading: 'Home Access Preparation',
        body: 'Please verify elevator interiors, doorways, and stair turns against product dimensions before delivery day.',
      },
    ],
  },
  returns: {
    eyebrow: '30-Day Home Trial',
    title: 'Return & Refund Policy',
    sections: [
      {
        heading: 'Standard Stock Returns',
        body: 'In-stock furniture may be returned within 30 days of delivery in original condition. Submit a return request directly from your Customer Account portal.',
      },
      {
        heading: 'Bespoke & Made-to-Order Pieces',
        body: 'Custom-dimension or bespoke-upholstered pieces may be modified or cancelled within 72 hours of order confirmation before workshop cutting begins.',
      },
    ],
  },
  privacy: {
    eyebrow: 'Data Transparency',
    title: 'Privacy Policy',
    sections: [
      {
        heading: 'Frontend Demo Storage Notice',
        body: 'This Nordhavn web application operates strictly in the browser using LocalStorage for cart, wishlist, demo accounts, and demo orders. No personal data is transmitted to external servers.',
      },
    ],
  },
  terms: {
    eyebrow: 'Legal Notice',
    title: 'Terms & Conditions',
    sections: [
      {
        heading: 'Catalog & Demo Pricing',
        body: 'All product prices, dynamic variation adjustments, coupons, and checkout confirmations operate on local demonstration data.',
      },
      {
        heading: 'Natural Material Variations',
        body: 'Solid oak, American walnut, and honed travertine exhibit unique organic grain and mineral veining that distinguish authentic heirloom materials.',
      },
    ],
  },
  warranty: {
    eyebrow: 'Heirloom Guarantee',
    title: 'Warranty Policy',
    sections: [
      {
        heading: '10-Year Structural Frame Coverage',
        body: 'All solid hardwood frames, mortise-and-tenon joinery, and steel plinths are warranted against structural defects for 10 years of residential use.',
      },
      {
        heading: 'Upholstery & Mattresses',
        body: 'Natural latex mattresses carry a 15-year sleep warranty; Belgian linen, bouclé, and aniline leather upholstery carry 5-year seam and resilience coverage.',
      },
    ],
  },
  care: {
    eyebrow: 'Material Longevity',
    title: 'Furniture Care Guide',
    sections: [
      {
        heading: 'Solid Oak & Walnut Care',
        body: 'Wipe daily with a dry or barely damp microfiber cloth. Reapply plant-based matte hardwax oil once every 12 months and keep pieces away from direct radiator heat.',
      },
      {
        heading: 'Bouclé, Linen & Aniline Leather',
        body: 'Vacuum woven textiles weekly using a soft brush attachment. Blot liquid spills immediately with undyed cotton; condition full-grain leather yearly with natural balm.',
      },
      {
        heading: 'Honed Travertine & Marble',
        body: 'Clean exclusively with pH-neutral stone soap and warm water. Avoid citrus or vinegar cleaners on natural calcium-based stone.',
      },
    ],
  },
};

export function PolicyPage({ type }) {
  const data = POLICY_CONTENT[type] || POLICY_CONTENT.shipping;

  return (
    <div className="container-editorial py-12 pb-24 max-w-3xl">
      <p className="eyebrow mb-2">{data.eyebrow}</p>
      <h1 className="font-serif text-3xl sm:text-5xl text-secondary mb-8">{data.title}</h1>
      <div className="bg-white border border-border p-8 sm:p-10 space-y-7">
        {data.sections.map((sec) => (
          <div key={sec.heading}>
            <h2 className="font-serif text-2xl text-secondary mb-2">{sec.heading}</h2>
            <p className="text-sm sm:text-base text-muted leading-relaxed">{sec.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

