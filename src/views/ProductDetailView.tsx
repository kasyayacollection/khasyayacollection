import React, { useState } from 'react';
import { Product, CartItem } from '../types';
import { Star, Check, ShoppingCart, Heart, ArrowLeft, Truck, Package, MessageCircle, AlertTriangle } from 'lucide-react';
import { motion } from 'motion/react';

interface ProductDetailViewProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (item: CartItem) => void;
  onBuyNow: (item: CartItem) => void;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  products: Product[]; // Used for related products
  onViewProduct: (product: Product) => void;
}

export default function ProductDetailView({
  product,
  onBack,
  onAddToCart,
  onBuyNow,
  isWishlisted,
  onToggleWishlist,
  products,
  onViewProduct,
}: ProductDetailViewProps) {
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'One Size');
  const [quantity, setQuantity] = useState(1);
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  
  // Image zoom state coordinates
  const [zoomStyle, setZoomStyle] = useState({ display: 'none', backgroundPosition: '0% 0%' });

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

  // Find related products (same category, exclude current)
  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.pageX - window.scrollX - left) / width) * 100;
    const y = ((e.pageY - window.scrollY - top) / height) * 100;
    setZoomStyle({
      display: 'block',
      backgroundPosition: `${x}% ${y}%`,
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({ display: 'none', backgroundPosition: '0% 0%' });
  };

  const handleQuantityChange = (type: 'inc' | 'dec') => {
    if (type === 'inc') {
      if (quantity < product.stock) setQuantity(prev => prev + 1);
    } else {
      if (quantity > 1) setQuantity(prev => prev - 1);
    }
  };

  const handleAddCartAction = () => {
    const item: CartItem = {
      product,
      selectedColor,
      selectedSize,
      quantity,
    };
    onAddToCart(item);
    setShowSuccessToast(true);
    setTimeout(() => {
      setShowSuccessToast(false);
    }, 3000);
  };

  const handleBuyNowAction = () => {
    const item: CartItem = {
      product,
      selectedColor,
      selectedSize,
      quantity,
    };
    onBuyNow(item);
  };

  return (
    <div id="product-detail-view" className="max-w-7xl mx-auto px-4 md:px-8 py-20 mt-16 font-sans">
      
      {/* Return Catalog Link */}
      <button
        id="btn-back-to-catalog"
        onClick={onBack}
        className="flex items-center gap-2 text-xs font-semibold text-zinc-500 hover:text-brand-gold mb-8 cursor-pointer select-none"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Kembali ke Katalog</span>
      </button>

      {/* Main Core View Area */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-start">
        
        {/* Left Column: Photo Gallery & Zoom Box */}
        <div className="flex flex-col gap-4">
          
          {/* Active Main Viewport with Premium Zoom Capability */}
          <div 
            className="w-full aspect-[3/4] rounded-3xl overflow-hidden bg-zinc-100 relative max-h-[500px]"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            {/* Main Picture */}
            <img
              src={product.images[activeImgIdx]}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />

            {/* Magnifier zoom portal */}
            <div
              id="img-zoom-portal"
              style={{
                ...zoomStyle,
                backgroundImage: `url(${product.images[activeImgIdx]})`,
              }}
              className="absolute inset-0 bg-no-repeat pointer-events-none scale-100 border border-brand-cream"
            />

            {/* Float discount marker */}
            {discountPercent > 0 && (
              <span className="absolute top-4 left-4 bg-rose-600 text-[#FBF9F6] font-semibold text-[10px] px-3 py-1 rounded-full uppercase tracking-wider">
                HEMAT {discountPercent}%
              </span>
            )}
          </div>

          {/* Alternative Thumbnails Strip */}
          {product.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto py-1">
              {product.images.map((img, idx) => {
                const isActive = activeImgIdx === idx;
                return (
                  <button
                    id={`btn-thumb-select-${idx}`}
                    key={idx}
                    onClick={() => setActiveImgIdx(idx)}
                    className={`w-20 h-20 shrink-0 aspect-square rounded-xl overflow-hidden bg-zinc-100 border cursor-pointer select-none transition-all ${
                      isActive ? 'border-brand-gold ring-1 ring-brand-gold' : 'border-zinc-200'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} Thumbnail ${idx + 1}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                  </button>
                );
              })}
            </div>
          )}

        </div>

        {/* Right Column: Spec Buying Settings Form */}
        <div className="flex flex-col gap-6">
          
          {/* Category, Rating */}
          <div className="flex items-center gap-3 text-xs select-none">
            <span className="text-brand-gold font-bold uppercase tracking-widest">{product.category}</span>
            <span className="text-zinc-300 dark:text-zinc-700">•</span>
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span className="text-zinc-800 dark:text-zinc-200 font-semibold font-mono">{product.rating} ({product.reviewCount} ulasan)</span>
            </div>
          </div>

          {/* Main Name */}
          <h1 className="font-serif text-2xl lg:text-3xl font-bold text-brand-dark dark:text-white leading-tight">
            {product.name}
          </h1>

          {/* Pricing Row */}
          <div className="flex items-baseline gap-4 py-2 border-y border-zinc-100 dark:border-zinc-850">
            <span className="text-2xl font-serif font-semibold text-brand-gold">
              {formatIDR(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-zinc-400 dark:text-zinc-500 line-through text-xs font-light">
                {formatIDR(product.originalPrice)}
              </span>
            )}
          </div>

          {/* Product Description */}
          <p className="text-xs text-zinc-650 dark:text-zinc-350 leading-relaxed font-light">
            {product.description}
          </p>

          {/* Fabric characteristics specs block */}
          <div className="bg-brand-cream/15 dark:bg-zinc-900 border border-brand-cream/35 dark:border-zinc-800 p-4.5 rounded-2xl">
            <h4 className="text-xs font-semibold text-brand-gold-dark dark:text-[#DCC7AA] mb-1.5 uppercase tracking-wider">Karakteristik Seri Bahan</h4>
            <span className="text-xs text-zinc-500 dark:text-zinc-400 font-sans font-light leading-relaxed block">{product.material}</span>
          </div>

          {/* Buying Options (Colors, Sizes, Quantity Selector) */}
          <div className="space-y-4.5 pt-2">
            
            {/* Color Swatches picker */}
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-400 block mb-2">Pilihan Warna: {selectedColor}</span>
              <div className="flex gap-2">
                {product.colors.map((color) => {
                  const isColorSelected = selectedColor === color;
                  return (
                    <button
                      id={`detail-color-picker-${color.toLowerCase().replace(/\s+/g, '-')}`}
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-3.5 py-1.5 text-xs font-medium rounded-lg border transition-all cursor-pointer ${
                        isColorSelected
                          ? 'bg-brand-gold text-white border-brand-gold'
                          : 'bg-white text-zinc-600 border-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:border-zinc-700 hover:border-brand-gold'
                      }`}
                    >
                      {color}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size selector */}
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-400 block mb-2">Pilih Ukuran: {selectedSize}</span>
              <div className="flex gap-2 flex-wrap">
                {product.sizes.map((size) => {
                  const isSizeSelected = selectedSize === size;
                  return (
                    <button
                      id={`detail-size-picker-${size.toLowerCase().replace(/\s+/g, '-')}`}
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[44px] py-1.5 text-xs font-semibold rounded-lg border transition-all cursor-pointer text-center ${
                        isSizeSelected
                          ? 'bg-brand-gold text-white border-brand-gold'
                          : 'bg-white text-zinc-600 border-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:border-zinc-700 hover:border-brand-gold'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
              <span className="text-[10px] text-zinc-400 font-light mt-1.5 block">Standard fit: S (LD 90cm), M (LD 95cm), L (LD 100cm), XL (LD 105cm). Panjang gamis 140cm-142cm.</span>
            </div>

            {/* Quantity selection & Stock Status */}
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-400 block mb-2">Jumlah Pesanan Dan Stok</span>
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-zinc-200 dark:border-zinc-700 rounded-xl overflow-hidden bg-white dark:bg-zinc-800">
                  <button
                    id="btn-qty-dec"
                    onClick={() => handleQuantityChange('dec')}
                    className="px-3.5 py-2.5 text-xs font-semibold text-zinc-500 hover:bg-zinc-50 dark:hover:bg-zinc-700 hover:text-[#C8A97E] transition-colors cursor-pointer select-none"
                  >
                    -
                  </button>
                  <span className="px-5 text-xs font-mono font-semibold text-zinc-800 dark:text-white select-none">
                    {quantity}
                  </span>
                  <button
                    id="btn-qty-inc"
                    onClick={() => handleQuantityChange('inc')}
                    className="px-3.5 py-2.5 text-xs font-semibold text-zinc-500 hover:bg-zinc-50 dark:hover:bg-zinc-700 hover:text-[#C8A97E] transition-colors cursor-pointer select-none"
                  >
                    +
                  </button>
                </div>

                {/* Stock warning status */}
                <div>
                  {product.stock <= 10 ? (
                    <div className="flex items-center gap-1.5 text-amber-600 font-semibold text-xs">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      <span>Sisa {product.stock} item edisi terbatas!</span>
                    </div>
                  ) : (
                    <span className="text-zinc-400 text-xs">Stok tersedia: {product.stock} item</span>
                  )}
                </div>
              </div>
            </div>

          </div>

          {/* Core Checkout Buttons panel */}
          <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-zinc-100 dark:border-zinc-850">
            <button
              id="btn-add-to-cart"
              onClick={handleAddCartAction}
              className="px-6 py-4 bg-brand-cream/35 dark:bg-zinc-800 border border-brand-gold/30 hover:bg-brand-gold hover:text-white dark:hover:bg-brand-gold text-brand-gold-dark dark:text-brand-cream hover:border-brand-gold rounded-xl text-xs font-semibold uppercase tracking-wider flex-1 flex items-center justify-center gap-2 cursor-pointer transition-all duration-300"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>Sematkan Ke Keranjang</span>
            </button>
            <button
              id="btn-buy-now"
              onClick={handleBuyNowAction}
              className="px-6 py-4 bg-brand-gold hover:bg-brand-gold-dark text-white rounded-xl text-xs font-semibold uppercase tracking-wider flex-1 flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-md hover:shadow-lg"
            >
              Beli Sekarang Langsung
            </button>
            <button
              id="btn-wishlist-toggle-detail"
              onClick={() => onToggleWishlist(product)}
              className="px-4 py-4 bg-white hover:bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-750 text-zinc-400 hover:text-rose-600 rounded-xl cursor-pointer transition-all flex items-center justify-center shrink-0"
              title={isWishlisted ? "Simpan di Favorit" : "Simpan di Favorit"}
            >
              <Heart className={`w-4.5 h-4.5 ${isWishlisted ? 'fill-rose-600 text-rose-600' : 'text-zinc-400'}`} />
            </button>
          </div>

          {/* Delivery & Security information tags */}
          <div className="grid grid-cols-2 gap-4 pt-4 text-[10px] text-zinc-400 font-sans leading-relaxed select-none border-t border-zinc-100 dark:border-zinc-850">
            <div className="flex gap-2 items-center">
              <Truck className="w-4 h-4 text-brand-gold shrink-0" />
              <span>Kemasan VVIP Dus & bubble premium wrap rapi</span>
            </div>
            <div className="flex gap-2 items-center">
              <Package className="w-4 h-4 text-brand-gold shrink-0" />
              <span>Full Barcode label tag & Label butik resmi</span>
            </div>
          </div>

          {/* Bulleted checklist specification */}
          <div className="pt-2">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#C8A97E] block mb-2.5">SPESIFIKASI CUTTING & DESIGN</span>
            <ul className="flex flex-col gap-1.5">
              {product.details.map((detail, idx) => (
                <li key={idx} className="flex gap-2 items-start text-xs text-zinc-650 dark:text-zinc-400">
                  <Check className="w-3.5 h-3.5 text-brand-gold mt-0.5 shrink-0" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

      </div>

      {/* Customer Reviews Section */}
      <section className="mt-20 border-t border-zinc-100 dark:border-zinc-850 pt-16">
        <h3 className="font-serif text-xl md:text-2xl font-bold dark:text-white mb-8 border-b border-zinc-150 dark:border-zinc-800 pb-3">Ulasan Pembeli Resmi ({product.reviews.length})</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {product.reviews.map((rev) => (
            <div key={rev.id} className="bg-white dark:bg-zinc-900 border border-brand-cream/15 dark:border-zinc-800/80 p-6 rounded-2xl">
              <div className="flex justify-between items-start mb-3.5 flex-wrap gap-2">
                <div>
                  <h4 className="text-xs font-semibold dark:text-white block">{rev.user}</h4>
                  <span className="text-[10px] text-zinc-400 block mt-0.5">{rev.date}</span>
                </div>
                {/* star ratings */}
                <div className="flex">
                  {Array.from({ length: 5 }, (_, idx) => (
                    <Star key={idx} className={`w-3.5 h-3.5 ${idx < Math.round(rev.rating) ? 'fill-amber-400 text-amber-400' : 'text-zinc-200 dark:text-zinc-700'}`} />
                  ))}
                </div>
              </div>
              <p className="text-xs text-zinc-650 dark:text-zinc-300 font-light font-sans !leading-relaxed">
                {rev.comment}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <section className="mt-24">
          <div className="text-left mb-10">
            <span className="text-xs uppercase font-bold tracking-widest text-[#C8A97E]">Mungkin Ukhti Suka</span>
            <h3 className="font-serif text-xl md:text-2xl font-bold dark:text-white mt-1">Saran Seri Busana Terkait</h3>
            <div className="h-0.5 w-16 bg-brand-gold mt-3" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {relatedProducts.map((prod) => (
              <div 
                key={prod.id}
                onClick={() => {
                  onViewProduct(prod);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="bg-white dark:bg-zinc-900 border border-brand-cream/20 dark:border-zinc-800 rounded-2xl overflow-hidden p-4 flex flex-col group h-full cursor-pointer hover:shadow-lg transition-all"
              >
                <div className="aspect-[3/4] rounded-xl overflow-hidden bg-zinc-100 mb-3.5">
                  <img src={prod.images[0]} alt={prod.name} referrerPolicy="no-referrer" className="w-full h-full object-cover object-top transition" />
                </div>
                <span className="text-[10px] text-brand-gold font-bold uppercase tracking-widest mb-1">{prod.category}</span>
                <h4 className="text-xs font-semibold mb-2 line-clamp-1 dark:text-white group-hover:text-brand-gold transition-colors">{prod.name}</h4>
                <p className="text-[#C8A97E] text-xs font-semibold font-mono mt-auto">{formatIDR(prod.price)}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Success feedback toast */}
      <div className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-50 bg-brand-dark border-brand-gold border px-6 py-3.5 rounded-full text-white text-xs flex items-center gap-3 shadow-2xl transition-all duration-300 ${
        showSuccessToast ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
      }`}>
        <ShoppingCart className="w-4 h-4 text-brand-gold animate-bounce" />
        <span>Busana berhasil disematkan di keranjang belanja! Syukran Ukhti. ✨</span>
      </div>

    </div>
  );
}
