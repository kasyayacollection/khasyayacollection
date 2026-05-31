import { X, Star, Sparkles, Check, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product } from '../types';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onViewDetails: (product: Product) => void;
}

export default function QuickViewModal({ product, onClose, onViewDetails }: QuickViewModalProps) {
  if (!product) return null;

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
    <AnimatePresence>
      <div 
        id="quickview-overlay"
        className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 backdrop-blur-sm bg-black/50"
        onClick={onClose}
      >
        <motion.div
          id="quickview-container"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="bg-white dark:bg-zinc-900 w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl border border-brand-cream/30 dark:border-zinc-800 flex flex-col md:flex-row relative"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Trigger Icon */}
          <button
            id="btn-close-quickview"
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 bg-brand-light/90 dark:bg-zinc-800/90 text-zinc-600 dark:text-zinc-300 hover:text-rose-600 rounded-full transition-colors cursor-pointer"
            aria-label="Tutup jendela"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left Column: Image Area */}
          <div className="w-full md:w-1/2 aspect-[4/5] md:aspect-auto bg-zinc-50 relative">
            <img
              src={product.images[0]}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
            {discountPercent > 0 && (
              <span className="absolute top-4 left-4 bg-rose-600 text-white font-semibold text-[10px] px-3 py-1 rounded-full uppercase tracking-wider">
                PROMO DISKON
              </span>
            )}
          </div>

          {/* Right Column: Spec / Text Area */}
          <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-between font-sans">
            <div>
              {/* Category, Rating */}
              <div className="flex items-center gap-3.5 mb-2 flex-wrap text-xs font-semibold text-zinc-400">
                <span className="text-brand-gold uppercase tracking-wider font-bold">{product.category}</span>
                <span>•</span>
                <div className="flex items-center gap-1.5">
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  <span className="text-zinc-800 dark:text-zinc-200 font-mono">{product.rating} ({product.reviewCount} ulasan)</span>
                </div>
              </div>

              {/* Title */}
              <h2 className="font-serif text-xl md:text-2xl font-bold mb-3 text-brand-dark dark:text-white leading-tight">
                {product.name}
              </h2>

              {/* Pricing Grid */}
              <div className="flex items-baseline gap-3 mb-5">
                <span className="text-xl font-bold text-brand-gold">
                  {formatIDR(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-zinc-400 dark:text-zinc-500 line-through text-xs font-light">
                    {formatIDR(product.originalPrice)}
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed font-light mb-4 text-justify line-clamp-4">
                {product.description}
              </p>

              {/* Fabric Specs Summary */}
              <div className="bg-brand-cream/15 dark:bg-zinc-800/40 p-4 rounded-xl border border-brand-cream/30 dark:border-zinc-700/30 mb-6">
                <div className="flex items-center gap-2 mb-1.5 text-xs font-semibold text-brand-gold-dark dark:text-[#DCC7AA]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Karakteristik & Spesifikasi Seri Bahan</span>
                </div>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-300 leading-relaxed font-light font-sans">
                  {product.material}
                </p>
              </div>

              {/* Key Features bullet checkmarks */}
              <ul className="flex flex-col gap-1.5 mb-6">
                {product.details.slice(0, 2).map((detail, idx) => (
                  <li key={idx} className="flex gap-2 items-start text-xs text-zinc-600 dark:text-zinc-400">
                    <Check className="w-3.5 h-3.5 text-brand-gold mt-0.5 shrink-0" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA Option Trigger */}
            <div className="flex gap-3 mt-auto">
              <button
                id="btn-quickview-details"
                onClick={() => {
                  onViewDetails(product);
                  onClose();
                }}
                className="w-full py-3.5 bg-brand-dark dark:bg-brand-gold hover:bg-brand-gold-dark dark:hover:bg-brand-gold-dark text-brand-cream dark:text-white rounded-xl text-xs font-medium cursor-pointer transition-all duration-300 flex items-center justify-center gap-2"
              >
                <span>Pilih Ukuran, Warna & Pesan</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
