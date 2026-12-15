import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, ArrowRight, Plus, Sparkles } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatPrice } from '../../utils/formatters';
import SafeImage from '../common/SafeImage';
import { Reveal, LUXURY_EASE } from '../common/MotionPrimitives';

const LOOKS = [
  {
    id: 'look-living',
    title: 'Copenhagen Living Sanctuary',
    subtitle: 'Oatmeal bouclé, honed Italian travertine & brushed brass light.',
    image:
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=85',
    hotspots: [
      { id: 'h1', productId: 'prod-1', x: 46, y: 63, label: 'Modular Sofa' },
      { id: 'h2', productId: 'prod-7', x: 51, y: 79, label: 'Travertine Table' },
      { id: 'h3', productId: 'prod-17', x: 70, y: 42, label: 'Arc Floor Lamp' },
      { id: 'h4', productId: 'prod-19', x: 35, y: 86, label: 'Wool Rug' },
    ],
  },
  {
    id: 'look-dining',
    title: 'Sunlit Walnut Dining Room',
    subtitle: 'Solid American walnut joinery paired with woven Danish cord.',
    image:
      'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1400&q=85',
    hotspots: [
      { id: 'd1', productId: 'prod-5', x: 50, y: 62, label: 'Walnut Dining Table' },
      { id: 'd2', productId: 'prod-6', x: 32, y: 68, label: 'Woven Dining Chairs' },
      { id: 'd3', productId: 'prod-18', x: 52, y: 26, label: 'Alabaster Pendant' },
    ],
  },
  {
    id: 'look-bedroom',
    title: 'Calm Linen Master Suite',
    subtitle: 'Belgian flax linen, fluted oak & organic Scandinavian sleep.',
    image:
      'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1400&q=85',
    hotspots: [
      { id: 'b1', productId: 'prod-3', x: 52, y: 64, label: 'Linen Platform Bed' },
      { id: 'b2', productId: 'prod-20', x: 44, y: 55, label: 'Organic Mattress' },
      { id: 'b3', productId: 'prod-9', x: 24, y: 67, label: 'Fluted Side Table' },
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
    .map((h) => ({ hotspot: h, product: products.find((p) => p.id === h.productId) }))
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
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="eyebrow mb-1 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Interactive Room
              </p>
              <h2 className="font-serif text-2xl sm:text-4xl text-secondary">Shop the Look</h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {LOOKS.map((look, idx) => (
                <button
                  key={look.id}
                  onClick={() => handleSwitchLook(idx)}
                  className={`px-4 py-2 text-xs uppercase tracking-wider border transition-colors ${
                    activeLookIdx === idx
                      ? 'bg-secondary text-white border-secondary'
                      : 'bg-primary text-secondary border-border hover:border-secondary'
                  }`}
                >
                  {look.title.split(' ')[0]} {look.title.split(' ')[1]}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Interactive Room Canvas with Hotspots */}
          <div className="lg:col-span-8 relative aspect-[16/10] sm:aspect-[16/9.5] overflow-hidden bg-secondary border border-border">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeLook.id}
                initial={{ opacity: 0.25, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.25 }}
                transition={{ duration: 0.55, ease: LUXURY_EASE }}
                className="w-full h-full"
              >
                <SafeImage
                  src={activeLook.image}
                  alt={activeLook.title}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </AnimatePresence>

            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

            {/* Interactive Pulsing Hotspot Pins */}
            {activeLook.hotspots.map((spot) => {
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
                    className={`relative w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center border-2 shadow-elevated transition-transform duration-300 ${
                      isSelected
                        ? 'bg-accent border-white text-white scale-115'
                        : 'bg-white/95 border-secondary/20 text-secondary hover:scale-110'
                    }`}
                  >
                    <Plus
                      className={`w-4 h-4 transition-transform duration-300 ${
                        isSelected ? 'rotate-45' : ''
                      }`}
                    />
                  </span>
                  <span className="hidden sm:block absolute left-1/2 -translate-x-1/2 -top-9 whitespace-nowrap bg-secondary/95 text-white text-[10px] uppercase tracking-wider px-2.5 py-1 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    {spot.label}
                  </span>
                </button>
              );
            })}

            <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 z-10 pointer-events-none">
              <p className="font-serif text-xl sm:text-2xl text-white">{activeLook.title}</p>
              <p className="text-xs sm:text-sm text-white/80 mt-0.5">{activeLook.subtitle}</p>
            </div>
          </div>

          {/* Right: Active Pinned Product + Full Look List */}
          <div className="lg:col-span-4 bg-primary border border-border p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <p className="eyebrow mb-3">Selected Piece in Room</p>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProduct.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28 }}
                  className="bg-white border border-border p-4"
                >
                  <div className="flex gap-4">
                    <Link
                      to={`/product/${activeProduct.slug}`}
                      className="w-24 h-24 shrink-0 overflow-hidden bg-primary"
                    >
                      <SafeImage
                        src={activeProduct.images[0]}
                        alt={activeProduct.name}
                        className="w-full h-full object-cover"
                      />
                    </Link>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] uppercase tracking-widest text-muted">
                        {activeProduct.brand}
                      </p>
                      <Link
                        to={`/product/${activeProduct.slug}`}
                        className="font-serif text-base text-secondary hover:text-accent line-clamp-2 leading-snug mt-0.5"
                      >
                        {activeProduct.name}
                      </Link>
                      <p className="text-sm font-semibold text-secondary mt-2">
                        {formatPrice(activeProduct.discountPrice || activeProduct.price)}
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 mt-4">
                    <button
                      onClick={() => addToCart(activeProduct, 1)}
                      className="btn-primary py-2.5 px-3 text-[11px] uppercase tracking-wider"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" /> Add
                    </button>
                    <Link
                      to={`/product/${activeProduct.slug}`}
                      className="btn-secondary py-2.5 px-3 text-[11px] uppercase tracking-wider text-center"
                    >
                      Customize
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* All Pins Quick List */}
              <div className="mt-5 space-y-2">
                <p className="text-[11px] uppercase tracking-wider text-muted font-semibold">
                  Pieces Featured ({lookProducts.length})
                </p>
                {lookProducts.map(({ hotspot, product }) => (
                  <button
                    key={hotspot.id}
                    onClick={() => setActiveHotspotId(hotspot.id)}
                    className={`w-full flex items-center justify-between px-3 py-2 text-left text-xs border transition-colors ${
                      hotspot.id === activeHotspot.id
                        ? 'bg-white border-secondary font-medium text-secondary'
                        : 'bg-transparent border-transparent hover:bg-white/70 text-muted'
                    }`}
                  >
                    <span className="truncate pr-2">{product.name}</span>
                    <span className="shrink-0 font-medium text-secondary">
                      {formatPrice(product.discountPrice || product.price)}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-border">
              <div className="flex items-center justify-between text-xs mb-3">
                <span className="text-muted">Complete Look Total</span>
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

