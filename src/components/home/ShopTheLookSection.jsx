import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, ArrowRight, Sparkles } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatPrice } from '../../utils/formatters';
import SafeImage from '../common/SafeImage';
import { Reveal, LUXURY_EASE } from '../common/MotionPrimitives';

const LOOKS = [
  {
    id: 'look-living',
    tabLabel: 'Living Room',
    title: 'Copenhagen Living Sanctuary',
    image:
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=85',
    hotspots: [
      { id: 'h1', productId: 'prod-1', x: 42, y: 58, label: 'Modular Sofa' },
      { id: 'h2', productId: 'prod-7', x: 52, y: 74, label: 'Travertine Table' },
      { id: 'h3', productId: 'prod-17', x: 72, y: 40, label: 'Arc Floor Lamp' },
      { id: 'h4', productId: 'prod-19', x: 26, y: 76, label: 'Wool Rug' },
    ],
  },
  {
    id: 'look-dining',
    tabLabel: 'Dining Room',
    title: 'Sunlit Walnut Dining Room',
    image:
      'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1400&q=85',
    hotspots: [
      { id: 'd1', productId: 'prod-5', x: 52, y: 60, label: 'Walnut Dining Table' },
      { id: 'd2', productId: 'prod-6', x: 30, y: 66, label: 'Woven Dining Chairs' },
      { id: 'd3', productId: 'prod-18', x: 54, y: 28, label: 'Alabaster Pendant' },
    ],
  },
  {
    id: 'look-bedroom',
    tabLabel: 'Bedroom',
    title: 'Calm Linen Master Suite',
    image:
      'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1400&q=85',
    hotspots: [
      { id: 'b1', productId: 'prod-3', x: 54, y: 62, label: 'Linen Platform Bed' },
      { id: 'b2', productId: 'prod-20', x: 42, y: 50, label: 'Organic Mattress' },
      { id: 'b3', productId: 'prod-9', x: 22, y: 66, label: 'Fluted Side Table' },
    ],
  },
];

export default function ShopTheLookSection() {
  const { products, addToCart, showToast } = useStore();
  const [activeLookIdx, setActiveLookIdx] = useState(0);
  const activeLook = LOOKS[activeLookIdx];
  const [activeHotspotId, setActiveHotspotId] = useState(activeLook.hotspots[0].id);

  const handleSwitchLook = (idx) => {
    setActiveLookIdx(idx);
    setActiveHotspotId(LOOKS[idx].hotspots[0].id);
  };

  const activeHotspot =
    activeLook.hotspots.find((h) => h.id === activeHotspotId) || activeLook.hotspots[0];
  const activeProduct = products.find((p) => p.id === activeHotspot.productId) || products[0];

  const lookProducts = activeLook.hotspots
    .map((h, idx) => ({
      index: idx + 1,
      hotspot: h,
      product: products.find((p) => p.id === h.productId),
    }))
    .filter((entry) => Boolean(entry.product));

  const lookTotal = lookProducts.reduce(
    (sum, item) => sum + (item.product.discountPrice || item.product.price),
    0
  );

  const handleAddCompleteLook = () => {
    lookProducts.forEach((entry, i) => {
      addToCart(entry.product, 1, null, i === lookProducts.length - 1);
    });
    showToast(`Added all ${lookProducts.length} pieces from "${activeLook.title}" to your bag!`);
  };

  return (
    <section className="py-10 lg:py-14 bg-white border-y border-border/70">
      <div className="container-editorial">
        <Reveal>
          {/* Section Header + Clean Responsive Segmented Room Tabs */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <p className="eyebrow mb-1 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Interactive Room
              </p>
              <h2 className="font-serif text-2xl sm:text-4xl text-secondary">Shop the Look</h2>
            </div>

            <div className="grid grid-cols-3 sm:inline-flex border border-border bg-primary p-1 w-full sm:w-auto">
              {LOOKS.map((look, idx) => (
                <button
                  key={look.id}
                  onClick={() => handleSwitchLook(idx)}
                  className={`px-2.5 sm:px-4 py-2 text-[11px] sm:text-xs uppercase tracking-wider font-medium transition-colors text-center whitespace-nowrap ${
                    activeLookIdx === idx
                      ? 'bg-secondary text-white'
                      : 'text-muted hover:text-secondary'
                  }`}
                >
                  {look.tabLabel}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Unified Editorial Split Container — Flush Equal Height on Desktop, Clean Stack on Mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-border bg-primary overflow-hidden">
          {/* Left: Interactive Room Canvas with Numbered Hotspot Pins */}
          <div className="lg:col-span-7 xl:col-span-8 relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[500px] overflow-hidden bg-secondary">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeLook.id}
                initial={{ opacity: 0.3, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.3 }}
                transition={{ duration: 0.5, ease: LUXURY_EASE }}
                className="absolute inset-0 w-full h-full"
              >
                <SafeImage
                  src={activeLook.image}
                  alt={activeLook.title}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </AnimatePresence>

            <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/25 pointer-events-none" />

            {/* Top-Left Room Label (Never collides with hotspots) */}
            <div className="absolute top-3 left-3 sm:top-5 sm:left-5 z-10 pointer-events-none bg-secondary/80 backdrop-blur-sm px-3.5 py-2 border border-white/15">
              <p className="font-serif text-sm sm:text-lg text-white leading-tight">
                {activeLook.title}
              </p>
            </div>

            {/* Interactive Numbered Pulsing Hotspot Pins */}
            {activeLook.hotspots.map((spot, idx) => {
              const isSelected = spot.id === activeHotspot.id;
              return (
                <button
                  key={spot.id}
                  onClick={() => setActiveHotspotId(spot.id)}
                  style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                  aria-label={`Inspect ${spot.label}`}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-20 group focus:outline-none"
                >
                  <span
                    className={`absolute inset-0 rounded-full animate-ping ${
                      isSelected ? 'bg-accent/70' : 'bg-white/60'
                    }`}
                  />
                  <span
                    className={`relative w-7 h-7 sm:w-9 sm:h-9 rounded-full flex items-center justify-center border-2 shadow-elevated text-[11px] sm:text-xs font-semibold transition-transform duration-300 ${
                      isSelected
                        ? 'bg-accent border-white text-white scale-110'
                        : 'bg-white/95 border-secondary/20 text-secondary hover:scale-110'
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <span className="hidden sm:block absolute left-1/2 -translate-x-1/2 -top-9 whitespace-nowrap bg-secondary/95 text-white text-[10px] uppercase tracking-wider px-2.5 py-1 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    {spot.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Active Pinned Product + Numbered Room List */}
          <div className="lg:col-span-5 xl:col-span-4 p-4 sm:p-6 flex flex-col justify-between bg-primary border-t lg:border-t-0 lg:border-l border-border">
            <div className="space-y-4">
              {/* Highlighted Selected Piece */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProduct.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24 }}
                  className="bg-white border border-border p-3.5 sm:p-4"
                >
                  <div className="flex gap-3.5 items-center">
                    <Link
                      to={`/product/${activeProduct.slug}`}
                      className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 overflow-hidden bg-primary"
                    >
                      <SafeImage
                        src={activeProduct.images[0]}
                        alt={activeProduct.name}
                        className="w-full h-full object-cover"
                      />
                    </Link>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] uppercase tracking-widest text-accent font-medium truncate">
                        {activeProduct.brand}
                      </p>
                      <Link
                        to={`/product/${activeProduct.slug}`}
                        className="font-serif text-sm sm:text-base text-secondary hover:text-accent line-clamp-2 leading-snug mt-0.5"
                      >
                        {activeProduct.name}
                      </Link>
                      <div className="flex items-baseline gap-2 mt-1.5">
                        <span className="text-sm sm:text-base font-semibold text-secondary">
                          {formatPrice(activeProduct.discountPrice || activeProduct.price)}
                        </span>
                        {activeProduct.discountPrice && (
                          <span className="text-xs text-muted line-through">
                            {formatPrice(activeProduct.price)}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mt-3.5">
                    <button
                      onClick={() => addToCart(activeProduct, 1)}
                      className="btn-primary py-2.5 px-3 text-[11px] uppercase tracking-wider"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" /> Add to Bag
                    </button>
                    <Link
                      to={`/product/${activeProduct.slug}`}
                      className="btn-secondary py-2.5 px-3 text-[11px] uppercase tracking-wider text-center"
                    >
                      View Piece
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Numbered Pieces List */}
              <div className="space-y-1.5">
                <p className="text-[10px] uppercase tracking-[0.18em] text-muted font-semibold px-1">
                  In This Room ({lookProducts.length})
                </p>
                {lookProducts.map(({ index, hotspot, product }) => {
                  const selected = hotspot.id === activeHotspot.id;
                  return (
                    <button
                      key={hotspot.id}
                      onClick={() => setActiveHotspotId(hotspot.id)}
                      className={`w-full flex items-center justify-between gap-2 px-3 py-2 text-left text-xs border transition-colors ${
                        selected
                          ? 'bg-white border-secondary font-medium text-secondary'
                          : 'bg-white/50 border-transparent hover:bg-white text-muted'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`w-5 h-5 rounded-full text-[10px] font-semibold flex items-center justify-center shrink-0 ${
                            selected
                              ? 'bg-accent text-white'
                              : 'bg-secondary/10 text-secondary'
                          }`}
                        >
                          {index}
                        </span>
                        <span className="truncate">{product.name}</span>
                      </span>
                      <span className="shrink-0 font-semibold text-secondary">
                        {formatPrice(product.discountPrice || product.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Complete Look Footer */}
            <div className="mt-5 pt-4 border-t border-border">
              <div className="flex items-center justify-between text-xs mb-3">
                <span className="text-muted">Complete Room Set</span>
                <span className="text-base font-semibold text-secondary">
                  {formatPrice(lookTotal)}
                </span>
              </div>
              <button
                onClick={handleAddCompleteLook}
                className="btn-accent w-full py-3 text-xs uppercase tracking-[0.16em]"
              >
                Shop Entire Look <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
