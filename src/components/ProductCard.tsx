import { useState } from 'react';
import { motion } from 'motion/react';
import { Heart, Star, Eye } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
  onQuickView: (product: Product) => void;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
}

export default function ProductCard({
  product,
  onViewDetails,
  onQuickView,
  isWishlisted,
  onToggleWishlist,
}: ProductCardProps) {
  const [currentImageIdx, setCurrentImageIdx] = useState(0);

  // Formatting utility inside template to format IDR perfectly
  const formatIDR = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <motion.div
      layout
      transition={{ duration: 0.3 }}
      className="bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-brand-cream/20 dark:border-zinc-800 transition-all duration-300 flex flex-col group h-full relative"
    >
      {/* Photo Gallery & Badge Container */}
      <div 
        className="relative overflow-hidden aspect-[3/4] bg-zinc-100 cursor-pointer"
        onClick={() => onViewDetails(product)}
        onMouseEnter={() => product.images.length > 1 && setCurrentImageIdx(1)}
        onMouseLeave={() => setCurrentImageIdx(0)}
      >
        {/* Main Product Image */}
        <img
          src={product.images[currentImageIdx]}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Badges Overlay */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 pointer-events-none">
          {product.isPopular && (
            <span className="text-[10px] uppercase tracking-wider bg-brand-dark dark:bg-brand-gold text-[#FBF9F6] font-semibold px-2.5 py-1 rounded-full shadow-sm text-center">
              BEST SELLER
            </span>
          )}
          {product.isNew && (
            <span className="text-[10px] uppercase tracking-wider bg-brand-gold text-[#FBF9F6] font-semibold px-2.5 py-1 rounded-full shadow-sm text-center">
              BARU
            </span>
          )}
          {discountPercent > 0 && (
            <span className="text-[10px] uppercase tracking-wider bg-rose-600 text-white font-semibold px-2.5 py-1 rounded-full shadow-sm text-center">
              HEMAT {discountPercent}%
            </span>
          )}
        </div>

        {/* Hover Controls Overlay */}
        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2.5 z-10">
          <motion.button
            id={`btn-product-quickview-${product.id}`}
            title="Lihat Cepat"
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-3 bg-white dark:bg-zinc-800 hover:bg-brand-gold dark:hover:bg-brand-gold text-brand-dark dark:text-zinc-100 hover:text-white dark:hover:text-white rounded-full shadow-lg cursor-pointer transition-colors"
          >
            <Eye className="w-4 h-4" />
          </motion.button>
        </div>
      </div>

      {/* Floating Wishlist Heart */}
      <button
        id={`btn-product-wishlist-${product.id}`}
        title={isWishlisted ? "Hapus dari Favorit" : "Simpan Ke Favorit"}
        onClick={(e) => {
          e.stopPropagation();
          onToggleWishlist(product);
        }}
        className="absolute top-3 right-3 z-20 p-2 bg-white/90 dark:bg-zinc-800/95 shadow-md hover:shadow-lg hover:bg-white dark:hover:bg-zinc-800 text-zinc-400 hover:text-rose-600 dark:hover:text-rose-400 rounded-full cursor-pointer transition-all duration-200"
      >
        <Heart 
          className={`w-4.5 h-4.5 transition-transform duration-300 ${
            isWishlisted ? 'fill-rose-600 text-rose-600 scale-110' : 'text-zinc-400'
          }`} 
        />
      </button>

      {/* Product Content Details */}
      <div className="p-4 flex flex-col flex-1">
        {/* Category & Star Rating row */}
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[10px] uppercase tracking-widest text-[#C8A97E] dark:text-[#DCC7AA] font-semibold">
            {product.category}
          </span>
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
            <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 font-semibold">{product.rating}</span>
          </div>
        </div>

        {/* Product Title */}
        <h3 
          className="text-sm font-medium text-brand-dark dark:text-zinc-100 font-sans hover:text-[#C8A97E] dark:hover:text-[#DCC7AA] cursor-pointer transition-colors line-clamp-2 leading-snug flex-1 mb-2.5"
          onClick={() => onViewDetails(product)}
        >
          {product.name}
        </h3>

        {/* Price and Stock row */}
        <div className="flex items-baseline flex-wrap gap-x-2 gap-y-0.5 mb-3.5">
          <span className="text-[#C8A97E] font-semibold text-sm">
            {formatIDR(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-zinc-400 dark:text-zinc-500 line-through text-xs font-light">
              {formatIDR(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Add to Cart Quick Action */}
        <button
          id={`btn-product-add-cart-${product.id}`}
          onClick={() => onViewDetails(product)}
          className="w-full py-2.5 bg-brand-light dark:bg-zinc-800 hover:bg-brand-gold hover:text-white dark:hover:bg-brand-gold text-brand-gold-dark dark:text-brand-cream border border-brand-gold/20 dark:border-zinc-700 hover:border-brand-gold mt-auto rounded-xl text-xs font-medium cursor-pointer transition-all duration-300 text-center"
        >
          Pilih Opsi & Pesan
        </button>
      </div>
    </motion.div>
  );
}
