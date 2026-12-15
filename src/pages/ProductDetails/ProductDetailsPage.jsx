import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Heart,
  ShoppingBag,
  GitCompare,
  Truck,
  ShieldCheck,
  Clock,
  Check,
  Star,
  Play,
  Box,
  ZoomIn,
  X,
  RotateCw,
  Maximize2,
  Ruler,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { calculateCustomizedPrice, formatPrice, formatDate } from '../../utils/formatters';
import ProductCard from '../../components/product/ProductCard';
import SafeImage from '../../components/common/SafeImage';

export default function ProductDetailsPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const {
    products,
    reviews,
    addReview,
    addToCart,
    wishlist,
    toggleWishlist,
    compareIds,
    toggleCompare,
    recentlyViewed,
    recordRecentlyViewed,
    currentUser,
  } = useStore();

  const product = products.find((p) => p.slug === slug);

  const [selectedImg, setSelectedImg] = useState(0);
  const [zoomActive, setZoomActive] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const [selections, setSelections] = useState({});
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [arModalOpen, setArModalOpen] = useState(false);
  const [arScale, setArScale] = useState(1);
  const [arRotate, setArRotate] = useState(0);
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  // Review form state
  const [revAuthor, setRevAuthor] = useState(currentUser?.fullName || '');
  const [revRating, setRevRating] = useState(5);
  const [revTitle, setRevTitle] = useState('');
  const [revComment, setRevComment] = useState('');

  useEffect(() => {
    if (!product) return;
    setSelectedImg(0);
    setQuantity(1);
    setSelections({
      material: product.variations?.materials?.[0]?.name || '',
      fabric: product.variations?.fabrics?.[0]?.name || '',
      color: product.variations?.colors?.[0]?.name || '',
      size: product.variations?.sizes?.[0]?.name || '',
    });
    recordRecentlyViewed(product.id);
  }, [product?.id]);

  const dynamicPrice = useMemo(
    () => (product ? calculateCustomizedPrice(product, selections) : 0),
    [product, selections]
  );

  if (!product) {
    return (
      <div className="container-editorial py-20 text-center max-w-xl">
        <p className="eyebrow mb-2">404 · Catalog</p>
        <h1 className="font-serif text-3xl sm:text-4xl text-secondary">Piece Not Found</h1>
        <p className="text-sm text-muted mt-3">
          The furniture piece you requested may have been archived or moved.
        </p>
        <Link to="/shop" className="btn-primary mt-6 text-xs uppercase tracking-widest">
          Explore Full Catalog
        </Link>
      </div>
    );
  }

  const selectedSizeObj = product.variations?.sizes?.find((s) => s.name === selections.size);
  const productReviews = reviews.filter((r) => r.productId === product.id);
  const relatedProducts = products
    .filter((p) => p.id !== product.id && (p.category === product.category || p.room === product.room))
    .slice(0, 4);
  const recentlyViewedProducts = recentlyViewed
    .filter((id) => id !== product.id)
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean)
    .slice(0, 4);

  const isWishlisted = wishlist.includes(product.id);
  const isCompared = compareIds.includes(product.id);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPos({ x, y });
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, selections, false);
    navigate('/checkout');
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!revAuthor.trim() || !revComment.trim()) return;
    addReview({
      productId: product.id,
      author: revAuthor.trim(),
      rating: revRating,
      title: revTitle.trim() || 'Verified Purchase Review',
      comment: revComment.trim(),
    });
    setRevTitle('');
    setRevComment('');
  };

  return (
    <div className="pb-14">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-border py-3">
        <div className="container-editorial flex flex-wrap items-center gap-2 text-xs text-muted">
          <Link to="/" className="hover:text-secondary">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-secondary">Shop</Link>
          <span>/</span>
          <Link to={`/category/${product.category}`} className="hover:text-secondary capitalize">
            {product.category.replace(/-/g, ' ')}
          </Link>
          <span>/</span>
          <span className="text-secondary font-medium">{product.name}</span>
        </div>
      </div>

      {/* Main Product Section */}
      <section className="container-editorial pt-7">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14">
          {/* Left: Gallery & Zoom & Video */}
          <div className="lg:col-span-7 space-y-4">
            <div
              className="relative aspect-[4/3.6] bg-white border border-border overflow-hidden cursor-zoom-in"
              onMouseEnter={() => setZoomActive(true)}
              onMouseLeave={() => setZoomActive(false)}
              onMouseMove={handleMouseMove}
            >
              <SafeImage
                src={product.images[selectedImg] || product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-200"
                style={
                  zoomActive
                    ? {
                        transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                        transform: 'scale(1.85)',
                      }
                    : undefined
                }
              />
              <div className="absolute top-4 left-4 flex gap-2">
                {product.madeToOrder && (
                  <span className="bg-white/95 text-secondary text-[10px] uppercase tracking-widest px-3 py-1.5 font-medium">
                    Made to Order · {product.manufacturingTime}
                  </span>
                )}
              </div>
              <div className="absolute bottom-4 right-4 flex items-center gap-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setArModalOpen(true);
                  }}
                  className="bg-white/95 text-secondary px-3.5 py-2 text-xs font-medium shadow-sm hover:bg-secondary hover:text-white transition-colors inline-flex items-center gap-1.5"
                >
                  <Box className="w-3.5 h-3.5 text-accent" />
                  AR Room Preview (Demo)
                </button>
                <span className="hidden sm:inline-flex items-center gap-1 bg-black/50 text-white px-2.5 py-2 text-[11px]">
                  <ZoomIn className="w-3.5 h-3.5" /> Hover to Zoom
                </span>
              </div>
            </div>

            {/* Thumbnails + Video Card */}
            <div className="grid grid-cols-4 gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImg(idx)}
                  className={`aspect-square overflow-hidden border-2 transition-all bg-white ${
                    selectedImg === idx ? 'border-secondary' : 'border-transparent opacity-75 hover:opacity-100'
                  }`}
                >
                  <SafeImage src={img} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
              <button
                onClick={() => setVideoModalOpen(true)}
                className="relative aspect-square overflow-hidden border border-border bg-secondary group"
              >
                <SafeImage
                  src={product.videoPoster || product.images[0]}
                  alt="Product video preview"
                  className="w-full h-full object-cover opacity-65 group-hover:scale-105 transition-transform"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                  <span className="w-9 h-9 rounded-full bg-white/90 text-secondary flex items-center justify-center mb-1">
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  </span>
                  <span className="text-[10px] uppercase tracking-wider">Film · {product.videoDuration}</span>
                </div>
              </button>
            </div>
          </div>

          {/* Right: Customization & Purchase Panel */}
          <div className="lg:col-span-5">
            <div className="bg-white border border-border/80 p-6 sm:p-8 space-y-6">
              <div>
                <div className="flex items-center justify-between text-xs text-muted mb-2">
                  <span className="eyebrow">{product.brand}</span>
                  <span>SKU: {product.sku}</span>
                </div>
                <h1 className="font-serif text-3xl sm:text-4xl text-secondary leading-tight">
                  {product.name}
                </h1>

                <div className="flex items-center gap-3 mt-3">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < Math.round(product.rating)
                            ? 'fill-accent text-accent'
                            : 'text-border'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-muted">
                    {product.rating} · {productReviews.length + product.reviewCount} Reviews
                  </span>
                  <span className="text-border">|</span>
                  <span
                    className={`text-xs font-medium ${
                      product.inStock ? 'text-emerald-700' : 'text-rose-600'
                    }`}
                  >
                    {product.inStock ? `In Stock (${product.stock} available)` : 'Out of Stock'}
                  </span>
                </div>
              </div>

              {/* Dynamic Pricing Block */}
              <div className="py-4 border-y border-border/80">
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-semibold text-secondary">
                    {formatPrice(dynamicPrice)}
                  </span>
                  {product.discountPrice && (
                    <span className="text-base text-muted line-through">
                      {formatPrice(product.price + (dynamicPrice - product.discountPrice))}
                    </span>
                  )}
                </div>
                <p className="text-xs text-muted mt-1">
                  Starting price from {formatPrice(product.startingPrice || product.price)} · Price updates dynamically with your selections.
                </p>
              </div>

              {/* Dynamic Variation Selectors */}
              <div className="space-y-5">
                {/* Color */}
                {product.variations?.colors?.length > 0 && (
                  <div>
                    <p className="text-xs uppercase tracking-wider font-semibold text-secondary mb-2.5">
                      Color / Finish:{' '}
                      <span className="text-accent font-normal">{selections.color}</span>
                    </p>
                    <div className="flex flex-wrap gap-2.5">
                      {product.variations.colors.map((c) => (
                        <button
                          key={c.name}
                          onClick={() => setSelections((s) => ({ ...s, color: c.name }))}
                          className={`group flex items-center gap-2 px-3 py-1.5 border text-xs transition-all ${
                            selections.color === c.name
                              ? 'border-secondary bg-primary font-medium'
                              : 'border-border hover:border-secondary'
                          }`}
                        >
                          <span
                            className="w-4 h-4 rounded-full border border-black/15"
                            style={{ backgroundColor: c.hex }}
                          />
                          <span>{c.name}</span>
                          {c.priceDelta > 0 && (
                            <span className="text-[10px] text-muted">+{formatPrice(c.priceDelta)}</span>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Material */}
                {product.variations?.materials?.length > 0 && (
                  <div>
                    <p className="text-xs uppercase tracking-wider font-semibold text-secondary mb-2.5">
                      Material: <span className="text-accent font-normal">{selections.material}</span>
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {product.variations.materials.map((m) => (
                        <button
                          key={m.name}
                          onClick={() => setSelections((s) => ({ ...s, material: m.name }))}
                          className={`px-3.5 py-2 text-xs border transition-colors ${
                            selections.material === m.name
                              ? 'border-secondary bg-secondary text-white'
                              : 'border-border text-ink hover:border-secondary'
                          }`}
                        >
                          {m.name}
                          {m.priceDelta !== 0 && (
                            <span className="ml-1.5 opacity-80">
                              ({m.priceDelta > 0 ? `+${formatPrice(m.priceDelta)}` : formatPrice(m.priceDelta)})
                            </span>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Fabric */}
                {product.variations?.fabrics?.length > 0 && (
                  <div>
                    <p className="text-xs uppercase tracking-wider font-semibold text-secondary mb-2.5">
                      Upholstery / Finish:{' '}
                      <span className="text-accent font-normal">{selections.fabric}</span>
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {product.variations.fabrics.map((f) => (
                        <button
                          key={f.name}
                          onClick={() => setSelections((s) => ({ ...s, fabric: f.name }))}
                          className={`px-3.5 py-2 text-xs border transition-colors ${
                            selections.fabric === f.name
                              ? 'border-secondary bg-secondary text-white'
                              : 'border-border text-ink hover:border-secondary'
                          }`}
                        >
                          {f.name}
                          {f.priceDelta > 0 && (
                            <span className="ml-1.5 opacity-80">(+{formatPrice(f.priceDelta)})</span>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Size */}
                {product.variations?.sizes?.length > 0 && (
                  <div>
                    <p className="text-xs uppercase tracking-wider font-semibold text-secondary mb-2.5">
                      Size & Dimensions
                    </p>
                    <div className="grid grid-cols-1 gap-2">
                      {product.variations.sizes.map((sz) => (
                        <button
                          key={sz.name}
                          onClick={() => setSelections((s) => ({ ...s, size: sz.name }))}
                          className={`flex items-center justify-between px-4 py-2.5 text-xs border transition-colors ${
                            selections.size === sz.name
                              ? 'border-secondary bg-primary font-medium text-secondary'
                              : 'border-border text-ink hover:border-secondary'
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            {selections.size === sz.name && <Check className="w-3.5 h-3.5 text-accent" />}
                            {sz.name}
                          </span>
                          <span className="text-muted">
                            {sz.dims}{' '}
                            {sz.priceDelta !== 0 &&
                              `· ${sz.priceDelta > 0 ? `+${formatPrice(sz.priceDelta)}` : formatPrice(sz.priceDelta)}`}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Quantity & CTAs */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3">
                  <div className="inline-flex items-center border border-border">
                    <button
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="px-3.5 py-3 text-sm hover:bg-primary"
                    >
                      −
                    </button>
                    <span className="px-4 text-sm font-semibold">{quantity}</span>
                    <button
                      onClick={() => setQuantity((q) => q + 1)}
                      className="px-3.5 py-3 text-sm hover:bg-primary"
                    >
                      +
                    </button>
                  </div>

                  <button
                    disabled={!product.inStock && !product.madeToOrder}
                    onClick={() => addToCart(product, quantity, selections, true)}
                    className="btn-primary flex-1 py-3.5 text-xs uppercase tracking-[0.18em]"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    {product.inStock || product.madeToOrder ? 'Add to Bag' : 'Out of Stock'}
                  </button>
                </div>

                <div className="grid grid-cols-12 gap-2.5">
                  <button
                    disabled={!product.inStock && !product.madeToOrder}
                    onClick={handleBuyNow}
                    className="col-span-8 btn-accent py-3 text-xs uppercase tracking-[0.18em]"
                  >
                    Buy Now
                  </button>
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className={`col-span-2 border flex items-center justify-center transition-colors ${
                      isWishlisted
                        ? 'border-rose-500 bg-rose-50 text-rose-600'
                        : 'border-border text-secondary hover:border-secondary'
                    }`}
                    title="Add to Wishlist"
                  >
                    <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
                  </button>
                  <button
                    onClick={() => toggleCompare(product.id)}
                    className={`col-span-2 border flex items-center justify-center transition-colors ${
                      isCompared
                        ? 'border-accent bg-accent text-white'
                        : 'border-border text-secondary hover:border-secondary'
                    }`}
                    title="Compare"
                  >
                    <GitCompare className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Delivery & Lead Time */}
              <div className="bg-primary p-4 space-y-2.5 text-xs text-ink">
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-accent shrink-0" />
                  <span>
                    <strong>Estimated Lead Time:</strong> {product.manufacturingTime}
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Truck className="w-4 h-4 text-accent shrink-0" />
                  <span>Complimentary White-Glove Delivery on orders over $2,000.</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-accent shrink-0" />
                  <span>{product.specs?.warranty} · 30-Day Home Trial.</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Details Tabs: Description / Specifications / Dimensions / Reviews */}
        <div className="mt-16 bg-white border border-border/80">
          <div className="flex flex-wrap border-b border-border">
            {[
              { id: 'description', label: 'Description' },
              { id: 'dimensions', label: 'Dimensions' },
              { id: 'specs', label: 'Specifications' },
              { id: 'reviews', label: `Customer Reviews (${productReviews.length})` },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-4 text-xs uppercase tracking-[0.16em] font-semibold border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-secondary text-secondary'
                    : 'border-transparent text-muted hover:text-secondary'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="p-6 sm:p-10">
            {activeTab === 'description' && (
              <div className="max-w-3xl space-y-4">
                <h3 className="font-serif text-2xl text-secondary">Craftsmanship & Form</h3>
                <p className="text-sm sm:text-base text-ink/85 leading-relaxed">
                  {product.description}
                </p>
                <p className="text-sm text-muted leading-relaxed">
                  Every Nordhavn piece is built to order or finished in small batches to minimize
                  material waste and ensure heirloom structural precision. Need bespoke dimensions?{' '}
                  <Link to="/custom-furniture" className="text-accent underline">
                    Request a custom atelier build
                  </Link>
                  .
                </p>
              </div>
            )}

            {activeTab === 'dimensions' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="space-y-3">
                  <h3 className="font-serif text-2xl text-secondary flex items-center gap-2">
                    <Ruler className="w-5 h-5 text-accent" />
                    Architectural Measurements
                  </h3>
                  {selectedSizeObj && (
                    <p className="text-sm text-accent font-medium">
                      Selected Size: {selectedSizeObj.name} ({selectedSizeObj.dims})
                    </p>
                  )}
                  <dl className="divide-y divide-border/70 text-sm">
                    {Object.entries(product.dimensions || {}).map(([key, val]) => (
                      <div key={key} className="py-3 flex justify-between">
                        <dt className="capitalize text-muted">{key}</dt>
                        <dd className="font-medium text-secondary">{val}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <div className="bg-primary border border-border p-8 text-center">
                  <p className="eyebrow mb-2">Doorway & Clearance Tip</p>
                  <p className="text-sm text-muted leading-relaxed">
                    Please verify hallway turns, stairwell heights, and elevator depth prior to
                    delivery. Our White-Glove team unboxes, assembles, and removes all packaging.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'specs' && (
              <dl className="max-w-2xl divide-y divide-border/70 text-sm">
                {Object.entries(product.specs || {}).map(([key, val]) => (
                  <div key={key} className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <dt className="capitalize font-medium text-secondary">{key}</dt>
                    <dd className="sm:col-span-2 text-muted">{val}</dd>
                  </div>
                ))}
              </dl>
            )}

            {activeTab === 'reviews' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                <div className="lg:col-span-7 space-y-5">
                  {productReviews.length === 0 ? (
                    <p className="text-sm text-muted">
                      No written reviews yet for this piece. Be the first to share your experience!
                    </p>
                  ) : (
                    productReviews.map((rev) => (
                      <div key={rev.id} className="border-b border-border/70 pb-5 last:border-0">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1">
                            {Array.from({ length: rev.rating }).map((_, i) => (
                              <Star key={i} className="w-3.5 h-3.5 fill-accent text-accent" />
                            ))}
                          </div>
                          <span className="text-xs text-muted">{formatDate(rev.date)}</span>
                        </div>
                        <h4 className="font-serif text-lg text-secondary mt-2">{rev.title}</h4>
                        <p className="text-sm text-ink/80 mt-1.5 leading-relaxed">{rev.comment}</p>
                        <p className="text-xs text-muted mt-2">
                          {rev.author} {rev.verified && '· Verified Client'}
                        </p>
                      </div>
                    ))
                  )}
                </div>

                <form
                  onSubmit={handleReviewSubmit}
                  className="lg:col-span-5 bg-primary p-6 border border-border space-y-4 self-start"
                >
                  <h4 className="font-serif text-xl text-secondary">Write a Review</h4>
                  <div>
                    <label className="block text-xs font-medium text-secondary mb-1">Your Name</label>
                    <input
                      type="text"
                      required
                      value={revAuthor}
                      onChange={(e) => setRevAuthor(e.target.value)}
                      className="input-editorial"
                      placeholder="Full name"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-secondary mb-1">Rating</label>
                    <div className="flex gap-1.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          type="button"
                          key={star}
                          onClick={() => setRevRating(star)}
                          className="p-1"
                        >
                          <Star
                            className={`w-5 h-5 ${
                              star <= revRating ? 'fill-accent text-accent' : 'text-border'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-secondary mb-1">Headline</label>
                    <input
                      type="text"
                      value={revTitle}
                      onChange={(e) => setRevTitle(e.target.value)}
                      className="input-editorial"
                      placeholder="Summarize your impression"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-secondary mb-1">Review</label>
                    <textarea
                      rows={3}
                      required
                      value={revComment}
                      onChange={(e) => setRevComment(e.target.value)}
                      className="input-editorial"
                      placeholder="Share details on finish, comfort, and delivery..."
                    />
                  </div>
                  <button type="submit" className="btn-primary w-full text-xs uppercase tracking-widest">
                    Publish Review
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-20">
            <p className="eyebrow mb-2">Complete the Space</p>
            <h2 className="font-serif text-3xl text-secondary mb-8">Related Pieces</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

        {/* Recently Viewed */}
        {recentlyViewedProducts.length > 0 && (
          <div className="mt-20">
            <p className="eyebrow mb-2">Your Browsing History</p>
            <h2 className="font-serif text-3xl text-secondary mb-8">Recently Viewed</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
              {recentlyViewedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Interactive AR Preview Demo Modal */}
      {arModalOpen && (
        <div className="fixed inset-0 z-[95] bg-black/70 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-3xl overflow-hidden shadow-elevated">
            <div className="px-6 py-4 border-b border-border flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-widest bg-accent/15 text-accent px-2 py-0.5 font-semibold">
                  Interactive AR UI Demo
                </span>
                <h3 className="font-serif text-xl text-secondary mt-1">
                  Room Placement Preview — {product.name}
                </h3>
              </div>
              <button onClick={() => setArModalOpen(false)} className="p-1.5 text-muted hover:text-secondary">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative h-96 bg-primary overflow-hidden flex items-center justify-center">
              <SafeImage
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80"
                alt="Demo living room backdrop"
                className="absolute inset-0 w-full h-full object-cover opacity-55"
              />
              <div
                className="relative z-10 w-64 sm:w-80 shadow-elevated border-2 border-white/80 overflow-hidden transition-transform duration-300"
                style={{ transform: `scale(${arScale}) rotate(${arRotate}deg)` }}
              >
                <SafeImage src={product.images[0]} alt={product.name} className="w-full h-48 object-cover" />
                <div className="bg-secondary/90 text-white px-3 py-1.5 text-[11px] flex justify-between">
                  <span>{selections.color || 'Standard'}</span>
                  <span>{product.dimensions?.width} × {product.dimensions?.depth}</span>
                </div>
              </div>
              <p className="absolute bottom-3 left-3 right-3 text-center text-[11px] bg-black/60 text-white py-1.5 px-3">
                Demo Mode: Simulated room placement preview. Real WebXR/ARKit camera tracking requires native device AR.
              </p>
            </div>

            <div className="p-5 bg-primary flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <label className="text-xs font-medium text-secondary flex items-center gap-2">
                  <Maximize2 className="w-3.5 h-3.5 text-accent" />
                  Scale
                  <input
                    type="range"
                    min={0.7}
                    max={1.3}
                    step={0.05}
                    value={arScale}
                    onChange={(e) => setArScale(Number(e.target.value))}
                    className="accent-[#A67C52]"
                  />
                </label>
                <button
                  onClick={() => setArRotate((r) => (r + 15) % 360)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-border text-xs font-medium"
                >
                  <RotateCw className="w-3.5 h-3.5" /> Rotate
                </button>
              </div>
              <button
                onClick={() => {
                  setArScale(1);
                  setArRotate(0);
                }}
                className="text-xs text-accent underline"
              >
                Reset Position
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Product Video Showcase Modal */}
      {videoModalOpen && (
        <div className="fixed inset-0 z-[95] bg-black/75 flex items-center justify-center p-4">
          <div className="bg-secondary text-white w-full max-w-3xl overflow-hidden shadow-elevated">
            <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
              <h3 className="font-serif text-xl text-white">
                Atelier Film — {product.name} ({product.videoDuration})
              </h3>
              <button onClick={() => setVideoModalOpen(false)} className="text-white/70 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="relative aspect-video bg-black flex items-center justify-center">
              <SafeImage
                src={product.videoPoster || product.images[0]}
                alt="Video showcase"
                className="w-full h-full object-cover opacity-50"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                <span className="w-16 h-16 rounded-full bg-accent text-white flex items-center justify-center mb-4">
                  <Play className="w-7 h-7 fill-current ml-1" />
                </span>
                <p className="font-serif text-2xl">Craftsmanship & Material Walkthrough</p>
                <p className="text-xs text-white/75 max-w-md mt-2">
                  Showcasing joinery tolerances, textile weave, and finish reflections for {product.name} (Frontend Demo Video Section).
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

