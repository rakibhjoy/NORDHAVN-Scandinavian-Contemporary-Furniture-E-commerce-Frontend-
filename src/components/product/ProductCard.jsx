import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Eye, ShoppingBag, GitCompare, Star } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatPrice, getDiscountPercent } from '../../utils/formatters';
import SafeImage from '../common/SafeImage';

export default function ProductCard({ product, view = 'grid' }) {
  const {
    addToCart,
    wishlist,
    toggleWishlist,
    compareIds,
    toggleCompare,
    setQuickViewProduct,
  } = useStore();

  const isWishlisted = wishlist.includes(product.id);
  const isCompared = compareIds.includes(product.id);
  const discountPct = getDiscountPercent(product.price, product.discountPrice);

  if (view === 'list') {
    return (
      <div className="group bg-white border border-border/80 flex flex-col sm:flex-row overflow-hidden transition-shadow duration-300 hover:shadow-soft">
        <Link
          to={`/product/${product.slug}`}
          className="relative sm:w-72 shrink-0 aspect-[4/3] sm:aspect-auto overflow-hidden bg-primary"
        >
          <SafeImage
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          {discountPct > 0 && (
            <span className="absolute top-3 left-3 bg-secondary text-white text-[10px] uppercase tracking-widest px-2.5 py-1">
              -{discountPct}%
            </span>
          )}
          {product.madeToOrder && (
            <span className="absolute bottom-3 left-3 bg-white/95 text-secondary text-[10px] uppercase tracking-wider px-2.5 py-1">
              Made to Order
            </span>
          )}
        </Link>

        <div className="p-6 flex flex-col justify-between flex-1">
          <div>
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-[11px] uppercase tracking-[0.16em] text-accent font-medium">
                {product.brand}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-muted">
                <Star className="w-3.5 h-3.5 fill-accent text-accent" />
                {product.rating} ({product.reviewCount})
              </span>
            </div>
            <Link to={`/product/${product.slug}`}>
              <h3 className="font-serif text-xl text-secondary hover:text-accent transition-colors">
                {product.name}
              </h3>
            </Link>
            <p className="text-sm text-muted mt-2 line-clamp-2">{product.shortDescription}</p>

            {/* Color swatches */}
            {product.variations?.colors?.length > 0 && (
              <div className="flex items-center gap-2 mt-4">
                {product.variations.colors.map((c) => (
                  <span
                    key={c.name}
                    title={c.name}
                    className="w-4 h-4 rounded-full border border-black/15"
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
                <span className="text-xs text-muted ml-1">
                  {product.dimensions?.width} W × {product.dimensions?.depth} D
                </span>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 mt-6 pt-4 border-t border-border/60">
            <div>
              {product.startingPrice && (
                <p className="text-[11px] uppercase tracking-wider text-muted">
                  Starting from {formatPrice(product.startingPrice)}
                </p>
              )}
              <div className="flex items-baseline gap-2.5">
                <span className="text-lg font-semibold text-secondary">
                  {formatPrice(product.discountPrice || product.price)}
                </span>
                {product.discountPrice && (
                  <span className="text-sm text-muted line-through">
                    {formatPrice(product.price)}
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setQuickViewProduct(product)}
                className="p-2.5 border border-border text-secondary hover:border-secondary transition-colors"
                title="Quick View"
              >
                <Eye className="w-4 h-4" />
              </button>
              <button
                onClick={() => toggleCompare(product.id)}
                className={`p-2.5 border transition-colors ${
                  isCompared
                    ? 'border-accent bg-accent text-white'
                    : 'border-border text-secondary hover:border-secondary'
                }`}
                title="Compare"
              >
                <GitCompare className="w-4 h-4" />
              </button>
              <button
                onClick={() => toggleWishlist(product.id)}
                className={`p-2.5 border transition-colors ${
                  isWishlisted
                    ? 'border-rose-500 bg-rose-50 text-rose-600'
                    : 'border-border text-secondary hover:border-secondary'
                }`}
                title="Save to Wishlist"
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
              <button
                onClick={() => addToCart(product, 1)}
                className="btn-primary py-2.5 px-5 text-xs uppercase tracking-wider"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                Add to Bag
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group flex flex-col bg-white border border-border/70 transition-all duration-300 hover:shadow-soft">
      <div className="relative aspect-[4/4.3] overflow-hidden bg-primary">
        <Link to={`/product/${product.slug}`} className="block w-full h-full">
          <SafeImage
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          {product.images[1] && (
            <SafeImage
              src={product.images[1]}
              alt={`${product.name} alternate view`}
              className="w-full h-full object-cover absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          )}
        </Link>

        {/* Single Clean Badge */}
        {(discountPct > 0 || product.isNewArrival) && (
          <div className="absolute top-2.5 left-2.5 pointer-events-none">
            {discountPct > 0 ? (
              <span className="bg-secondary text-white text-[9px] sm:text-[10px] font-medium uppercase tracking-widest px-2 py-0.5 sm:px-2.5 sm:py-1">
                -{discountPct}%
              </span>
            ) : (
              <span className="bg-accent text-white text-[9px] sm:text-[10px] font-medium uppercase tracking-widest px-2 py-0.5 sm:px-2.5 sm:py-1">
                New
              </span>
            )}
          </div>
        )}

        {/* Minimal Floating Action (Wishlist only on mobile, Quick View on desktop hover) */}
        <div className="absolute top-2.5 right-2.5 flex flex-col gap-1.5">
          <button
            onClick={() => toggleWishlist(product.id)}
            aria-label="Toggle wishlist"
            className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center shadow-sm transition-all ${
              isWishlisted
                ? 'bg-rose-50 text-rose-600'
                : 'bg-white/90 text-secondary hover:bg-secondary hover:text-white'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>
          <button
            onClick={() => setQuickViewProduct(product)}
            aria-label="Quick view"
            className="hidden lg:flex w-9 h-9 rounded-full bg-white/90 text-secondary items-center justify-center shadow-sm opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all hover:bg-secondary hover:text-white"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Add Bar (Desktop Hover Only — keeps mobile cards clean) */}
        <div className="hidden lg:block absolute inset-x-3 bottom-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <button
            onClick={() => addToCart(product, 1)}
            className="w-full bg-secondary/95 backdrop-blur-sm text-white py-2.5 text-xs uppercase tracking-[0.16em] font-medium hover:bg-accent transition-colors flex items-center justify-center gap-2"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            Quick Add
          </button>
        </div>
      </div>

      <div className="p-3 sm:p-4 flex flex-col flex-1 justify-between">
        <div>
          <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.16em] text-muted font-medium block truncate">
            {product.brand}
          </span>
          <Link to={`/product/${product.slug}`}>
            <h3 className="font-serif text-sm sm:text-base text-secondary leading-snug hover:text-accent transition-colors line-clamp-1 mt-0.5">
              {product.name}
            </h3>
          </Link>
        </div>

        <div className="mt-2.5 pt-2 border-t border-border/60 flex items-baseline gap-2">
          <span className="text-sm sm:text-base font-semibold text-secondary">
            {formatPrice(product.discountPrice || product.price)}
          </span>
          {product.discountPrice && (
            <span className="text-[11px] sm:text-xs text-muted line-through">
              {formatPrice(product.price)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

