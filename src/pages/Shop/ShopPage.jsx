import React, { useState, useMemo, useEffect } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import {
  SlidersHorizontal,
  Grid,
  List,
  Search,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import ProductCard from '../../components/product/ProductCard';
import { formatPrice } from '../../utils/formatters';

const ITEMS_PER_PAGE = 9;

export default function ShopPage() {
  const { categorySlug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const { products, categories } = useStore();

  const [viewMode, setViewMode] = useState('grid');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Filter states initialized from URL params
  const [selectedCategory, setSelectedCategory] = useState(categorySlug || searchParams.get('category') || '');
  const [selectedRoom, setSelectedRoom] = useState(searchParams.get('room') || '');
  const [selectedBrand, setSelectedBrand] = useState(searchParams.get('brand') || '');
  const [selectedMaterial, setSelectedMaterial] = useState(searchParams.get('material') || '');
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [availability, setAvailability] = useState('all'); // all, in-stock, made-to-order
  const [onlyDiscounted, setOnlyDiscounted] = useState(searchParams.get('discount') === 'true');
  const [maxPrice, setMaxPrice] = useState(4000);
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [sortBy, setSortBy] = useState('popular');
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setSelectedCategory(categorySlug || searchParams.get('category') || '');
    setSelectedRoom(searchParams.get('room') || '');
    setSelectedBrand(searchParams.get('brand') || '');
    setSelectedMaterial(searchParams.get('material') || '');
    setOnlyDiscounted(searchParams.get('discount') === 'true');
    if (searchParams.get('search')) setSearchQuery(searchParams.get('search'));
    setCurrentPage(1);
  }, [categorySlug, searchParams]);

  // Unique filter options derived from catalog
  const allBrands = useMemo(() => [...new Set(products.map((p) => p.brand))], [products]);
  const allMaterials = useMemo(() => {
    const set = new Set();
    products.forEach((p) => p.variations?.materials?.forEach((m) => set.add(m.name)));
    return [...set].slice(0, 12);
  }, [products]);
  const allColors = useMemo(() => {
    const map = new Map();
    products.forEach((p) =>
      p.variations?.colors?.forEach((c) => {
        if (!map.has(c.name)) map.set(c.name, c.hex);
      })
    );
    return [...map.entries()].slice(0, 12);
  }, [products]);
  const allSizes = useMemo(() => {
    const set = new Set();
    products.forEach((p) => p.variations?.sizes?.forEach((s) => set.add(s.name)));
    return [...set].slice(0, 8);
  }, [products]);

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (selectedCategory) {
      list = list.filter((p) => p.category === selectedCategory);
    }
    if (selectedRoom) {
      list = list.filter((p) => p.room.toLowerCase() === selectedRoom.toLowerCase());
    }
    if (selectedBrand) {
      list = list.filter((p) => p.brand === selectedBrand);
    }
    if (selectedMaterial) {
      list = list.filter((p) =>
        p.variations?.materials?.some((m) =>
          m.name.toLowerCase().includes(selectedMaterial.toLowerCase())
        )
      );
    }
    if (selectedColor) {
      list = list.filter((p) =>
        p.variations?.colors?.some((c) => c.name === selectedColor)
      );
    }
    if (selectedSize) {
      list = list.filter((p) =>
        p.variations?.sizes?.some((s) => s.name === selectedSize)
      );
    }
    if (availability === 'in-stock') {
      list = list.filter((p) => p.inStock && !p.madeToOrder);
    } else if (availability === 'made-to-order') {
      list = list.filter((p) => p.madeToOrder);
    }
    if (onlyDiscounted) {
      list = list.filter((p) => p.discountPrice && p.discountPrice < p.price);
    }
    list = list.filter((p) => (p.discountPrice || p.price) <= maxPrice);

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price));
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price));
    } else if (sortBy === 'newest') {
      list.sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival));
    } else {
      list.sort((a, b) => b.reviewCount - a.reviewCount);
    }

    return list;
  }, [
    products,
    selectedCategory,
    selectedRoom,
    selectedBrand,
    selectedMaterial,
    selectedColor,
    selectedSize,
    availability,
    onlyDiscounted,
    maxPrice,
    searchQuery,
    sortBy,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE));
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const activeCategoryObj = categories.find((c) => c.slug === selectedCategory);

  const clearAllFilters = () => {
    setSelectedCategory('');
    setSelectedRoom('');
    setSelectedBrand('');
    setSelectedMaterial('');
    setSelectedColor('');
    setSelectedSize('');
    setAvailability('all');
    setOnlyDiscounted(false);
    setMaxPrice(4000);
    setSearchQuery('');
    setSearchParams({});
    setCurrentPage(1);
  };

  const FilterPanel = () => (
    <div className="space-y-7">
      <div className="flex items-center justify-between pb-3 border-b border-border">
        <h3 className="font-serif text-lg text-secondary">Refine Collection</h3>
        <button
          onClick={clearAllFilters}
          className="text-xs text-accent hover:text-secondary underline"
        >
          Reset All
        </button>
      </div>

      {/* Category */}
      <div>
        <p className="text-xs uppercase tracking-[0.16em] font-semibold text-secondary mb-3">
          Category
        </p>
        <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
          <button
            onClick={() => { setSelectedCategory(''); setCurrentPage(1); }}
            className={`block w-full text-left text-sm py-1 transition-colors ${
              !selectedCategory ? 'text-accent font-semibold' : 'text-muted hover:text-secondary'
            }`}
          >
            All Categories ({products.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => { setSelectedCategory(cat.slug); setCurrentPage(1); }}
              className={`block w-full text-left text-sm py-1 transition-colors ${
                selectedCategory === cat.slug
                  ? 'text-accent font-semibold'
                  : 'text-muted hover:text-secondary'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <p className="text-xs uppercase tracking-[0.16em] font-semibold text-secondary">
            Max Price
          </p>
          <span className="text-xs font-semibold text-accent">{formatPrice(maxPrice)}</span>
        </div>
        <input
          type="range"
          min={300}
          max={4000}
          step={50}
          value={maxPrice}
          onChange={(e) => { setMaxPrice(Number(e.target.value)); setCurrentPage(1); }}
          className="w-full accent-[#A67C52]"
        />
        <div className="flex justify-between text-[11px] text-muted mt-1">
          <span>$300</span>
          <span>$4,000</span>
        </div>
      </div>

      {/* Brand */}
      <div>
        <p className="text-xs uppercase tracking-[0.16em] font-semibold text-secondary mb-3">
          Design House
        </p>
        <div className="space-y-2">
          {allBrands.map((brand) => (
            <label key={brand} className="flex items-center gap-2.5 text-sm text-ink cursor-pointer">
              <input
                type="checkbox"
                checked={selectedBrand === brand}
                onChange={() => {
                  setSelectedBrand(selectedBrand === brand ? '' : brand);
                  setCurrentPage(1);
                }}
                className="accent-[#A67C52]"
              />
              <span>{brand}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Color */}
      <div>
        <p className="text-xs uppercase tracking-[0.16em] font-semibold text-secondary mb-3">
          Color Palette
        </p>
        <div className="flex flex-wrap gap-2">
          {allColors.map(([name, hex]) => (
            <button
              key={name}
              onClick={() => {
                setSelectedColor(selectedColor === name ? '' : name);
                setCurrentPage(1);
              }}
              title={name}
              className={`w-7 h-7 rounded-full border-2 transition-transform ${
                selectedColor === name ? 'border-secondary scale-110' : 'border-black/15'
              }`}
              style={{ backgroundColor: hex }}
            />
          ))}
        </div>
      </div>

      {/* Material */}
      <div>
        <p className="text-xs uppercase tracking-[0.16em] font-semibold text-secondary mb-3">
          Material
        </p>
        <select
          value={selectedMaterial}
          onChange={(e) => { setSelectedMaterial(e.target.value); setCurrentPage(1); }}
          className="input-editorial py-2 text-xs"
        >
          <option value="">All Materials</option>
          {allMaterials.map((mat) => (
            <option key={mat} value={mat}>
              {mat}
            </option>
          ))}
        </select>
      </div>

      {/* Size */}
      <div>
        <p className="text-xs uppercase tracking-[0.16em] font-semibold text-secondary mb-3">
          Size / Configuration
        </p>
        <select
          value={selectedSize}
          onChange={(e) => { setSelectedSize(e.target.value); setCurrentPage(1); }}
          className="input-editorial py-2 text-xs"
        >
          <option value="">All Sizes</option>
          {allSizes.map((sz) => (
            <option key={sz} value={sz}>
              {sz}
            </option>
          ))}
        </select>
      </div>

      {/* Availability & Discount */}
      <div className="space-y-3 pt-2 border-t border-border">
        <p className="text-xs uppercase tracking-[0.16em] font-semibold text-secondary">
          Availability & Offers
        </p>
        <div className="space-y-2 text-sm">
          {[
            { id: 'all', label: 'All Pieces' },
            { id: 'in-stock', label: 'Ready to Ship (In Stock)' },
            { id: 'made-to-order', label: 'Made to Order Atelier' },
          ].map((opt) => (
            <label key={opt.id} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="availability"
                checked={availability === opt.id}
                onChange={() => { setAvailability(opt.id); setCurrentPage(1); }}
                className="accent-[#A67C52]"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>

        <label className="flex items-center gap-2.5 text-sm font-medium text-accent cursor-pointer pt-2">
          <input
            type="checkbox"
            checked={onlyDiscounted}
            onChange={(e) => { setOnlyDiscounted(e.target.checked); setCurrentPage(1); }}
            className="accent-[#A67C52]"
          />
          <span>On Sale / Discounted Only</span>
        </label>
      </div>
    </div>
  );

  return (
    <div className="pb-20">
      {/* Page Banner */}
      <div className="bg-white border-b border-border py-12">
        <div className="container-editorial">
          <div className="flex items-center gap-2 text-xs text-muted mb-3">
            <Link to="/" className="hover:text-secondary">Home</Link>
            <span>/</span>
            <span className="text-secondary">
              {activeCategoryObj ? activeCategoryObj.name : selectedRoom ? `${selectedRoom} Furniture` : 'Shop All'}
            </span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl text-secondary">
            {activeCategoryObj
              ? activeCategoryObj.name
              : selectedRoom
              ? `${selectedRoom} Collection`
              : 'All Furniture'}
          </h1>
          <p className="text-sm sm:text-base text-muted mt-3 max-w-2xl">
            {activeCategoryObj
              ? activeCategoryObj.description
              : 'Explore our complete Scandinavian & contemporary collection. Customize timber finishes, upholstery, and dimensions to suit your home.'}
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container-editorial pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="bg-white border border-border/80 p-6 sticky top-28">
              <FilterPanel />
            </div>
          </aside>

          {/* Catalog Column */}
          <div className="lg:col-span-9">
            {/* Toolbar */}
            <div className="bg-white border border-border/80 p-4 mb-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3 flex-1">
                <button
                  onClick={() => setMobileFiltersOpen(true)}
                  className="lg:hidden inline-flex items-center gap-2 px-3.5 py-2 border border-border text-xs font-medium text-secondary"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  Filters
                </button>

                <div className="relative flex-1 max-w-xs">
                  <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                    placeholder="Filter in catalog..."
                    className="w-full bg-primary border border-border pl-9 pr-3 py-2 text-xs text-secondary focus:border-accent focus:outline-none"
                  />
                </div>

                <span className="text-xs text-muted hidden sm:inline">
                  {filteredProducts.length} {filteredProducts.length === 1 ? 'piece' : 'pieces'}
                </span>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-3">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-primary border border-border px-3 py-2 text-xs text-secondary focus:border-accent focus:outline-none"
                >
                  <option value="popular">Sort: Popularity</option>
                  <option value="newest">Sort: Newest</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>

                <div className="inline-flex border border-border">
                  <button
                    onClick={() => setViewMode('grid')}
                    aria-label="Grid view"
                    className={`p-2 ${viewMode === 'grid' ? 'bg-secondary text-white' : 'text-muted'}`}
                  >
                    <Grid className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    aria-label="List view"
                    className={`p-2 ${viewMode === 'list' ? 'bg-secondary text-white' : 'text-muted'}`}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Active Filter Chips */}
            {(selectedCategory || selectedRoom || selectedBrand || selectedMaterial || selectedColor || onlyDiscounted) && (
              <div className="flex flex-wrap items-center gap-2 mb-6">
                {selectedCategory && (
                  <span className="inline-flex items-center gap-1.5 bg-white border border-border px-3 py-1 text-xs">
                    Category: {activeCategoryObj?.name || selectedCategory}
                    <button onClick={() => setSelectedCategory('')}><X className="w-3 h-3" /></button>
                  </span>
                )}
                {selectedRoom && (
                  <span className="inline-flex items-center gap-1.5 bg-white border border-border px-3 py-1 text-xs">
                    Room: {selectedRoom}
                    <button onClick={() => setSelectedRoom('')}><X className="w-3 h-3" /></button>
                  </span>
                )}
                {selectedBrand && (
                  <span className="inline-flex items-center gap-1.5 bg-white border border-border px-3 py-1 text-xs">
                    Brand: {selectedBrand}
                    <button onClick={() => setSelectedBrand('')}><X className="w-3 h-3" /></button>
                  </span>
                )}
                {selectedMaterial && (
                  <span className="inline-flex items-center gap-1.5 bg-white border border-border px-3 py-1 text-xs">
                    Material: {selectedMaterial}
                    <button onClick={() => setSelectedMaterial('')}><X className="w-3 h-3" /></button>
                  </span>
                )}
                {selectedColor && (
                  <span className="inline-flex items-center gap-1.5 bg-white border border-border px-3 py-1 text-xs">
                    Color: {selectedColor}
                    <button onClick={() => setSelectedColor('')}><X className="w-3 h-3" /></button>
                  </span>
                )}
                {onlyDiscounted && (
                  <span className="inline-flex items-center gap-1.5 bg-accent text-white px-3 py-1 text-xs">
                    On Sale
                    <button onClick={() => setOnlyDiscounted(false)}><X className="w-3 h-3" /></button>
                  </span>
                )}
              </div>
            )}

            {/* Product Results */}
            {paginatedProducts.length === 0 ? (
              <div className="bg-white border border-border p-14 text-center">
                <p className="font-serif text-2xl text-secondary">No furniture matches your filters</p>
                <p className="text-sm text-muted mt-2">
                  Try widening your price range or clearing active filters.
                </p>
                <button onClick={clearAllFilters} className="btn-primary mt-6 text-xs uppercase tracking-widest">
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6'
                    : 'flex flex-col gap-5'
                }
              >
                {paginatedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} view={viewMode} />
                ))}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-12 flex items-center justify-center gap-2">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="p-2.5 border border-border bg-white text-secondary disabled:opacity-40 hover:border-secondary"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(i + 1)}
                    className={`w-10 h-10 text-xs font-medium border transition-colors ${
                      currentPage === i + 1
                        ? 'bg-secondary text-white border-secondary'
                        : 'bg-white text-secondary border-border hover:border-secondary'
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
                <button
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="p-2.5 border border-border bg-white text-secondary disabled:opacity-40 hover:border-secondary"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-[90] lg:hidden flex">
          <div
            onClick={() => setMobileFiltersOpen(false)}
            className="fixed inset-0 bg-black/50"
          />
          <div className="relative z-10 w-[85%] max-w-xs bg-white h-full overflow-y-auto p-6">
            <div className="flex justify-end mb-2">
              <button onClick={() => setMobileFiltersOpen(false)} className="p-1 text-secondary">
                <X className="w-5 h-5" />
              </button>
            </div>
            <FilterPanel />
          </div>
        </div>
      )}
    </div>
  );
}

