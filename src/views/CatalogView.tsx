import { useState, useMemo, useEffect } from 'react';
import { Product } from '../types';
import ProductCard from '../components/ProductCard';
import { Search, SlidersHorizontal, ArrowUpDown, RefreshCw, Heart, Tag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CatalogViewProps {
  products: Product[];
  onViewProduct: (product: Product) => void;
  onQuickView: (product: Product) => void;
  wishlist: string[];
  onToggleWishlist: (product: Product) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function CatalogView({
  products,
  onViewProduct,
  onQuickView,
  wishlist,
  onToggleWishlist,
  searchQuery,
  onSearchChange,
}: CatalogViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [maxPrice, setMaxPrice] = useState<number>(700000);
  const [selectedColor, setSelectedColor] = useState<string>('Semua');
  const [sortBy, setSortBy] = useState<string>('populer');
  const [showOnlyFavs, setShowOnlyFavs] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 8;

  // Sync / Reset pagination when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, maxPrice, selectedColor, sortBy, showOnlyFavs, searchQuery]);

  // Extract all available colors dynamically for filter
  const colorList = useMemo(() => {
    const list = new Set<string>();
    products.forEach(p => {
      p.colors.forEach(c => list.add(c));
    });
    return Array.from(list);
  }, [products]);

  // Apply filters and sorting
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search query constraint
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
      );
    }

    // Category filter
    if (selectedCategory !== 'Semua') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Color filter
    if (selectedColor !== 'Semua') {
      result = result.filter(p => p.colors.includes(selectedColor));
    }

    // Max Price filter
    result = result.filter(p => p.price <= maxPrice);

    // Wishlist-only filter
    if (showOnlyFavs) {
      result = result.filter(p => wishlist.includes(p.id));
    }

    // Sorting
    if (sortBy === 'termurah') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'termahal') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'top-rated') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'populer') {
      // Prioritize isPopular items
      result.sort((a, b) => (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0));
    }

    return result;
  }, [products, selectedCategory, maxPrice, selectedColor, sortBy, showOnlyFavs, searchQuery, wishlist]);

  // Pagination bounds
  const paginatedProducts = useMemo(() => {
    const startIdx = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(startIdx, startIdx + itemsPerPage);
  }, [filteredProducts, currentPage]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / itemsPerPage));

  const formatIDR = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleResetFilters = () => {
    setSelectedCategory('Semua');
    setMaxPrice(700000);
    setSelectedColor('Semua');
    setSortBy('populer');
    setShowOnlyFavs(false);
    onSearchChange('');
  };

  // Pre-determined Categories
  const categories = ['Semua', 'Gamis', 'Dress', 'Tunik', 'Set Outfit', 'Hijab', 'Aksesoris'];

  return (
    <div id="catalog-view" className="max-w-7xl mx-auto px-4 md:px-8 py-20 mt-16 font-sans">
      
      {/* Title banner */}
      <div className="bg-brand-cream/20 dark:bg-zinc-900 border border-brand-cream/35 dark:border-zinc-800 rounded-3xl p-6 md:p-10 mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold dark:text-white">Koleksi Fashion Muslimah</h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 font-light mt-1.5 leading-relaxed">
            Pilihan gamis, dress, tunik, hijab syar'i dan aksesoris berkelas premium.
          </p>
        </div>
        
        {/* Real-time search inside Catalog */}
        <div className="relative w-full md:max-w-xs shrink-0 select-none">
          <input
            id="catalog-search-input"
            type="text"
            placeholder="Cari dress, brokat, pashmina..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full text-xs px-10 py-3 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 focus:border-brand-gold rounded-xl dark:text-white"
          />
          <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-3.5" />
          {searchQuery && (
            <button
              id="btn-clear-catalog-search"
              onClick={() => onSearchChange('')}
              className="absolute right-3.5 top-3.5 text-xs text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 cursor-pointer"
            >
              Ulang
            </button>
          )}
        </div>
      </div>

      {/* Main Core Catalog Layout */}
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Left Side: Parameters Panel */}
        <div className="w-full lg:w-1/4 shrink-0 font-sans">
          <div className="p-6 bg-white dark:bg-zinc-900 rounded-2xl border border-brand-cream/15 dark:border-zinc-800 space-y-7 sticky top-28">
            <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3">
              <span className="text-xs font-bold uppercase tracking-wider dark:text-white flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-brand-gold" />
                Filter Seleksi
              </span>
              <button
                id="btn-catalog-reset"
                onClick={handleResetFilters}
                className="text-[10px] text-zinc-400 hover:text-brand-gold font-semibold flex items-center gap-1 cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" />
                Reset Semua
              </button>
            </div>

            {/* Wishlist filter (Favorit Saya) */}
            <div>
              <span className="text-[10px] uppercase tracking-wider text-zinc-400 font-semibold mb-2 block">Daftar Minat</span>
              <button
                id="btn-toggle-favs-filter"
                onClick={() => setShowOnlyFavs(!showOnlyFavs)}
                className={`w-full flex items-center justify-between text-xs px-3.5 py-2.5 rounded-xl border transition-colors cursor-pointer ${
                  showOnlyFavs
                    ? 'bg-rose-50 border-rose-200 dark:bg-rose-950/10 dark:border-rose-900/40 text-rose-600'
                    : 'bg-zinc-50 border-zinc-100 dark:bg-zinc-850 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Heart className={`w-4 h-4 ${showOnlyFavs ? 'fill-rose-600 text-rose-600' : 'text-zinc-400'}`} />
                  <span>Hanya Favorit Saya</span>
                </div>
                {wishlist.length > 0 && <span className="font-mono text-[10px] font-bold bg-white dark:bg-zinc-850 px-2 py-0.5 rounded-full border dark:border-zinc-700">{wishlist.length}</span>}
              </button>
            </div>

            {/* Category selection */}
            <div>
              <span className="text-[10px] uppercase tracking-wider text-zinc-400 font-semibold mb-2.5 block">Kategori Hijab & Busana</span>
              <div className="flex flex-col gap-1.5">
                {categories.map((cat) => {
                  const isSelected = selectedCategory === cat;
                  return (
                    <button
                      id={`btn-category-select-${cat.toLowerCase().replace(/\s+/g, '-')}`}
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`text-xs text-left w-full px-3.5 py-2 rounded-xl transition-all cursor-pointer flex justify-between items-center ${
                        isSelected
                          ? 'bg-brand-cream/30 dark:bg-zinc-800 text-brand-gold-dark font-medium'
                          : 'hover:bg-zinc-50 dark:hover:bg-zinc-850 text-zinc-600 dark:text-zinc-300'
                      }`}
                    >
                      <span className="font-sans text-xs">{cat}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Price filter (Silder) */}
            <div>
              <span className="text-[10px] uppercase tracking-wider text-zinc-400 font-semibold mb-2.5 block">BATAS HARGA MAKSIMAL</span>
              <div className="space-y-2">
                <input
                  id="catalog-price-slider"
                  type="range"
                  min="80000"
                  max="700000"
                  step="10000"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-brand-gold h-1.5 bg-zinc-200 dark:bg-zinc-800 rounded-lg cursor-pointer"
                />
                <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 font-semibold">
                  <span>Rp 80.000</span>
                  <span className="text-brand-gold font-bold">{formatIDR(maxPrice)}</span>
                </div>
              </div>
            </div>

            {/* Color swatches filter */}
            <div>
              <span className="text-[10px] uppercase tracking-wider text-[#A9875A] font-semibold mb-2.5 block">PILIHAN WARNA</span>
              <div className="flex flex-wrap gap-2">
                <button
                  id="color-filter-semua"
                  onClick={() => setSelectedColor('Semua')}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-medium border cursor-pointer ${
                    selectedColor === 'Semua'
                      ? 'bg-brand-gold text-white border-brand-gold'
                      : 'bg-white text-zinc-600 border-zinc-200 dark:bg-[#222] dark:text-zinc-300 dark:border-zinc-800 hover:border-brand-gold'
                  }`}
                >
                  Semua
                </button>
                {colorList.map((color) => {
                  const isSelected = selectedColor === color;
                  return (
                    <button
                      id={`color-filter-${color.toLowerCase().replace(/\s+/g, '-')}`}
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-3 py-1.5 rounded-lg text-[10px] font-medium border cursor-pointer transition-all ${
                        isSelected
                          ? 'bg-brand-cream/40 dark:bg-brand-gold/20 text-brand-gold-dark border-brand-gold font-semibold'
                          : 'bg-white text-zinc-500 border-zinc-200 dark:bg-zinc-900 dark:text-zinc-400 dark:border-zinc-800 hover:border-brand-gold'
                      }`}
                    >
                      {color}
                    </button>
                  );
                })}
              </div>
            </div>

          </div>
        </div>

        {/* Right Side: Product Grid */}
        <div className="w-full lg:w-3/4">
          {/* Grid control bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-850 py-3.5 px-5 rounded-2xl text-xs">
            <span className="text-zinc-500 dark:text-zinc-400">
              Menampilkan <span className="font-semibold text-brand-dark dark:text-white font-mono">{filteredProducts.length}</span> produk mode wanita muslimah
            </span>

            {/* Sorting controls */}
            <div className="flex items-center gap-2 select-none">
              <span className="text-zinc-400 uppercase text-[10px] tracking-wider font-semibold flex items-center gap-1">
                <ArrowUpDown className="w-3.5 h-3.5 text-zinc-400" /> Urutan:
              </span>
              <select
                id="catalog-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 py-1.5 px-3 rounded-lg text-xs font-medium dark:text-white"
              >
                <option value="populer">Terpopuler</option>
                <option value="termurah">Harga: Terendah ke Tinggi</option>
                <option value="termahal">Harga: Tertinggi ke Rendah</option>
                <option value="top-rated">Rating Tertinggi</option>
              </select>
            </div>
          </div>

          {/* Catalog grid renderer */}
          <AnimatePresence mode="popLayout">
            {paginatedProducts.length > 0 ? (
              <motion.div
                layout
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {paginatedProducts.map((prod) => (
                  <div key={prod.id} className="h-full">
                    <ProductCard
                      product={prod}
                      onViewDetails={onViewProduct}
                      onQuickView={onQuickView}
                      isWishlisted={wishlist.includes(prod.id)}
                      onToggleWishlist={onToggleWishlist}
                    />
                  </div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white dark:bg-zinc-900 p-12 text-center rounded-3xl border border-dashed border-zinc-200 dark:border-zinc-800"
              >
                <SlidersHorizontal className="w-12 h-12 text-zinc-300 dark:text-zinc-700 mx-auto mb-4" />
                <h3 className="text-base font-serif font-bold mb-1.5 block dark:text-white">Produk Tidak Ditemukan</h3>
                <p className="text-xs text-zinc-500 font-light max-w-sm mx-auto mb-6">
                  Maaf ukhti, kami tidak menemukan busana muslimah yang cocok dengan kriteria filter pilihan Anda saat ini.
                </p>
                <button
                  id="btn-reset-catalog-notfound"
                  onClick={handleResetFilters}
                  className="px-6 py-2.5 bg-brand-gold hover:bg-brand-gold-dark text-white rounded-xl text-xs font-semibold uppercase tracking-wider cursor-pointer transition-colors"
                >
                  Setel Ulang Filter
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Catalog Pagination bar */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-12 py-4">
              {Array.from({ length: totalPages }, (_, idx) => {
                const pageNum = idx + 1;
                const isActive = currentPage === pageNum;
                return (
                  <button
                    id={`btn-page-${pageNum}`}
                    key={pageNum}
                    onClick={() => {
                      setCurrentPage(pageNum);
                      window.scrollTo({ top: 300, behavior: 'smooth' });
                    }}
                    className={`w-9 h-9 flex items-center justify-center rounded-xl text-xs font-semibold cursor-pointer border transition-colors ${
                      isActive
                        ? 'bg-brand-gold text-white border-brand-gold'
                        : 'bg-white border-zinc-200 dark:bg-zinc-900 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-brand-gold'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
            </div>
          )}

        </div>
      </div>

    </div>
  );
}
