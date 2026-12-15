import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Instagram, Facebook, Globe, Mail, MapPin, Phone } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export default function Footer() {
  const { subscribeNewsletter } = useStore();
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (subscribeNewsletter(email)) {
      setEmail('');
    }
  };

  return (
    <footer className="bg-secondary text-white/80 no-print">
      {/* Newsletter Strip */}
      <div className="border-b border-white/10">
        <div className="container-editorial py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <p className="text-[11px] uppercase tracking-[0.22em] text-accent-light font-semibold mb-2">
              The Nordhavn Journal
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl text-white">
              Receive private archive invitations & 10% off your first order.
            </h3>
          </div>
          <form onSubmit={handleSubmit} className="lg:col-span-6 flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              className="flex-1 bg-white/10 border border-white/20 px-4 py-3.5 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-accent-light"
            />
            <button
              type="submit"
              className="bg-accent text-white px-7 py-3.5 text-xs uppercase tracking-[0.18em] font-medium hover:bg-accent-dark transition-colors inline-flex items-center justify-center gap-2"
            >
              Subscribe <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      {/* Links Grid */}
      <div className="container-editorial py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4 space-y-4">
          <Link to="/" className="inline-block">
            <span className="font-serif text-2xl tracking-[0.22em] text-white font-semibold">
              NORDHAVN
            </span>
          </Link>
          <p className="text-sm text-white/65 leading-relaxed max-w-sm">
            Scandinavian contemporary furniture crafted in small batches from FSC-certified European
            oak, American walnut, honed travertine, and Belgian textiles.
          </p>
          <div className="space-y-2 text-xs text-white/65 pt-2">
            <p className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-accent-light" />
              Bredgade 45, 1260 Copenhagen · Gulshan Avenue, Dhaka
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-accent-light" />
              +45 33 14 88 20 · +880 9612-880440
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-accent-light" />
              concierge@nordhavn-atelier.com
            </p>
          </div>
          <div className="flex items-center gap-3 pt-2">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="w-9 h-9 border border-white/20 flex items-center justify-center hover:border-accent-light hover:text-accent-light transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="w-9 h-9 border border-white/20 flex items-center justify-center hover:border-accent-light hover:text-accent-light transition-colors"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a
              href="https://pinterest.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Design Portfolio"
              className="w-9 h-9 border border-white/20 flex items-center justify-center hover:border-accent-light hover:text-accent-light transition-colors"
            >
              <Globe className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-3">
          <h4 className="font-sans text-xs uppercase tracking-[0.2em] text-white font-semibold">
            Shop Furniture
          </h4>
          <ul className="space-y-2 text-sm text-white/65">
            <li><Link to="/category/sofas-sectionals" className="hover:text-white">Sofas & Sectionals</Link></li>
            <li><Link to="/category/beds-bedroom" className="hover:text-white">Beds & Bedroom</Link></li>
            <li><Link to="/category/dining-tables" className="hover:text-white">Dining Tables</Link></li>
            <li><Link to="/category/coffee-tables" className="hover:text-white">Coffee Tables</Link></li>
            <li><Link to="/category/office-furniture" className="hover:text-white">Office Furniture</Link></li>
            <li><Link to="/category/lighting" className="hover:text-white">Lighting</Link></li>
            <li><Link to="/bundles" className="hover:text-white">Room Bundles</Link></li>
          </ul>
        </div>

        <div className="lg:col-span-3 space-y-3">
          <h4 className="font-sans text-xs uppercase tracking-[0.2em] text-white font-semibold">
            Atelier & Services
          </h4>
          <ul className="space-y-2 text-sm text-white/65">
            <li><Link to="/custom-furniture" className="hover:text-white">Custom Furniture Request</Link></li>
            <li><Link to="/consultation" className="hover:text-white">Book Interior Consultation</Link></li>
            <li><Link to="/compare" className="hover:text-white">Compare Furniture</Link></li>
            <li><Link to="/stores" className="hover:text-white">Our Stores & Locator</Link></li>
            <li><Link to="/blog" className="hover:text-white">Interior Design Blog</Link></li>
            <li><Link to="/care-guide" className="hover:text-white">Furniture Care Guide</Link></li>
            <li><Link to="/about" className="hover:text-white">About Nordhavn</Link></li>
          </ul>
        </div>

        <div className="lg:col-span-3 space-y-3">
          <h4 className="font-sans text-xs uppercase tracking-[0.2em] text-white font-semibold">
            Client Care & Policies
          </h4>
          <ul className="space-y-2 text-sm text-white/65">
            <li><Link to="/track-order" className="hover:text-white">Track Your Order</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact Concierge</Link></li>
            <li><Link to="/faq" className="hover:text-white">FAQ</Link></li>
            <li><Link to="/shipping-policy" className="hover:text-white">Shipping & Delivery Policy</Link></li>
            <li><Link to="/return-policy" className="hover:text-white">Return & Refund Policy</Link></li>
            <li><Link to="/warranty-policy" className="hover:text-white">Warranty Policy</Link></li>
            <li><Link to="/privacy-policy" className="hover:text-white">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-white">Terms & Conditions</Link></li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10">
        <div className="container-editorial py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>© {new Date().getFullYear()} NORDHAVN Atelier. Frontend E-commerce Demo Experience.</p>
          <div className="flex items-center gap-4">
            <span>Demo Payments: COD · bKash · Nagad · SSLCommerz</span>
            <Link to="/admin" className="text-accent-light hover:text-white underline">
              Admin Demo
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

