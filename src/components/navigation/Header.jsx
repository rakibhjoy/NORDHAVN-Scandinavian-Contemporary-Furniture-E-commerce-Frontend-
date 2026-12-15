import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  User,
  Heart,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
  GitCompare,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../../context/StoreContext';
import { formatPrice } from '../../utils/formatters';
import SafeImage from '../common/SafeImage';

const MEGA_MENUS = {
  Living: {
    title: 'Living Room',
    subtitle: 'Architectural seating & sculptural timber surfaces',
    categories: [
      { label: 'Sofas & Sectionals', to: '/category/sofas-sectionals' },
      { label: 'Coffee Tables', to: '/category/coffee-tables' },
      { label: 'Side Tables', to: '/category/side-tables' },
      { label: 'Cabinets & Storage', to: '/category/cabinets-storage' },
      { label: 'TV Units', to: '/category/tv-units' },
      { label: 'Lighting', to: '/category/lighting' },
      { label: 'Home Decor', to: '/category/home-decor' },
    ],
    featured: {
      eyebrow: 'NEW SEASON',
      title: 'Aarhus Modular Bouclé',
      cta: 'Shop Living Suite',
      to: '/shop?room=Living',
      image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=700&q=80',
    },
  },
  Bedroom: {
    title: 'Bedroom Sanctuary',
    subtitle: 'Solid oak frames & organic Scandinavian sleep',
    categories: [
      { label: 'Beds & Bedroom Furniture', to: '/category/beds-bedroom' },
      { label: 'Wardrobes', to: '/category/wardrobes' },
      { label: 'Mattresses', to: '/category/mattresses' },
      { label: 'Side Tables', to: '/category/side-tables' },
      { label: 'Lighting', to: '/category/lighting' },
      { label: 'Home Decor', to: '/category/home-decor' },
    ],
    featured: {
      eyebrow: 'ORGANIC SLEEP',
      title: 'Vesterbro Linen Platform',
      cta: 'Explore Bedroom',
      to: '/shop?room=Bedroom',
      image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=700&q=80',
    },
  },
  Dining: {
    title: 'Dining Room',
    subtitle: 'Heirloom walnut & oak tables built for gathering',
    categories: [
      { label: 'Dining Tables', to: '/category/dining-tables' },
      { label: 'Dining Chairs', to: '/category/dining-chairs' },
      { label: 'Cabinets & Storage', to: '/category/cabinets-storage' },
      { label: 'Lighting', to: '/category/lighting' },
      { label: 'Dining Bundles', to: '/bundles' },
    ],
    featured: {
      eyebrow: 'CRAFTED IN OAK',
      title: 'Fjor Solid Walnut Table',
      cta: 'Explore Dining',
      to: '/shop?room=Dining',
      image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=700&q=80',
    },
  },
  Office: {
    title: 'Home Office',
    subtitle: 'Focused workspaces with quiet Nordic ergonomics',
    categories: [
      { label: 'Office Furniture', to: '/category/office-furniture' },
      { label: 'Study Tables', to: '/category/study-tables' },
      { label: 'Bookshelves', to: '/category/bookshelves' },
      { label: 'Lighting', to: '/category/lighting' },
    ],
    featured: {
      eyebrow: 'STUDIO FOCUS',
      title: 'Lund Solid Oak Desk',
      cta: 'Explore Office',
      to: '/shop?room=Office',
      image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=700&q=80',
    },
  },
  Outdoor: {
    title: 'Outdoor & Terrace',
    subtitle: 'All-weather Grade-A teak & Sunbrella performance weave',
    categories: [
      { label: 'Outdoor Furniture', to: '/category/outdoor-furniture' },
      { label: 'Furniture Care Guide', to: '/care-guide' },
      { label: 'Custom Outdoor Requests', to: '/custom-furniture' },
    ],
    featured: {
      eyebrow: 'ALL-WEATHER TEAK',
      title: 'Gothenburg Terrace Lounge',
      cta: 'Explore Outdoor',
      to: '/category/outdoor-furniture',
      image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=700&q=80',
    },
  },
};

const NAV_ITEMS = [
  { label: 'Shop', to: '/shop' },
  { label: 'Living', to: '/shop?room=Living', mega: 'Living' },
  { label: 'Bedroom', to: '/shop?room=Bedroom', mega: 'Bedroom' },
  { label: 'Dining', to: '/shop?room=Dining', mega: 'Dining' },
  { label: 'Office', to: '/shop?room=Office', mega: 'Office' },
  { label: 'Outdoor', to: '/category/outdoor-furniture', mega: 'Outdoor' },
  { label: 'Collections', to: '/bundles' },
  { label: 'Inspiration', to: '/blog' },
];

export default function Header() {
  const {
    products,
    categories,
    cartCount,
    wishlist,
    compareIds,
    currentUser,
    settings,
    setCartDrawerOpen,
  } = useStore();

  const navigate = useNavigate();
  const [activeMega, setActiveMega] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef(null);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const searchResults = searchQuery.trim()
    ? products
        .filter(
          (p) =>
            p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.room.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .slice(0, 6)
    : [];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
    setSearchOpen(false);
    setSearchQuery('');
  };

  return (
    <>
    <header
      className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-border/80 no-print"
      onMouseLeave={() => setActiveMega(null)}
    >
      {/* Announcement Bar */}
      <div className="bg-secondary text-white text-[11px] sm:text-xs py-2 px-4">
        <div className="container-editorial flex items-center justify-between gap-4">
          <span className="truncate text-white/90 tracking-wide">
            {settings.announcementText}
          </span>
          <div className="hidden md:flex items-center gap-5 shrink-0 text-white/80">
            <Link to="/track-order" className="hover:text-white transition-colors">
              Track Order
            </Link>
            <Link to="/stores" className="hover:text-white transition-colors">
              Showrooms
            </Link>
            <Link to="/consultation" className="hover:text-white transition-colors">
              Design Consultation
            </Link>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1 text-accent-light hover:text-white transition-colors font-medium"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              Admin Demo
            </Link>
          </div>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div className="container-editorial h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* Mobile Menu Trigger + Logo */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-2 -ml-2 text-secondary hover:text-accent transition-colors"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <Link to="/" className="flex flex-col leading-none">
            <span className="font-serif text-xl sm:text-2xl tracking-[0.22em] font-semibold text-secondary">
              NORDHAVN
            </span>
            <span className="text-[9px] uppercase tracking-[0.34em] text-accent mt-0.5 hidden sm:block">
              Copenhagen · Atelier
            </span>
          </Link>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
          {NAV_ITEMS.map((item) => (
            <div
              key={item.label}
              onMouseEnter={() => setActiveMega(item.mega || null)}
              className="relative py-6"
            >
              <Link
                to={item.to}
                onClick={() => setActiveMega(null)}
                className="inline-flex items-center gap-1 text-[13px] font-medium tracking-wide text-secondary hover:text-accent transition-colors"
              >
                {item.label}
                {item.mega && <ChevronDown className="w-3.5 h-3.5 opacity-60" />}
              </Link>
            </div>
          ))}
        </nav>

        {/* Action Icons */}
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="Search furniture"
            className="p-2.5 text-secondary hover:text-accent transition-colors"
          >
            <Search className="w-5 h-5" />
          </button>

          <Link
            to="/compare"
            aria-label="Compare furniture"
            className="relative p-2.5 text-secondary hover:text-accent transition-colors hidden sm:inline-flex"
            title="Compare"
          >
            <GitCompare className="w-5 h-5" />
            {compareIds.length > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-accent text-white text-[10px] font-semibold flex items-center justify-center">
                {compareIds.length}
              </span>
            )}
          </Link>

          <Link
            to="/account"
            aria-label="Customer account"
            className="p-2.5 text-secondary hover:text-accent transition-colors inline-flex items-center gap-1.5"
            title={currentUser ? currentUser.fullName : 'Sign In'}
          >
            <User className="w-5 h-5" />
            {currentUser && (
              <span className="hidden xl:inline text-xs font-medium max-w-[80px] truncate">
                {currentUser.fullName.split(' ')[0]}
              </span>
            )}
          </Link>

          <Link
            to="/wishlist"
            aria-label="Wishlist"
            className="relative p-2.5 text-secondary hover:text-accent transition-colors"
          >
            <Heart className="w-5 h-5" />
            {wishlist.length > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-secondary text-white text-[10px] font-semibold flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </Link>

          <button
            onClick={() => setCartDrawerOpen(true)}
            aria-label="Shopping bag"
            className="relative p-2.5 text-secondary hover:text-accent transition-colors"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-accent text-white text-[10px] font-semibold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Live Autocomplete Search Dropdown */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="absolute inset-x-0 top-full bg-white border-b border-border shadow-elevated z-40"
          >
            <div className="container-editorial py-6">
              <form onSubmit={handleSearchSubmit} className="relative max-w-2xl mx-auto">
                <Search className="w-5 h-5 text-muted absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search sofas, walnut dining tables, travertine, oak..."
                  className="w-full bg-primary border border-border pl-12 pr-12 py-3.5 text-sm text-secondary focus:border-accent focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => {
                    setSearchOpen(false);
                    setSearchQuery('');
                  }}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-muted hover:text-secondary"
                >
                  <X className="w-4 h-4" />
                </button>
              </form>

              {searchQuery.trim() && (
                <div className="max-w-2xl mx-auto mt-4">
                  {searchResults.length === 0 ? (
                    <p className="text-sm text-muted text-center py-4">
                      No pieces matching "{searchQuery}". Try searching for "oak", "sofa", or "dining".
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {searchResults.map((p) => (
                        <Link
                          key={p.id}
                          to={`/product/${p.slug}`}
                          onClick={() => {
                            setSearchOpen(false);
                            setSearchQuery('');
                          }}
                          className="flex items-center gap-3 p-2 hover:bg-primary transition-colors"
                        >
                          <SafeImage
                            src={p.images[0]}
                            alt={p.name}
                            className="w-14 h-14 object-cover bg-primary shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-secondary truncate">{p.name}</p>
                            <p className="text-xs text-muted">{p.brand}</p>
                            <p className="text-xs font-semibold text-accent mt-0.5">
                              {formatPrice(p.discountPrice || p.price)}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop Multi-Column Mega Menu */}
      <AnimatePresence>
        {activeMega && MEGA_MENUS[activeMega] && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="hidden lg:block absolute inset-x-0 top-full bg-white border-b border-border shadow-elevated z-40"
          >
            <div className="container-editorial py-10 grid grid-cols-12 gap-8">
              <div className="col-span-3 border-r border-border/70 pr-6">
                <p className="eyebrow mb-2">Shop by Room</p>
                <h3 className="font-serif text-2xl text-secondary">
                  {MEGA_MENUS[activeMega].title}
                </h3>
                <p className="text-sm text-muted mt-2 leading-relaxed">
                  {MEGA_MENUS[activeMega].subtitle}
                </p>
                <Link
                  to={`/shop?room=${activeMega}`}
                  onClick={() => setActiveMega(null)}
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-accent font-medium mt-5 hover:text-secondary"
                >
                  View All {activeMega} <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="col-span-4">
                <p className="eyebrow mb-3">Categories</p>
                <ul className="grid grid-cols-1 gap-2.5">
                  {MEGA_MENUS[activeMega].categories.map((cat) => (
                    <li key={cat.to}>
                      <Link
                        to={cat.to}
                        onClick={() => setActiveMega(null)}
                        className="text-sm text-ink hover:text-accent transition-colors"
                      >
                        {cat.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-5">
                <Link
                  to={MEGA_MENUS[activeMega].featured.to}
                  onClick={() => setActiveMega(null)}
                  className="group relative block h-56 overflow-hidden bg-primary"
                >
                  <SafeImage
                    src={MEGA_MENUS[activeMega].featured.image}
                    alt={MEGA_MENUS[activeMega].featured.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex flex-col justify-end p-6 text-white">
                    <span className="text-[10px] uppercase tracking-[0.22em] text-white/80">
                      {MEGA_MENUS[activeMega].featured.eyebrow}
                    </span>
                    <h4 className="font-serif text-2xl text-white mt-1">
                      {MEGA_MENUS[activeMega].featured.title}
                    </h4>
                    <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest mt-2 text-accent-light">
                      {MEGA_MENUS[activeMega].featured.cta}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>

    {/* Mobile Navigation Drawer (rendered outside header so backdrop-filter does not clip fixed positioning) */}
    <AnimatePresence>
      {mobileOpen && (
        <div className="fixed inset-0 z-[100] lg:hidden flex">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-black/55"
          />
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'tween', duration: 0.25 }}
            className="relative z-10 w-[85%] max-w-xs bg-white h-full overflow-y-auto flex flex-col shadow-elevated"
          >
            <div className="px-5 py-4 border-b border-border flex items-center justify-between sticky top-0 bg-white z-10">
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                className="font-serif text-lg tracking-[0.2em] font-semibold text-secondary"
              >
                NORDHAVN
              </Link>
              <button
                onClick={() => setMobileOpen(false)}
                className="p-2 text-muted hover:text-secondary"
                aria-label="Close mobile menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-6 flex-1">
              <div className="space-y-1">
                <p className="eyebrow mb-2">Navigation</p>
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className="block text-base font-medium text-secondary hover:text-accent py-2 border-b border-border/40 last:border-0"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <div className="space-y-2.5 pt-4 border-t border-border">
                <p className="eyebrow">All Categories</p>
                <div className="grid grid-cols-1 gap-2">
                  {categories.map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/category/${cat.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className="text-sm text-muted hover:text-secondary py-0.5"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5 pt-4 border-t border-border text-sm pb-8">
                <Link
                  to="/custom-furniture"
                  onClick={() => setMobileOpen(false)}
                  className="block text-secondary hover:text-accent py-1"
                >
                  Custom Furniture Atelier
                </Link>
                <Link
                  to="/consultation"
                  onClick={() => setMobileOpen(false)}
                  className="block text-secondary hover:text-accent py-1"
                >
                  Book a Design Consultation
                </Link>
                <Link
                  to="/track-order"
                  onClick={() => setMobileOpen(false)}
                  className="block text-secondary hover:text-accent py-1"
                >
                  Track Order
                </Link>
                <Link
                  to="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="block text-accent font-medium py-1"
                >
                  Admin Dashboard (Demo)
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
    </>
  );
}

