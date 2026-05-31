import { Product, Voucher } from '../types';
import { Sparkles, ArrowRight, Truck, CheckCircle2, RotateCcw, Heart, Star, Instagram, Copy, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { HERO_BANNER_SRC, VOUCHERS } from '../data';
import { useState } from 'react';

interface HomeViewProps {
  products: Product[];
  onNavigate: (view: string) => void;
  onViewProduct: (product: Product) => void;
  onQuickView: (product: Product) => void;
  wishlist: string[];
  onToggleWishlist: (product: Product) => void;
}

export default function HomeView({
  products,
  onNavigate,
  onViewProduct,
  onQuickView,
  wishlist,
  onToggleWishlist,
}: HomeViewProps) {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // Filter 4 Best Sellers and 4 New Products
  const bestSellers = products.filter(p => p.isPopular).slice(0, 4);
  const newProducts = products.filter(p => p.isNew).slice(0, 4);

  const formatIDR = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleCopyVoucher = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => {
      setCopiedCode(null);
    }, 2500);
  };

  const categoryList = [
    { name: 'Gamis', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&auto=format&fit=crop&q=80', count: '4 Item' },
    { name: 'Dress', image: 'https://images.unsplash.com/photo-1608748036192-36c927f8a379?w=500&auto=format&fit=crop&q=80', count: '3 Item' },
    { name: 'Tunik', image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500&auto=format&fit=crop&q=80', count: '2 Item' },
    { name: 'Set Outfit', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&auto=format&fit=crop&q=80', count: '2 Item' },
    { name: 'Hijab', image: 'https://images.unsplash.com/photo-1621416894569-0f39ed31d247?w=500&auto=format&fit=crop&q=80', count: '2 Item' },
    { name: 'Aksesoris', image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=500&auto=format&fit=crop&q=80', count: '2 Item' },
  ];

  return (
    <div id="home-view" className="bg-[#FBF9F6] dark:bg-zinc-950 text-brand-dark dark:text-zinc-100 font-sans mt-16 md:mt-20">
      
      {/* Hero Banner Section */}
      <section className="relative overflow-hidden min-h-[550px] lg:min-h-[640px] flex items-center bg-brand-cream/35 dark:bg-zinc-900/45">
        {/* Background visual graphics */}
        <div className="absolute inset-0 z-0">
          <img
            src={HERO_BANNER_SRC}
            alt="Muslimah Fashion Hero"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center lg:object-right filter brightness-95 opacity-90 dark:brightness-75"
          />
          {/* Ambient shading vignette */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#FBF9F6] via-[#FBF9F6]/85 to-transparent dark:from-zinc-950 dark:via-zinc-950/80 max-w-2xl" />
        </div>

        {/* Hero Copy */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 w-full py-16">
          <div className="max-w-xl text-left">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.7 }}
              className="flex items-center gap-2 bg-brand-gold/15 text-brand-gold-dark dark:border-brand-gold/30 border border-brand-gold/10 px-3.5 py-1.5 rounded-full w-fit mb-6 text-xs uppercase tracking-widest font-semibold"
            >
              <Sparkles className="w-3.5 h-3.5 text-brand-gold shrink-0" />
              <span>Syar'i Moderen & Premium Wear</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-serif text-3xl md:text-5xl font-semibold tracking-tight text-brand-dark dark:text-brand-cream leading-tight mb-4"
            >
              Temukan Pesona Eleganmu Bersama Khasyaya Collection
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-sm md:text-base text-zinc-600 dark:text-zinc-300 font-light leading-relaxed mb-8"
            >
              Koleksi fashion muslimah modern untuk menemani setiap momen istimewa. Diproses dengan serat benang impor terlembut untuk kenyamanan ibadah dan aktivitas elegan Ukhti harian.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button
                id="hero-btn-shop"
                onClick={() => onNavigate('catalog')}
                className="px-8 py-3.5 bg-brand-gold hover:bg-brand-gold-dark text-white rounded-xl text-xs uppercase font-medium tracking-widest text-center cursor-pointer transition-colors flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
              >
                <span>Belanja Sekarang</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                id="hero-btn-about"
                onClick={() => onNavigate('about')}
                className="px-8 py-3.5 bg-white dark:bg-zinc-800 border border-brand-gold/20 hover:border-brand-gold hover:bg-brand-cream/10 rounded-xl text-xs uppercase font-medium tracking-widest text-center cursor-pointer text-brand-gold-dark dark:text-brand-cream transition-colors"
              >
                Lihat Koleksi
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Brand Key Highlights Section */}
      <section className="bg-white dark:bg-zinc-900 border-y border-zinc-100 dark:border-zinc-800 py-10">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 sm:grid-cols-3 gap-8 justify-items-center">
          <div className="flex gap-4 items-center">
            <div className="p-3 bg-brand-cream/30 dark:bg-zinc-800 rounded-full text-brand-gold-dark">
              <Truck className="w-5 h-5 shrink-0" />
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider block dark:text-white">Pengiriman Kilat</h4>
              <p className="text-[11px] text-zinc-400 dark:text-zinc-500 font-light">Seluruh Indonesia & Fast Respond Packing</p>
            </div>
          </div>
          <div className="flex gap-4 items-center">
            <div className="p-3 bg-brand-cream/30 dark:bg-zinc-800 rounded-full text-brand-gold-dark">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider block dark:text-white">Halal & Syar'i Safe</h4>
              <p className="text-[11px] text-zinc-400 dark:text-zinc-500 font-light">Desain longgar lebar menepis lekuk tubuh</p>
            </div>
          </div>
          <div className="flex gap-4 items-center">
            <div className="p-3 bg-brand-cream/30 dark:bg-zinc-800 rounded-full text-brand-gold-dark">
              <RotateCcw className="w-5 h-5 shrink-0" />
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider block dark:text-white">Garansi Tukar Ukuran</h4>
              <p className="text-[11px] text-zinc-400 dark:text-zinc-500 font-light">Garansi kepuasan 7 Hari tukar model</p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-20">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-xs uppercase font-bold tracking-widest text-brand-gold-dark dark:text-brand-cream block mb-2">Khasyaya Curated</span>
          <h2 className="font-serif text-2xl md:text-3xl font-semibold dark:text-white mb-3">Eksplorasi Kategori Mode</h2>
          <div className="h-0.5 w-16 bg-brand-gold mx-auto mb-4" />
          <p className="text-xs text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
            Paduan pesona feminin klasik dan syar’i murni dirangkum dalam aneka jajaran koleksi yang elegan.
          </p>
        </div>

        {/* Grid categories item */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categoryList.map((cat, idx) => (
            <motion.div
              layout
              key={idx}
              whileHover={{ y: -6 }}
              onClick={() => onNavigate('catalog')} // Catalog will receive filter
              className="bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden p-3.5 border border-brand-cream/2
               dark:border-zinc-800 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col items-center cursor-pointer group"
            >
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden mb-3 aspect-square border border-brand-cream/50 relative">
                <img
                  src={cat.image}
                  alt={cat.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <h4 className="text-xs font-semibold font-sans text-brand-dark dark:text-zinc-100 group-hover:text-brand-gold transition-colors">
                {cat.name}
              </h4>
              <span className="text-[10px] text-zinc-400 mt-0.5">{cat.count}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Popular Products Showcase (Produk Terlaris) */}
      <section className="bg-brand-cream/5 dark:bg-zinc-900/10 py-20 border-y border-zinc-100 dark:border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col sm:flex-row items-center sm:items-end justify-between mb-12 gap-4">
            <div className="text-center sm:text-left">
              <span className="text-xs uppercase font-bold tracking-widest text-brand-gold-dark dark:text-[#DCC7AA] block mb-2">Paling Diminati</span>
              <h2 className="font-serif text-2xl md:text-3xl font-semibold dark:text-white">Produk Terlaris Minggu Ini</h2>
              <div className="h-0.5 w-16 bg-brand-gold mt-3 sm:mx-0 mx-auto" />
            </div>
            <button
              id="view-all-popular"
              onClick={() => onNavigate('catalog')}
              className="flex items-center gap-1.5 text-xs font-semibold text-brand-gold-dark hover:text-brand-gold transition-colors hover:underline cursor-pointer"
            >
              <span>Lihat Semua Koleksi</span>
              <ArrowRight className="w-4 h-4 animate-pulse" />
            </button>
          </div>

          {/* Product Cards Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {bestSellers.map((prod) => (
              <div key={prod.id} className="h-full">
                {/* Simplified product cards layout */}
                <div 
                  onClick={() => onViewProduct(prod)}
                  className="bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-brand-cream/20 dark:border-zinc-800 transition-all duration-300 flex flex-col h-full group relative cursor-pointer"
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-zinc-100">
                    <img 
                      src={prod.images[0]} 
                      alt={prod.name} 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
                      <span className="text-[10px] bg-brand-dark text-white font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider">
                        BEST SELLER
                      </span>
                    </div>
                  </div>
                  <div className="p-4 flex flex-col flex-1">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[10px] text-brand-gold uppercase tracking-widest font-semibold">{prod.category}</span>
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                        <span className="text-[11px] text-zinc-500 dark:text-zinc-400 font-mono font-semibold">{prod.rating}</span>
                      </div>
                    </div>
                    <h3 className="text-sm font-medium mb-2.5 text-zinc-900 dark:text-white group-hover:text-brand-gold line-clamp-1 transition-colors">{prod.name}</h3>
                    <p className="text-[#C8A97E] text-sm font-semibold mb-3.5 mt-auto">{formatIDR(prod.price)}</p>
                    
                    <button
                      id={`btn-home-popular-view-${prod.id}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onViewProduct(prod);
                      }}
                      className="w-full py-2 bg-brand-light dark:bg-zinc-800 hover:bg-brand-gold hover:text-white dark:hover:bg-brand-gold text-brand-gold-dark dark:text-brand-cream border border-brand-gold/15 dark:border-zinc-700 rounded-xl text-xs font-semibold cursor-pointer transition-all duration-300"
                    >
                      Beli / Pilih Detail
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Copiable Promo Codes banner */}
      <section className="relative overflow-hidden py-16 bg-brand-cream/30 dark:bg-zinc-900">
        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
          <div className="bg-white dark:bg-zinc-950 p-6 md:p-10 rounded-3xl border border-brand-gold/15 dark:border-zinc-800 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="max-w-xl text-center lg:text-left">
              <span className="text-xs uppercase font-bold tracking-widest text-brand-gold-dark dark:text-brand-cream">Hemat Berkah</span>
              <h3 className="font-serif text-2xl md:text-3xl font-semibold mt-1 mb-2.5 dark:text-white">Klaim Kode Voucher Eksklusif Ukhti</h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
                Salin kode kupon khusus ini saat menyelesaikan transaksi untuk klaim potongan harga istimewa langsung di keranjang belanja.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-5 w-full lg:w-auto">
              {VOUCHERS.map((voucher) => (
                <div key={voucher.code} className="bg-brand-light dark:bg-zinc-900 p-4 rounded-2xl border border-dashed border-brand-gold/30 flex items-center justify-between gap-6 flex-1 min-w-[260px]">
                  <div>
                    <span className="text-[10px] font-semibold text-zinc-400 dark:text-zinc-500 tracking-wider block">KODE KUPON</span>
                    <h4 className="font-mono text-sm font-bold text-brand-dark dark:text-white tracking-wider mt-0.5">{voucher.code}</h4>
                    <p className="text-[10px] text-zinc-500 dark:text-zinc-400 mt-1">{voucher.description}</p>
                  </div>
                  <button
                    id={`btn-copy-voucher-${voucher.code}`}
                    onClick={() => handleCopyVoucher(voucher.code)}
                    className="p-3 bg-brand-gold/10 hover:bg-brand-gold text-brand-gold-dark hover:text-white rounded-xl cursor-pointer transition-colors"
                    title="Salin Kode Voucher"
                  >
                    {copiedCode === voucher.code ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals Section (Produk Terbaru) */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-20">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-xs uppercase font-bold tracking-widest text-brand-gold-dark dark:text-[#DCC7AA] block mb-2">Edisi Terbatas</span>
          <h2 className="font-serif text-2xl md:text-3xl font-semibold dark:text-white">Rilis Terbaru Koleksi Butik</h2>
          <div className="h-0.5 w-16 bg-brand-gold mx-auto mt-3" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {newProducts.map((prod) => (
            <div key={prod.id} className="h-full">
              <div 
                onClick={() => onViewProduct(prod)}
                className="bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-brand-cream/20 dark:border-zinc-800 transition-all duration-300 flex flex-col h-full group relative cursor-pointer"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-zinc-100">
                  <img 
                    src={prod.images[0]} 
                    alt={prod.name} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
                    <span className="text-[10px] bg-brand-gold text-[#FBF9F6] font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider">
                      BARU
                    </span>
                  </div>
                </div>
                <div className="p-4 flex flex-col flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[10px] text-brand-gold uppercase tracking-widest font-semibold">{prod.category}</span>
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                      <span className="text-[11px] text-zinc-500 dark:text-zinc-400 font-mono font-semibold">{prod.rating}</span>
                    </div>
                  </div>
                  <h3 className="text-sm font-medium mb-2.5 text-zinc-900 dark:text-white group-hover:text-brand-gold line-clamp-1 transition-colors">{prod.name}</h3>
                  <p className="text-[#C8A97E] text-sm font-semibold mb-3.5 mt-auto">{formatIDR(prod.price)}</p>
                  
                  <button
                    id={`btn-home-new-view-${prod.id}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onViewProduct(prod);
                    }}
                    className="w-full py-2 bg-brand-light dark:bg-zinc-800 hover:bg-brand-gold hover:text-white dark:hover:bg-brand-gold text-brand-gold-dark dark:text-brand-cream border border-brand-gold/15 dark:border-zinc-700 rounded-xl text-xs font-semibold cursor-pointer transition-all duration-300"
                  >
                    Beli / Pilih Detail
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Premium Customer Testimonials Section */}
      <section className="bg-brand-dark text-white py-20 overflow-hidden relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(200,169,126,0.12),transparent_40%)]" />
        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-xs uppercase font-bold tracking-widest text-brand-gold font-mono block mb-2">Suara Pelanggan VVIP</span>
            <h2 className="font-serif text-2xl md:text-3xl font-semibold text-brand-cream">Kisah Kepuasan Para Ukhti</h2>
            <div className="h-0.5 w-16 bg-brand-gold mx-auto mt-3" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm leading-relaxed">
            
            {/* Review 1 */}
            <div className="bg-zinc-900/60 p-7 rounded-3xl border border-zinc-800 flex flex-col justify-between hover:border-brand-gold/30 transition-all duration-300">
              <p className="text-zinc-300 font-light italic text-xs leading-relaxed mb-6">
                "Baru pertama kali nemu gamis berbahan Mulberry silk seadem ini. Kilau satinnya doff elegan, ga mencolok sama sekali. Dipakai melangkah anggun banget, jahitannya sangat rapat setara butik ternama di butik mall besar."
              </p>
              <div className="flex items-center gap-3 border-t border-zinc-800 pt-4 mt-auto">
                <div className="w-10 h-10 bg-brand-gold text-brand-dark rounded-full font-bold font-serif flex items-center justify-center">
                  FA
                </div>
                <div>
                  <h4 className="font-semibold text-brand-cream text-xs">Fatimah Az-Zahra</h4>
                  <span className="text-[10px] text-zinc-500 font-light block">Verified Buyer • Jakarta</span>
                </div>
              </div>
            </div>

            {/* Review 2 */}
            <div className="bg-zinc-900/60 p-7 rounded-3xl border border-zinc-800 flex flex-col justify-between hover:border-brand-gold/30 transition-all duration-300">
              <p className="text-zinc-300 font-light italic text-xs leading-relaxed mb-6">
                "Abaya Ameera black gold-nya bener-bener jadi primadona pas Idul Fitri kemarin. Benang bordir emas softgold handmade-nya rapi sekali tidak ada serat lepas. Teman pengajian kompak pada tanya beli di butik mana!"
              </p>
              <div className="flex items-center gap-3 border-t border-zinc-800 pt-4 mt-auto">
                <div className="w-10 h-10 bg-brand-gold text-brand-dark rounded-full font-bold font-serif flex items-center justify-center">
                  A
                </div>
                <div>
                  <h4 className="font-semibold text-brand-cream text-xs">Aisyah Medina</h4>
                  <span className="text-[10px] text-zinc-500 font-light block">Verified Buyer • Bandung</span>
                </div>
              </div>
            </div>

            {/* Review 3 */}
            <div className="bg-zinc-900/60 p-7 rounded-3xl border border-zinc-800 flex flex-col justify-between hover:border-brand-gold/30 transition-all duration-300">
              <p className="text-zinc-300 font-light italic text-xs leading-relaxed mb-6">
                "Kopel Set Marwa ini temen setia pas traveling kemarin. Praktis gausah setrika, crinkle naturalnya estetik bgt. Saku lebar celananya muat HP & paspor aman. Pelayanan WhatsApp Cs-nya ramah syar’i bgt."
              </p>
              <div className="flex items-center gap-3 border-t border-zinc-800 pt-4 mt-auto">
                <div className="w-10 h-10 bg-brand-gold text-brand-dark rounded-full font-bold font-serif flex items-center justify-center">
                  W
                </div>
                <div>
                  <h4 className="font-semibold text-brand-cream text-xs">Wardah Safia</h4>
                  <span className="text-[10px] text-zinc-500 font-light block">Verified Buyer • Surabaya</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Instagram Aesthetic Shoppable Grid */}
      <section className="bg-white dark:bg-zinc-900 py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <div className="flex items-center justify-center gap-1.5 text-zinc-400 mb-2">
              <Instagram className="w-4 h-4 text-[#C8A97E]" />
              <span className="text-xs uppercase font-bold tracking-widest text-[#C8A97E] block">@khasyaya.collection</span>
            </div>
            <h2 className="font-serif text-2xl md:text-3xl font-semibold dark:text-white">Inspirasi Modest Di Feed Kami</h2>
            <div className="h-0.5 w-16 bg-brand-gold mx-auto mt-3" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="aspect-square rounded-2xl overflow-hidden relative group cursor-pointer bg-zinc-100">
              <img src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&auto=format&fit=crop&q=80" alt="Feeding 1" className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-white">
                <Instagram className="w-6 h-6" />
              </div>
            </div>
            <div className="aspect-square rounded-2xl overflow-hidden relative group cursor-pointer bg-zinc-100">
              <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&auto=format&fit=crop&q=80" alt="Feeding 2" className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-white">
                <Instagram className="w-6 h-6" />
              </div>
            </div>
            <div className="aspect-square rounded-2xl overflow-hidden relative group cursor-pointer bg-zinc-100">
              <img src="https://images.unsplash.com/photo-1608748036192-36c927f8a379?w=600&auto=format&fit=crop&q=80" alt="Feeding 3" className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-white">
                <Instagram className="w-6 h-6" />
              </div>
            </div>
            <div className="aspect-square rounded-2xl overflow-hidden relative group cursor-pointer bg-zinc-100">
              <img src="https://images.unsplash.com/photo-1621416894569-0f39ed31d247?w=600&auto=format&fit=crop&q=80" alt="Feeding 4" className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-white">
                <Instagram className="w-6 h-6" />
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
