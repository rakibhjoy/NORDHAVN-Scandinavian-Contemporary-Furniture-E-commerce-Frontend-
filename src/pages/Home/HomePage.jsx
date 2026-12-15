import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Star,
  Truck,
  ShieldCheck,
  Sparkles,
  Compass,
  Clock,
  Quote,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { roomsData } from '../../data/categories';
import { brandsData } from '../../data/brands';
import { collectionsData, inspirationGalleryData, testimonialsData } from '../../data/banners';
import ProductCard from '../../components/product/ProductCard';
import SafeImage from '../../components/common/SafeImage';
import { formatDate } from '../../utils/formatters';

function FlashSaleCountdown() {
  const [timeLeft, setTimeLeft] = useState({ hrs: 14, mins: 38, secs: 42 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.secs > 0) return { ...prev, secs: prev.secs - 1 };
        if (prev.mins > 0) return { ...prev, mins: prev.mins - 1, secs: 59 };
        if (prev.hrs > 0) return { hrs: prev.hrs - 1, mins: 59, secs: 59 };
        return { hrs: 23, mins: 59, secs: 59 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const pad = (n) => String(n).padStart(2, '0');

  return (
    <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm px-4 py-2 text-xs tracking-widest uppercase">
      <Clock className="w-3.5 h-3.5 text-accent-light" />
      <span>Ends in</span>
      <span className="font-mono font-semibold text-white">
        {pad(timeLeft.hrs)}h : {pad(timeLeft.mins)}m : {pad(timeLeft.secs)}s
      </span>
    </div>
  );
}

export default function HomePage() {
  const { products, categories, banners, blogPosts } = useStore();
  const [activeTab, setActiveTab] = useState('best');

  const heroBanner = banners.find((b) => b.slot === 'hero' && b.active) || banners[0];
  const promoPrimary = banners.find((b) => b.slot === 'promo-primary' && b.active) || banners[1];
  const promoSecondary = banners.find((b) => b.slot === 'promo-secondary' && b.active) || banners[2];

  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4);
  const newArrivals = products.filter((p) => p.isNewArrival).slice(0, 4);
  const trendingFurniture = products.filter((p) => p.isTrending).slice(0, 4);
  const featuredProducts = products.filter((p) => p.isFeatured).slice(0, 8);

  const tabProducts =
    activeTab === 'best' ? bestSellers : activeTab === 'new' ? newArrivals : trendingFurniture;

  return (
    <div className="overflow-x-hidden">
      {/* 1. Editorial Hero Section */}
      <section className="relative min-h-[78vh] lg:min-h-[86vh] flex items-center bg-secondary overflow-hidden">
        <SafeImage
          src={heroBanner?.image}
          alt={heroBanner?.title}
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-secondary/85 via-secondary/45 to-transparent" />

        <div className="container-editorial relative z-10 py-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl text-white"
          >
            <p className="text-[11px] uppercase tracking-[0.28em] text-accent-light font-semibold mb-4">
              {heroBanner?.eyebrow}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.1] font-medium">
              {heroBanner?.title}
            </h1>
            <p className="text-base sm:text-lg text-white/85 mt-6 leading-relaxed max-w-xl font-light">
              {heroBanner?.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-4 mt-9">
              <Link
                to={heroBanner?.ctaLink || '/shop'}
                className="bg-white text-secondary px-8 py-4 text-xs uppercase tracking-[0.2em] font-semibold hover:bg-accent hover:text-white transition-all duration-300 inline-flex items-center gap-2.5"
              >
                {heroBanner?.ctaText || 'Explore Collection'}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to={heroBanner?.secondaryCtaLink || '/custom-furniture'}
                className="border border-white/60 text-white px-8 py-4 text-xs uppercase tracking-[0.2em] font-medium hover:bg-white hover:text-secondary transition-all duration-300"
              >
                {heroBanner?.secondaryCtaText || 'Custom Atelier'}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Value Pillars Bar */}
      <section className="bg-white border-b border-border">
        <div className="container-editorial py-7 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Truck, title: 'White-Glove Delivery', sub: 'Free on orders over $2,000' },
            { icon: ShieldCheck, title: '10-Year Craft Warranty', sub: 'FSC-certified European timber' },
            { icon: Sparkles, title: 'Bespoke Customization', sub: 'Fabrics, stains & dimensions' },
            { icon: Compass, title: 'Design Consultation', sub: 'Complimentary 1-on-1 studio session' },
          ].map((item) => (
            <div key={item.title} className="flex items-start gap-3.5">
              <item.icon className="w-5 h-5 text-accent shrink-0 mt-0.5" />
              <div>
                <p className="text-xs sm:text-sm font-semibold text-secondary">{item.title}</p>
                <p className="text-xs text-muted mt-0.5">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Shop by Category */}
      <section className="py-16 lg:py-24">
        <div className="container-editorial">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="eyebrow mb-2">Curated Departments</p>
              <h2 className="font-serif text-3xl sm:text-4xl text-secondary">Shop by Category</h2>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-secondary hover:text-accent transition-colors"
            >
              Browse All 16 Categories <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {categories.slice(0, 8).map((cat) => (
              <Link
                key={cat.id}
                to={`/category/${cat.slug}`}
                className="group relative aspect-[4/4.6] overflow-hidden bg-white border border-border/60"
              >
                <SafeImage
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent flex flex-col justify-end p-5">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-white/75">
                    {cat.room}
                  </span>
                  <h3 className="font-serif text-lg sm:text-xl text-white mt-0.5">{cat.name}</h3>
                </div>
              </Link>
            ))}
          </div>

          {/* Compact pill links for remaining categories */}
          <div className="mt-6 flex flex-wrap gap-2.5">
            {categories.slice(8).map((cat) => (
              <Link
                key={cat.id}
                to={`/category/${cat.slug}`}
                className="px-4 py-2 bg-white border border-border text-xs font-medium text-secondary hover:border-accent hover:text-accent transition-colors"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Collections */}
      <section className="py-16 lg:py-24 bg-white border-y border-border/70">
        <div className="container-editorial">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="eyebrow mb-2">Signature Capsules</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-secondary">Featured Collections</h2>
            <p className="text-sm text-muted mt-3">
              Material-driven stories uniting oiled European oak, honed stone, and serene Japanese-Scandinavian joinery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {collectionsData.map((col) => (
              <Link key={col.id} to={col.link} className="group block">
                <div className="aspect-[4/5] overflow-hidden bg-primary mb-4">
                  <SafeImage
                    src={col.image}
                    alt={col.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-serif text-2xl text-secondary group-hover:text-accent transition-colors">
                      {col.name}
                    </h3>
                    <p className="text-sm text-muted mt-1">{col.subtitle}</p>
                  </div>
                  <span className="text-xs uppercase tracking-widest text-accent font-medium">
                    {col.count}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Best Sellers / New Arrivals / Trending Switcher */}
      <section className="py-16 lg:py-24">
        <div className="container-editorial">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="eyebrow mb-2">Curated Selection</p>
              <h2 className="font-serif text-3xl sm:text-4xl text-secondary">
                {activeTab === 'best'
                  ? 'Best Sellers'
                  : activeTab === 'new'
                  ? 'New Arrivals'
                  : 'Trending Furniture'}
              </h2>
            </div>

            <div className="inline-flex border border-border bg-white p-1 self-start md:self-auto">
              {[
                { id: 'best', label: 'Best Sellers' },
                { id: 'new', label: 'New Arrivals' },
                { id: 'trending', label: 'Trending' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 sm:px-5 py-2 text-xs uppercase tracking-wider font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'bg-secondary text-white'
                      : 'text-muted hover:text-secondary'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {tabProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Dual Promotional Editorial Banners + Flash Sale Countdown */}
      <section className="py-8">
        <div className="container-editorial grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="relative min-h-[420px] overflow-hidden bg-secondary flex items-end p-8 sm:p-12">
            <SafeImage
              src={promoPrimary?.image}
              alt={promoPrimary?.title}
              className="absolute inset-0 w-full h-full object-cover opacity-75"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/35 to-transparent" />
            <div className="relative z-10 text-white max-w-md space-y-4">
              <FlashSaleCountdown />
              <p className="text-[11px] uppercase tracking-[0.22em] text-accent-light font-semibold">
                {promoPrimary?.eyebrow}
              </p>
              <h3 className="font-serif text-3xl text-white leading-tight">{promoPrimary?.title}</h3>
              <p className="text-sm text-white/80">{promoPrimary?.subtitle}</p>
              <Link
                to={promoPrimary?.ctaLink || '/shop?discount=true'}
                className="inline-flex items-center gap-2 bg-white text-secondary px-6 py-3 text-xs uppercase tracking-[0.18em] font-semibold hover:bg-accent hover:text-white transition-colors"
              >
                {promoPrimary?.ctaText} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="relative min-h-[420px] overflow-hidden bg-secondary flex items-end p-8 sm:p-12">
            <SafeImage
              src={promoSecondary?.image}
              alt={promoSecondary?.title}
              className="absolute inset-0 w-full h-full object-cover opacity-75"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/35 to-transparent" />
            <div className="relative z-10 text-white max-w-md space-y-4">
              <p className="text-[11px] uppercase tracking-[0.22em] text-accent-light font-semibold">
                {promoSecondary?.eyebrow}
              </p>
              <h3 className="font-serif text-3xl text-white leading-tight">
                {promoSecondary?.title}
              </h3>
              <p className="text-sm text-white/80">{promoSecondary?.subtitle}</p>
              <Link
                to={promoSecondary?.ctaLink || '/custom-furniture'}
                className="inline-flex items-center gap-2 border border-white text-white px-6 py-3 text-xs uppercase tracking-[0.18em] font-semibold hover:bg-white hover:text-secondary transition-colors"
              >
                {promoSecondary?.ctaText} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Shop by Room */}
      <section className="py-16 lg:py-24">
        <div className="container-editorial">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="eyebrow mb-2">Spatial Harmony</p>
              <h2 className="font-serif text-3xl sm:text-4xl text-secondary">Shop by Room</h2>
            </div>
            <Link
              to="/bundles"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-accent hover:text-secondary transition-colors"
            >
              Save up to 15% with Room Bundles <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {roomsData.map((room, idx) => (
              <Link
                key={room.id}
                to={`/shop?room=${room.id}`}
                className={`group relative overflow-hidden bg-secondary min-h-[280px] ${
                  idx === 0
                    ? 'md:col-span-7 md:min-h-[380px]'
                    : idx === 1
                    ? 'md:col-span-5 md:min-h-[380px]'
                    : 'md:col-span-4 md:min-h-[300px]'
                }`}
              >
                <SafeImage
                  src={room.image}
                  alt={room.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent flex flex-col justify-end p-6 sm:p-8 text-white">
                  <h3 className="font-serif text-2xl sm:text-3xl text-white">{room.title}</h3>
                  <p className="text-xs sm:text-sm text-white/80 mt-1">{room.subtitle}</p>
                  <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-accent-light mt-3 font-medium">
                    Explore Space <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Featured Products */}
      <section className="py-16 lg:py-24 bg-white border-y border-border/70">
        <div className="container-editorial">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="eyebrow mb-2">Atelier Icons</p>
              <h2 className="font-serif text-3xl sm:text-4xl text-secondary">Featured Products</h2>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-secondary hover:text-accent transition-colors"
            >
              View Full Catalog <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. Interior Inspiration Gallery */}
      <section className="py-16 lg:py-24">
        <div className="container-editorial">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="eyebrow mb-2">Architectural Lookbook</p>
              <h2 className="font-serif text-3xl sm:text-4xl text-secondary">
                Interior Inspiration Gallery
              </h2>
            </div>
            <Link
              to="/consultation"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-accent hover:text-secondary transition-colors"
            >
              Book a Stylist <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {inspirationGalleryData.map((item) => (
              <Link
                key={item.id}
                to={`/shop?room=${item.room.split(' ')[0]}`}
                className="group bg-white border border-border/70 overflow-hidden"
              >
                <div className="aspect-[4/5] overflow-hidden bg-primary">
                  <SafeImage
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-accent">{item.room}</p>
                  <h3 className="font-serif text-lg text-secondary mt-1">{item.title}</h3>
                  <p className="text-xs text-muted mt-1">Styled by {item.designer}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Customer Testimonials */}
      <section className="py-16 lg:py-24 bg-secondary text-white">
        <div className="container-editorial">
          <div className="text-center max-w-xl mx-auto mb-12">
            <p className="text-[11px] uppercase tracking-[0.22em] text-accent-light font-semibold mb-2">
              Client Stories
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-white">
              Trusted by Architects & Homeowners
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {testimonialsData.map((t) => (
              <div
                key={t.id}
                className="bg-white/5 border border-white/10 p-7 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <Quote className="w-7 h-7 text-accent-light/60 mb-4" />
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-accent-light text-accent-light" />
                    ))}
                  </div>
                  <p className="text-sm sm:text-base text-white/90 leading-relaxed font-light">
                    "{t.quote}"
                  </p>
                </div>
                <div className="mt-6 pt-5 border-t border-white/10">
                  <p className="font-serif text-lg text-white">{t.name}</p>
                  <p className="text-xs text-white/60">{t.role}</p>
                  <p className="text-[11px] text-accent-light mt-1">Purchased: {t.product}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Brand Showcase */}
      <section className="py-14 bg-white border-b border-border">
        <div className="container-editorial">
          <p className="eyebrow text-center mb-8">Crafted by Leading Design Houses</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 items-center">
            {brandsData.map((brand) => (
              <Link
                key={brand.id}
                to={`/shop?brand=${encodeURIComponent(brand.name)}`}
                className="text-center p-4 border border-transparent hover:border-border transition-colors group"
              >
                <p className="font-serif text-lg text-secondary group-hover:text-accent transition-colors">
                  {brand.name}
                </p>
                <p className="text-[10px] uppercase tracking-widest text-muted mt-1">
                  {brand.origin}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Furniture Design Blog */}
      <section className="py-16 lg:py-24">
        <div className="container-editorial">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="eyebrow mb-2">The Journal</p>
              <h2 className="font-serif text-3xl sm:text-4xl text-secondary">
                Interior Design & Craft Notes
              </h2>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-secondary hover:text-accent transition-colors"
            >
              Read All Articles <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {blogPosts.slice(0, 3).map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.slug}`}
                className="group bg-white border border-border/70 overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden bg-primary">
                  <SafeImage
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 text-[11px] uppercase tracking-wider text-accent font-medium mb-2">
                      <span>{post.category}</span>
                      <span className="text-border">·</span>
                      <span className="text-muted">{post.readTime}</span>
                    </div>
                    <h3 className="font-serif text-xl text-secondary group-hover:text-accent transition-colors leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-sm text-muted mt-2.5 line-clamp-2">{post.excerpt}</p>
                  </div>
                  <p className="text-xs text-muted mt-5 pt-4 border-t border-border/60">
                    By {post.author} · {formatDate(post.date)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

