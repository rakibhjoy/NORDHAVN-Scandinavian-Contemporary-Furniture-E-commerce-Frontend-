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
import { Reveal, LUXURY_EASE } from '../../components/common/MotionPrimitives';
import ShopTheLookSection from '../../components/home/ShopTheLookSection';
import MaterialAtelierSection from '../../components/home/MaterialAtelierSection';
import AmbianceSliderSection from '../../components/home/AmbianceSliderSection';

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
    <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm px-3.5 py-1.5 text-[11px] tracking-widest uppercase">
      <Clock className="w-3.5 h-3.5 text-accent-light" />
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
      {/* 1. Editorial Hero */}
      <section className="relative min-h-[68vh] lg:min-h-[76vh] flex items-center bg-secondary overflow-hidden">
        <SafeImage
          priority
          src={heroBanner?.image}
          alt={heroBanner?.title}
          className="absolute inset-0 w-full h-full object-cover opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-secondary/80 via-secondary/40 to-transparent" />

        <div className="container-editorial relative z-10 py-14 lg:py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: LUXURY_EASE }}
            className="max-w-xl text-white"
          >
            <p className="text-[11px] uppercase tracking-[0.26em] text-accent-light font-semibold mb-3">
              {heroBanner?.eyebrow}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.08]">
              {heroBanner?.title}
            </h1>
            <div className="flex flex-wrap items-center gap-3.5 mt-7">
              <Link
                to={heroBanner?.ctaLink || '/shop'}
                className="bg-white text-secondary px-7 py-3.5 text-xs uppercase tracking-[0.18em] font-semibold hover:bg-accent hover:text-white transition-all duration-300 inline-flex items-center gap-2"
              >
                {heroBanner?.ctaText || 'Explore Collection'}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to={heroBanner?.secondaryCtaLink || '/custom-furniture'}
                className="border border-white/60 text-white px-7 py-3.5 text-xs uppercase tracking-[0.18em] font-medium hover:bg-white hover:text-secondary transition-all duration-300"
              >
                {heroBanner?.secondaryCtaText || 'Custom Atelier'}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Value Pillars Bar */}
      <section className="bg-white border-b border-border">
        <div className="container-editorial py-5 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: Truck, title: 'White-Glove Delivery', sub: 'Free over $2,000' },
            { icon: ShieldCheck, title: '10-Year Warranty', sub: 'FSC European timber' },
            { icon: Sparkles, title: 'Bespoke Sizing', sub: 'Custom fabrics & stains' },
            { icon: Compass, title: 'Design Studio', sub: 'Free 1-on-1 styling' },
          ].map((item) => (
            <div key={item.title} className="flex items-center gap-3">
              <item.icon className="w-4 h-4 text-accent shrink-0" />
              <div>
                <p className="text-xs sm:text-sm font-semibold text-secondary leading-tight">{item.title}</p>
                <p className="text-[11px] text-muted">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Shop by Category */}
      <section className="py-10 lg:py-14">
        <Reveal className="container-editorial">
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <p className="eyebrow mb-1">Departments</p>
              <h2 className="font-serif text-2xl sm:text-4xl text-secondary">Shop by Category</h2>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] font-semibold text-secondary hover:text-accent transition-colors shrink-0"
            >
              All 16 <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
            {categories.slice(0, 8).map((cat) => (
              <Link
                key={cat.id}
                to={`/category/${cat.slug}`}
                className="group relative aspect-[4/4.2] overflow-hidden bg-white border border-border/60"
              >
                <SafeImage
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent flex flex-col justify-end p-4">
                  <h3 className="font-serif text-base sm:text-lg text-white leading-tight">{cat.name}</h3>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {categories.slice(8).map((cat) => (
              <Link
                key={cat.id}
                to={`/category/${cat.slug}`}
                className="px-3.5 py-1.5 bg-white border border-border text-xs font-medium text-secondary hover:border-accent hover:text-accent transition-colors"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Interactive Shop the Look Hotspots */}
      <ShopTheLookSection />

      {/* 3. Featured Collections */}
      <section className="py-10 lg:py-14 bg-primary">
        <Reveal className="container-editorial">
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <p className="eyebrow mb-1">Capsules</p>
              <h2 className="font-serif text-2xl sm:text-4xl text-secondary">Featured Collections</h2>
            </div>
            <Link
              to="/bundles"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] font-semibold text-secondary hover:text-accent"
            >
              Room Bundles <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {collectionsData.map((col) => (
              <Link key={col.id} to={col.link} className="group block bg-white border border-border/70">
                <div className="aspect-[4/4.2] overflow-hidden bg-primary">
                  <SafeImage
                    src={col.image}
                    alt={col.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-4 flex items-center justify-between">
                  <div>
                    <h3 className="font-serif text-xl text-secondary group-hover:text-accent transition-colors">
                      {col.name}
                    </h3>
                    <p className="text-xs text-muted mt-0.5">{col.subtitle}</p>
                  </div>
                  <span className="text-[11px] uppercase tracking-widest text-accent font-medium">
                    {col.count}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 4. Best Sellers / New Arrivals / Trending Switcher */}
      <section className="py-10 lg:py-14 bg-white border-y border-border/70">
        <Reveal className="container-editorial">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="eyebrow mb-1">Curated</p>
              <h2 className="font-serif text-2xl sm:text-4xl text-secondary">
                {activeTab === 'best'
                  ? 'Best Sellers'
                  : activeTab === 'new'
                  ? 'New Arrivals'
                  : 'Trending Now'}
              </h2>
            </div>

            <div className="inline-flex border border-border bg-primary p-1 self-start sm:self-auto">
              {[
                { id: 'best', label: 'Best Sellers' },
                { id: 'new', label: 'New' },
                { id: 'trending', label: 'Trending' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-1.5 text-xs uppercase tracking-wider font-medium transition-colors ${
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

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {tabProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </Reveal>
      </section>

      {/* Tactile Material & Swatch Atelier */}
      <MaterialAtelierSection />

      {/* 5. Dual Promotional Editorial Banners */}
      <section className="py-6">
        <div className="container-editorial grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="relative min-h-[340px] overflow-hidden bg-secondary flex items-end p-7 sm:p-10">
            <SafeImage
              src={promoPrimary?.image}
              alt={promoPrimary?.title}
              className="absolute inset-0 w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-secondary/85 via-secondary/30 to-transparent" />
            <div className="relative z-10 text-white max-w-md space-y-3">
              <FlashSaleCountdown />
              <h3 className="font-serif text-2xl sm:text-3xl text-white leading-tight">
                {promoPrimary?.title}
              </h3>
              <Link
                to={promoPrimary?.ctaLink || '/shop?discount=true'}
                className="inline-flex items-center gap-2 bg-white text-secondary px-5 py-2.5 text-xs uppercase tracking-[0.16em] font-semibold hover:bg-accent hover:text-white transition-colors"
              >
                {promoPrimary?.ctaText} <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="relative min-h-[340px] overflow-hidden bg-secondary flex items-end p-7 sm:p-10">
            <SafeImage
              src={promoSecondary?.image}
              alt={promoSecondary?.title}
              className="absolute inset-0 w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-secondary/85 via-secondary/30 to-transparent" />
            <div className="relative z-10 text-white max-w-md space-y-3">
              <p className="text-[11px] uppercase tracking-[0.22em] text-accent-light font-semibold">
                {promoSecondary?.eyebrow}
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl text-white leading-tight">
                {promoSecondary?.title}
              </h3>
              <Link
                to={promoSecondary?.ctaLink || '/custom-furniture'}
                className="inline-flex items-center gap-2 border border-white text-white px-5 py-2.5 text-xs uppercase tracking-[0.16em] font-semibold hover:bg-white hover:text-secondary transition-colors"
              >
                {promoSecondary?.ctaText} <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Shop by Room */}
      <section className="py-10 lg:py-14">
        <Reveal className="container-editorial">
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <p className="eyebrow mb-1">Spaces</p>
              <h2 className="font-serif text-2xl sm:text-4xl text-secondary">Shop by Room</h2>
            </div>
            <Link
              to="/bundles"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] font-semibold text-accent hover:text-secondary"
            >
              Save 15% on Sets <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {roomsData.map((room, idx) => (
              <Link
                key={room.id}
                to={`/shop?room=${room.id}`}
                className={`group relative overflow-hidden bg-secondary min-h-[240px] ${
                  idx === 0
                    ? 'md:col-span-7 md:min-h-[320px]'
                    : idx === 1
                    ? 'md:col-span-5 md:min-h-[320px]'
                    : 'md:col-span-4 md:min-h-[250px]'
                }`}
              >
                <SafeImage
                  src={room.image}
                  alt={room.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent flex flex-col justify-end p-6 text-white">
                  <h3 className="font-serif text-2xl text-white">{room.title}</h3>
                  <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-accent-light mt-1.5 font-medium">
                    Explore <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Interactive Daylight vs Evening Ambiance Slider */}
      <AmbianceSliderSection />

      {/* 7. Featured Products */}
      <section className="py-10 lg:py-14">
        <Reveal className="container-editorial">
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <p className="eyebrow mb-1">Atelier Icons</p>
              <h2 className="font-serif text-2xl sm:text-4xl text-secondary">Featured Pieces</h2>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] font-semibold text-secondary hover:text-accent"
            >
              View All <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </Reveal>
      </section>

      {/* 8. Interior Inspiration Gallery */}
      <section className="py-10 lg:py-14 bg-white border-t border-border/70">
        <Reveal className="container-editorial">
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <p className="eyebrow mb-1">Lookbook</p>
              <h2 className="font-serif text-2xl sm:text-4xl text-secondary">
                Interior Inspiration
              </h2>
            </div>
            <Link
              to="/consultation"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] font-semibold text-accent hover:text-secondary"
            >
              Book Stylist <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {inspirationGalleryData.map((item) => (
              <Link
                key={item.id}
                to={`/shop?room=${item.room.split(' ')[0]}`}
                className="group relative aspect-[4/4.8] overflow-hidden bg-primary"
              >
                <SafeImage
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex flex-col justify-end p-4">
                  <span className="text-[10px] uppercase tracking-widest text-accent-light">
                    {item.room}
                  </span>
                  <h3 className="font-serif text-base sm:text-lg text-white leading-tight mt-0.5">
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 9. Customer Testimonials */}
      <section className="py-10 lg:py-14 bg-secondary text-white">
        <Reveal className="container-editorial">
          <div className="flex items-end justify-between mb-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-accent-light font-semibold mb-1">
                Reviews
              </p>
              <h2 className="font-serif text-2xl sm:text-4xl text-white">Client Stories</h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {testimonialsData.map((t) => (
              <div
                key={t.id}
                className="bg-white/5 border border-white/10 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex gap-1">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-accent-light text-accent-light" />
                      ))}
                    </div>
                    <Quote className="w-5 h-5 text-accent-light/50" />
                  </div>
                  <p className="text-sm text-white/90 leading-relaxed">"{t.quote}"</p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/10">
                  <p className="font-serif text-base text-white">{t.name}</p>
                  <p className="text-[11px] text-white/60">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 10. Brand Showcase */}
      <section className="py-8 bg-white border-b border-border">
        <div className="container-editorial grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 items-center">
          {brandsData.map((brand) => (
            <Link
              key={brand.id}
              to={`/shop?brand=${encodeURIComponent(brand.name)}`}
              className="text-center py-2.5 px-3 hover:text-accent transition-colors group"
            >
              <p className="font-serif text-base sm:text-lg text-secondary group-hover:text-accent transition-colors">
                {brand.name}
              </p>
              <p className="text-[10px] uppercase tracking-widest text-muted">{brand.origin}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 11. Journal */}
      <section className="py-10 lg:py-14">
        <Reveal className="container-editorial">
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <p className="eyebrow mb-1">Journal</p>
              <h2 className="font-serif text-2xl sm:text-4xl text-secondary">Design Notes</h2>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] font-semibold text-secondary hover:text-accent"
            >
              All Articles <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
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
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-accent font-semibold mb-1.5">
                      {post.category} · {post.readTime}
                    </p>
                    <h3 className="font-serif text-lg sm:text-xl text-secondary group-hover:text-accent transition-colors leading-snug">
                      {post.title}
                    </h3>
                  </div>
                  <p className="text-[11px] text-muted mt-3">
                    {post.author} · {formatDate(post.date)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </Reveal>
      </section>
    </div>
  );
}
