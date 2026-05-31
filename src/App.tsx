import { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import WhatsAppChat from './components/WhatsAppChat';
import QuickViewModal from './components/QuickViewModal';

// Views
import HomeView from './views/HomeView';
import CatalogView from './views/CatalogView';
import ProductDetailView from './views/ProductDetailView';
import CartView from './views/CartView';
import CheckoutView from './views/CheckoutView';
import AboutView from './views/AboutView';
import BlogView from './views/BlogView';
import ContactView from './views/ContactView';

// Dummy list & models
import { DUMMY_PRODUCTS } from './data';
import { Product, CartItem, Voucher } from './types';
import { Sparkles } from 'lucide-react';

export default function App() {
  const [currentView, setCurrentView] = useState<string>('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  
  // Real-time synchronization search text
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Selected detail & quickview product values
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [appliedVoucher, setAppliedVoucher] = useState<Voucher | null>(null);
  
  // Custom theme controls
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // 1. Initial configuration load states and LocalStorage syncing
  useEffect(() => {
    // 1a. Load Cart & Wishlist from LocalStorage
    try {
      const storedCart = localStorage.getItem('khasyaya_cart');
      if (storedCart) setCart(JSON.parse(storedCart));

      const storedWishlist = localStorage.getItem('khasyaya_wishlist');
      if (storedWishlist) setWishlist(JSON.parse(storedWishlist));
    } catch (e) {
      console.warn('LocalStorage is accessible but failed parsing data', e);
    }

    // 1b. Load Dark Theme Configuration
    const presetDark = localStorage.getItem('khasyaya_dark_mode') === 'true';
    setIsDarkMode(presetDark);
    if (presetDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    // 1c. Entrance Loader timer
    const entranceTimer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(entranceTimer);
  }, []);

  // 2. LocalStorage Side-Effects
  useEffect(() => {
    localStorage.setItem('khasyaya_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('khasyaya_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // 3. Dark Mode toggle processor
  const handleToggleDarkMode = () => {
    const nextVal = !isDarkMode;
    setIsDarkMode(nextVal);
    localStorage.setItem('khasyaya_dark_mode', String(nextVal));
    if (nextVal) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  // 4. Cart Action Operations
  const handleAddToCart = (newItem: CartItem) => {
    setCart((prevCart) => {
      // Check if item of same product-id AND same color AND same size exists
      const existingIdx = prevCart.findIndex(
        (item) =>
          item.product.id === newItem.product.id &&
          item.selectedColor === newItem.selectedColor &&
          item.selectedSize === newItem.selectedSize
      );

      if (existingIdx > -1) {
        // Increment quantity watching max stock
        const updated = [...prevCart];
        const newQty = updated[existingIdx].quantity + newItem.quantity;
        updated[existingIdx].quantity = Math.min(newQty, newItem.product.stock);
        return updated;
      }

      return [...prevCart, newItem];
    });
  };

  const handleUpdateCartQty = (targetItem: CartItem, newQty: number) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === targetItem.product.id &&
        item.selectedColor === targetItem.selectedColor &&
        item.selectedSize === targetItem.selectedSize
          ? { ...item, quantity: Math.min(newQty, item.product.stock) }
          : item
      )
    );
  };

  const handleRemoveCartItem = (targetItem: CartItem) => {
    setCart((prevCart) =>
      prevCart.filter(
        (item) =>
          !(
            item.product.id === targetItem.product.id &&
            item.selectedColor === targetItem.selectedColor &&
            item.selectedSize === targetItem.selectedSize
          )
      )
    );
  };

  const handleClearCart = () => {
    setCart([]);
    setAppliedVoucher(null);
  };

  // 5. Wishlist Toggles
  const handleToggleWishlist = (product: Product) => {
    setWishlist((prevWishlist) => {
      if (prevWishlist.includes(product.id)) {
        return prevWishlist.filter((id) => id !== product.id);
      } else {
        return [...prevWishlist, product.id];
      }
    });
  };

  // 6. Navigation Actions Routing
  const handleNavigate = (viewId: string) => {
    setCurrentView(viewId);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleViewProductDetails = (product: Product) => {
    setSelectedProduct(product);
    setCurrentView('product-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBuyNowDirect = (item: CartItem) => {
    handleAddToCart(item);
    setCurrentView('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Render Loader Gate
  if (isLoading) {
    return (
      <div className="fixed inset-0 z-50 bg-[#FBF9F6] dark:bg-zinc-950 flex flex-col items-center justify-center font-sans select-none animate-fade-in-rapid">
        <div className="text-center space-y-5 flex flex-col items-center">
          <div className="relative">
            {/* Spinning decorative frame matching gold branding theme */}
            <div className="w-20 h-20 rounded-full border-[3px] border-brand-cream border-t-brand-gold animate-spin" />
            <div className="absolute inset-0 flex items-center justify-center font-serif text-2xl font-bold text-brand-dark dark:text-brand-cream">
              K
            </div>
          </div>
          <div>
            <h1 className="font-serif text-lg font-bold tracking-widest text-[#222] dark:text-brand-cream">
              KHASYAYA
            </h1>
            <p className="text-[10px] tracking-[0.2em] text-[#C8A97E] uppercase font-semibold mt-0.5">
              COLLECTION
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-zinc-400 text-[10px] font-sans/30 font-light">
            <Sparkles className="w-3.5 h-3.5 text-brand-gold animate-pulse" />
            <span>Memuat Butik Busana Syar'i Premium...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FBF9F6] dark:bg-zinc-950 text-brand-dark dark:text-zinc-150 flex flex-col font-sans transition-colors duration-300">
      
      {/* 1. Header Toolbar */}
      <Header
        currentView={currentView}
        onNavigate={handleNavigate}
        cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)}
        wishlistCount={wishlist.length}
        isDarkMode={isDarkMode}
        onToggleDarkMode={handleToggleDarkMode}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* 2. Main View routing layout wrapper */}
      <main className="flex-grow">
        {currentView === 'home' && (
          <HomeView
            products={DUMMY_PRODUCTS}
            onNavigate={handleNavigate}
            onViewProduct={handleViewProductDetails}
            onQuickView={(p) => setQuickViewProduct(p)}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
          />
        )}

        {currentView === 'catalog' && (
          <CatalogView
            products={DUMMY_PRODUCTS}
            onViewProduct={handleViewProductDetails}
            onQuickView={(p) => setQuickViewProduct(p)}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />
        )}

        {currentView === 'product-detail' && selectedProduct && (
          <ProductDetailView
            product={selectedProduct}
            onBack={() => handleNavigate('catalog')}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNowDirect}
            isWishlisted={wishlist.includes(selectedProduct.id)}
            onToggleWishlist={handleToggleWishlist}
            products={DUMMY_PRODUCTS}
            onViewProduct={handleViewProductDetails}
          />
        )}

        {currentView === 'cart' && (
          <CartView
            cart={cart}
            onUpdateQty={handleUpdateCartQty}
            onRemoveItem={handleRemoveCartItem}
            onNavigateToCheckout={() => handleNavigate('checkout')}
            onShopMore={() => handleNavigate('catalog')}
            appliedVoucher={appliedVoucher}
            onApplyVoucher={setAppliedVoucher}
          />
        )}

        {currentView === 'checkout' && (
          <CheckoutView
            cart={cart}
            appliedVoucher={appliedVoucher}
            onClearCart={handleClearCart}
            onNavigateHome={() => handleNavigate('home')}
          />
        )}

        {currentView === 'about' && <AboutView />}

        {currentView === 'blog' && <BlogView />}

        {currentView === 'contact' && <ContactView />}
      </main>

      {/* 3. Footer info section */}
      <Footer onNavigate={handleNavigate} />

      {/* 4. Floating Tools triggers */}
      <BackToTop />
      <WhatsAppChat />

      {/* 5. Quick View Overlay Modal */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onViewDetails={handleViewProductDetails}
      />

    </div>
  );
}
