import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Heart, ArrowRight, Check } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { calculateCustomizedPrice, formatPrice } from '../../utils/formatters';
import SafeImage from '../common/SafeImage';

export default function QuickViewModal() {
  const { quickViewProduct, setQuickViewProduct, addToCart, wishlist, toggleWishlist } = useStore();
  const [selections, setSelections] = useState({});
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (quickViewProduct) {
      setSelections({
        material: quickViewProduct.variations?.materials?.[0]?.name || '',
        fabric: quickViewProduct.variations?.fabrics?.[0]?.name || '',
        color: quickViewProduct.variations?.colors?.[0]?.name || '',
        size: quickViewProduct.variations?.sizes?.[0]?.name || '',
      });
      setQuantity(1);
    }
  }, [quickViewProduct]);

  useEffect(() => {
    if (!quickViewProduct) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setQuickViewProduct(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [quickViewProduct, setQuickViewProduct]);

  if (!quickViewProduct) return null;

  const dynamicPrice = calculateCustomizedPrice(quickViewProduct, selections);
  const isWishlisted = wishlist.includes(quickViewProduct.id);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs">
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Quick view ${quickViewProduct.name}`}
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          className="relative bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto grid grid-cols-1 md:grid-cols-2 shadow-elevated"
        >
          <button
            onClick={() => setQuickViewProduct(null)}
            aria-label="Close quick view"
            className="absolute top-4 right-4 z-10 w-9 h-9 bg-white/90 text-secondary flex items-center justify-center hover:bg-secondary hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="bg-primary aspect-square md:aspect-auto">
            <SafeImage
              src={quickViewProduct.images[0]}
              alt={quickViewProduct.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="eyebrow mb-2">{quickViewProduct.brand} · {quickViewProduct.sku}</p>
              <h2 className="font-serif text-2xl sm:text-3xl text-secondary">
                {quickViewProduct.name}
              </h2>
              <div className="flex items-baseline gap-3 mt-3">
                <span className="text-2xl font-semibold text-secondary">
                  {formatPrice(dynamicPrice)}
                </span>
                {quickViewProduct.discountPrice && (
                  <span className="text-sm text-muted line-through">
                    {formatPrice(quickViewProduct.price)}
                  </span>
                )}
              </div>
              <p className="text-sm text-muted mt-3 leading-relaxed">
                {quickViewProduct.shortDescription}
              </p>

              {/* Color Swatches */}
              {quickViewProduct.variations?.colors?.length > 0 && (
                <div className="mt-5">
                  <p className="text-xs uppercase tracking-wider text-secondary font-medium mb-2">
                    Color: <span className="text-muted font-normal">{selections.color}</span>
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {quickViewProduct.variations.colors.map((c) => (
                      <button
                        key={c.name}
                        onClick={() => setSelections((s) => ({ ...s, color: c.name }))}
                        className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all ${
                          selections.color === c.name ? 'border-secondary scale-110' : 'border-black/15'
                        }`}
                        style={{ backgroundColor: c.hex }}
                        title={c.name}
                      >
                        {selections.color === c.name && <Check className="w-3 h-3 text-white drop-shadow" />}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Size selector */}
              {quickViewProduct.variations?.sizes?.length > 0 && (
                <div className="mt-4">
                  <p className="text-xs uppercase tracking-wider text-secondary font-medium mb-2">
                    Size
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {quickViewProduct.variations.sizes.map((sz) => (
                      <button
                        key={sz.name}
                        onClick={() => setSelections((s) => ({ ...s, size: sz.name }))}
                        className={`px-3 py-1.5 text-xs border transition-colors ${
                          selections.size === sz.name
                            ? 'border-secondary bg-secondary text-white'
                            : 'border-border text-ink hover:border-secondary'
                        }`}
                      >
                        {sz.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 pt-5 border-t border-border space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-border">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-3 py-2.5 text-sm hover:bg-primary"
                  >
                    −
                  </button>
                  <span className="px-3 text-sm font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="px-3 py-2.5 text-sm hover:bg-primary"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() => {
                    addToCart(quickViewProduct, quantity, selections, true);
                    setQuickViewProduct(null);
                  }}
                  className="btn-primary flex-1 text-xs uppercase tracking-wider"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Add to Bag
                </button>

                <button
                  onClick={() => toggleWishlist(quickViewProduct.id)}
                  className={`p-3 border transition-colors ${
                    isWishlisted ? 'border-rose-500 text-rose-600 bg-rose-50' : 'border-border text-secondary'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>

              <Link
                to={`/product/${quickViewProduct.slug}`}
                onClick={() => setQuickViewProduct(null)}
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-accent font-medium hover:text-secondary transition-colors"
              >
                View Full Customization & Specifications
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

