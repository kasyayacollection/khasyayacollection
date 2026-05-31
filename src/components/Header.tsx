import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Heart, Sun, Moon, Search, Menu, X, ArrowUpRight } from 'lucide-react';

interface HeaderProps {
  currentView: string;
  onNavigate: (view: string) => void;
  cartCount: number;
  wishlistCount: number;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function Header({
  currentView,
  onNavigate,
  cartCount,
  wishlistCount,
  isDarkMode,
  onToggleDarkMode,
  searchQuery,
  onSearchChange,
}: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showSearchBox, setShowSearchBox] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Beranda', id: 'home' },
    { label: 'Katalog', id: 'catalog' },
    { label: 'Tentang Kami', id: 'about' },
    { label: 'Blog Fashion', id: 'blog' },
    { label: 'Kontak', id: 'contact' },
  ];

  const handleNavClick = (viewId: string) => {
    onNavigate(viewId);
    setIsMobileMenuOpen(false);
  };

  const handleSearchKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      onNavigate('catalog');
      setShowSearchBox(false);
    }
  };

  return (
    <header
      id="app-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 font-sans ${
        isScrolled
          ? 'bg-white/95 dark:bg-zinc-950/95 shadow-md py-3.5 backdrop-blur-md border-b border-brand-cream/10'
          : 'bg-white dark:bg-zinc-950 py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between gap-4">
        {/* Mobile Menu Icon */}
        <button
          id="btn-mobile-menu-open"
          onClick={() => setIsMobileMenuOpen(true)}
          className="lg:hidden p-2 text-zinc-600 dark:text-zinc-300 hover:text-brand-gold cursor-pointer"
          aria-label="Buka menu navigasi"
        >
          <Menu className="w-6 h-6" />
        </button>

        {/* Brand Logo (Playfair script layout) */}
        <div 
          onClick={() => handleNavClick('home')}
          className="cursor-pointer flex flex-col justify-center select-none"
        >
          <h1 className="font-serif text-xl md:text-2xl font-bold tracking-widest text-brand-dark dark:text-brand-cream">
            KHASYAYA
          </h1>
          <span className="text-[9px] md:text-[10px] tracking-[0.25em] text-[#C8A97E] uppercase font-semibold -mt-1 block">
            COLLECTION
          </span>
        </div>

        {/* Desktop Main Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8 font-sans">
          {menuItems.map((item) => (
            <button
              id={`nav-link-${item.id}`}
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`text-xs font-medium tracking-widest uppercase transition-colors relative py-1 cursor-pointer hover:text-brand-gold ${
                currentView === item.id
                  ? 'text-brand-gold font-semibold'
                  : 'text-zinc-600 dark:text-zinc-300'
              }`}
            >
              {item.label}
              {currentView === item.id && (
                <motion.span
                  layoutId="activeNavIndicator"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-gold rounded-full"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </nav>

        {/* Secondary controls (Search, Cart, Wishlist, DarkMode theme togglers) */}
        <div className="flex items-center gap-1.5 md:gap-3">
          
          {/* Dynamic Search Box trigger */}
          <div className="relative">
            <AnimatePresence>
              {showSearchBox && (
                <motion.div
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: 220 }}
                  exit={{ opacity: 0, width: 0 }}
                  className="absolute right-10 top-1/2 -translate-y-1/2 overflow-hidden flex items-center bg-zinc-50 dark:bg-zinc-800 rounded-lg border border-zinc-200 dark:border-zinc-700 select-none pr-1.5 py-0.5"
                >
                  <input
                    id="search-header-input"
                    type="text"
                    placeholder="Cari dress, hijab, gamis..."
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    onKeyPress={handleSearchKeyPress}
                    className="text-xs px-3.5 py-1.5 bg-transparent border-0 w-full dark:text-white"
                    autoFocus
                  />
                  <X 
                    className="w-3.5 h-3.5 text-zinc-400 hover:text-zinc-600 cursor-pointer shrink-0" 
                    onClick={() => {
                      onSearchChange('');
                      setShowSearchBox(false);
                    }}
                  />
                </motion.div>
              )}
            </AnimatePresence>
            <button
              id="btn-trigger-search-box"
              onClick={() => setShowSearchBox(!showSearchBox)}
              className="p-2 text-zinc-600 dark:text-zinc-300 hover:text-brand-gold transition-colors cursor-pointer rounded-full hover:bg-zinc-50 dark:hover:bg-zinc-900"
              title="Cari Produk Realtime"
            >
              <Search className="w-5 h-5" />
            </button>
          </div>

          {/* Theme Switcher Toggle button */}
          <button
            id="btn-toggle-theme"
            onClick={onToggleDarkMode}
            className="p-2 text-zinc-600 dark:text-zinc-300 hover:text-brand-gold transition-colors cursor-pointer rounded-full hover:bg-zinc-50 dark:hover:bg-zinc-900"
            title={isDarkMode ? "Alihkan Mode Terang (Siang)" : "Alihkan Mode Gelap (Malam)"}
          >
            {isDarkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-zinc-600" />}
          </button>

          {/* Wishlists Trigger Counter */}
          <button
            id="btn-nav-wishlist"
            onClick={() => handleNavClick('catalog')} // Catalog contains the filter for wishlist
            className="p-2 text-zinc-600 dark:text-zinc-300 hover:text-brand-gold transition-colors cursor-pointer relative rounded-full hover:bg-zinc-50 dark:hover:bg-zinc-900"
            title="Daftar Favorit Pelanggan"
          >
            <Heart className="w-5 h-5" />
            <AnimatePresence>
              {wishlistCount > 0 && (
                <motion.span
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                  className="absolute -top-0.5 -right-0.5 bg-rose-600 text-white font-mono text-[9px] font-bold rounded-full w-4.5 h-4.5 flex items-center justify-center pt-0.5 border border-white dark:border-zinc-900"
                >
                  {wishlistCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          {/* Cart Bag Counter trigger */}
          <button
            id="btn-nav-cart"
            onClick={() => handleNavClick('cart')}
            className="p-2 text-zinc-600 dark:text-zinc-300 hover:text-brand-gold transition-colors cursor-pointer relative rounded-full hover:bg-zinc-50 dark:hover:bg-zinc-900"
            title="Keranjang Belanja"
          >
            <ShoppingBag className="w-5 h-5" />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                  className="absolute -top-0.5 -right-0.5 bg-brand-gold text-white font-mono text-[9px] font-bold rounded-full w-4.5 h-4.5 flex items-center justify-center pt-0.5 border border-white dark:border-zinc-900"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>

        </div>
      </div>

      {/* Mobile Sliding Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Drawer Backdrop click blocking */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 z-50 lg:hidden"
            />

            {/* Main sliding side panel */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 bottom-0 left-0 w-80 bg-white dark:bg-zinc-900 z-50 lg:hidden p-6 shadow-2xl flex flex-col justify-between border-r border-brand-cream/10"
            >
              <div>
                {/* Header Row */}
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h2 className="font-serif text-lg font-bold tracking-widest text-brand-dark dark:text-brand-cream">
                      KHASYAYA
                    </h2>
                    <span className="text-[8px] tracking-[0.25em] text-[#C8A97E] uppercase font-semibold">
                      COLLECTION
                    </span>
                  </div>
                  <button
                    id="btn-mobile-menu-close"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2 text-zinc-500 hover:text-rose-600 cursor-pointer rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800"
                    aria-label="Tutup menu navigasi"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Mobile Navigation List links */}
                <nav className="flex flex-col gap-5">
                  {menuItems.map((item) => (
                    <button
                      id={`mobile-nav-link-${item.id}`}
                      key={item.id}
                      onClick={() => handleNavClick(item.id)}
                      className={`text-sm tracking-wider uppercase font-medium text-left py-2.5 px-4 rounded-xl cursor-pointer transition-all ${
                        currentView === item.id
                          ? 'bg-brand-cream/15 text-brand-gold-dark font-semibold'
                          : 'text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </nav>
              </div>

              {/* Mobile Drawer Bottom details */}
              <div className="mt-auto border-t border-zinc-100 dark:border-zinc-800 pt-6 flex flex-col gap-3 font-sans">
                <span className="text-[10px] uppercase tracking-wider text-zinc-400 font-semibold">Tanya CS Butik Kami</span>
                <a 
                  id="btn-mobile-drawer-wa"
                  href="https://wa.me/6281234567890" 
                  target="_blank" 
                  className="flex items-center justify-between bg-green-500 hover:bg-green-600 text-white rounded-xl py-3 px-4 text-xs font-semibold"
                >
                  <span>Chat WhatsApp Advisor</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
