import React, { useState, useMemo } from 'react';
import { CartItem, Voucher } from '../types';
import { Trash2, ShoppingBag, Plus, Minus, Tag, Check, Sparkles, ChevronRight, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { VOUCHERS } from '../data';

interface CartViewProps {
  cart: CartItem[];
  onUpdateQty: (item: CartItem, newQty: number) => void;
  onRemoveItem: (item: CartItem) => void;
  onNavigateToCheckout: () => void;
  onShopMore: () => void;
  appliedVoucher: Voucher | null;
  onApplyVoucher: (voucher: Voucher | null) => void;
}

export default function CartView({
  cart,
  onUpdateQty,
  onRemoveItem,
  onRemoveItem: handleRemoveItem, // map to alternate variable
  onNavigateToCheckout,
  onShopMore,
  appliedVoucher,
  onApplyVoucher,
}: CartViewProps) {
  const [voucherCode, setVoucherCode] = useState('');
  const [voucherError, setVoucherError] = useState('');
  const [voucherSuccess, setVoucherSuccess] = useState('');

  const formatIDR = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  // 1. Calculate Subtotal
  const subtotal = useMemo(() => {
    return cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  }, [cart]);

  // 2. Validate Voucher Code eligibility
  const handleVoucherSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setVoucherError('');
    setVoucherSuccess('');

    const query = voucherCode.trim().toUpperCase();
    if (!query) return;

    const matched = VOUCHERS.find(v => v.code === query);

    if (!matched) {
      setVoucherError('Maaf, kode kupon tersebut tidak terdaftar.');
      onApplyVoucher(null);
      return;
    }

    if (subtotal < matched.minPurchase) {
      setVoucherError(`Kupon hanya berlaku untuk minimal pemesanan ${formatIDR(matched.minPurchase)}.`);
      onApplyVoucher(null);
      return;
    }

    // Success coupon apply
    onApplyVoucher(matched);
    setVoucherSuccess(`Alhamdulillah, kupon "${matched.code}" berhasil dipasang!`);
    setVoucherCode('');
  };

  const handleRemoveVoucher = () => {
    onApplyVoucher(null);
    setVoucherSuccess('');
    setVoucherError('');
  };

  // 3. Discount Deduction Amount
  const discountAmount = useMemo(() => {
    if (!appliedVoucher) return 0;
    if (appliedVoucher.discountType === 'percentage') {
      return (subtotal * appliedVoucher.value) / 100;
    } else {
      return appliedVoucher.value;
    }
  }, [appliedVoucher, subtotal]);

  // 4. Shipping Estimated Fee (Free Shipping Above IDR 400.000)
  const isFreeShipping = subtotal >= 400000;
  const shippingFee = cart.length > 0 && !isFreeShipping ? 15000 : 0;

  // 5. Final Grand Total
  const grandTotal = Math.max(0, subtotal - discountAmount + shippingFee);

  return (
    <div id="cart-view" className="max-w-7xl mx-auto px-4 md:px-8 py-20 mt-16 font-sans">
      
      {/* View Header Title */}
      <div className="text-center md:text-left mb-10 pb-5 border-b border-zinc-150 dark:border-zinc-850">
        <h2 className="font-serif text-2xl md:text-3xl font-bold dark:text-white">Keranjang Belanja Ukhti</h2>
        <p className="text-xs text-zinc-400 font-light mt-1 flex items-center justify-center md:justify-start gap-1">
          <ShoppingBag className="w-3.5 h-3.5 text-brand-gold shrink-0" />
          <span>Selesaikan pilihan gaun syar'i terbaik Anda hari ini.</span>
        </p>
      </div>

      {cart.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          
          {/* Left Column: Cart Items List */}
          <div className="lg:col-span-2 space-y-6">
            <AnimatePresence mode="popLayout">
              {cart.map((item, idx) => {
                const uniqueKey = `${item.product.id}-${item.selectedColor}-${item.selectedSize}`;
                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.25 }}
                    key={uniqueKey}
                    className="flex flex-col sm:flex-row items-center gap-5 p-5 bg-white dark:bg-zinc-900 border border-brand-cream/15 dark:border-zinc-800 rounded-2xl shadow-sm relative"
                  >
                    {/* Item Thumbnail */}
                    <div className="w-20 sm:w-24 aspect-[3/4] rounded-xl overflow-hidden bg-zinc-50 shrink-0">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>

                    {/* Meta Spec */}
                    <div className="flex-1 text-center sm:text-left">
                      <span className="text-[9px] uppercase tracking-wider text-brand-gold-dark dark:text-[#DCC7AA] font-bold">
                        {item.product.category}
                      </span>
                      <h3 className="text-xs sm:text-sm font-semibold dark:text-white mt-0.5 line-clamp-1">
                        {item.product.name}
                      </h3>
                      
                      {/* Selection specs details */}
                      <div className="flex gap-2.5 items-center justify-center sm:justify-start text-[10px] text-zinc-400 mt-1 flex-wrap">
                        <span>Warna: <strong className="text-zinc-650 dark:text-zinc-300 font-medium">{item.selectedColor}</strong></span>
                        <span>•</span>
                        <span>Ukuran: <strong className="text-zinc-650 dark:text-zinc-300 font-medium">{item.selectedSize}</strong></span>
                      </div>

                      {/* Pricing block */}
                      <div className="flex items-baseline justify-center sm:justify-start gap-1.5 mt-2.5">
                        <span className="text-xs sm:text-sm font-semibold text-[#C8A97E]">
                          {formatIDR(item.product.price)}
                        </span>
                        <span className="text-[10px] text-zinc-400 font-mono">
                          x {item.quantity} = {formatIDR(item.product.price * item.quantity)}
                        </span>
                      </div>
                    </div>

                    {/* Quantity Selector, Delete Trigger */}
                    <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0 w-full sm:w-auto justify-end mt-4 sm:mt-0 pt-4 sm:pt-0 border-t sm:border-t-0 border-zinc-100 dark:border-zinc-800">
                      {/* Quantity Selector widget */}
                      <div className="flex items-center border border-zinc-200 dark:border-zinc-700 rounded-lg bg-zinc-50 dark:bg-zinc-800">
                        <button
                          id={`btn-cart-qty-dec-${idx}`}
                          onClick={() => {
                            if (item.quantity > 1) {
                              onUpdateQty(item, item.quantity - 1);
                            }
                          }}
                          className="px-2.5 py-1 text-xs font-bold text-zinc-500 hover:text-brand-gold cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-3 font-mono text-xs dark:text-white font-bold select-none">{item.quantity}</span>
                        <button
                          id={`btn-cart-qty-inc-${idx}`}
                          onClick={() => {
                            if (item.quantity < item.product.stock) {
                              onUpdateQty(item, item.quantity + 1);
                            }
                          }}
                          className="px-2.5 py-1 text-xs font-bold text-zinc-500 hover:text-brand-gold cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Delete Line Item Button */}
                      <button
                        id={`btn-cart-remove-${idx}`}
                        onClick={() => handleRemoveItem(item)}
                        className="p-2.5 text-zinc-400 hover:text-rose-600 dark:hover:text-rose-450 border border-zinc-100 hover:border-zinc-200 dark:border-zinc-800 dark:hover:border-zinc-700 rounded-lg cursor-pointer transition-colors"
                        title="Hapus Gaun Ini"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                  </motion.div>
                );
              })}
            </AnimatePresence>

            {/* Shopping more pointer link */}
            <div className="pt-2 text-center sm:text-left select-none">
              <button
                id="btn-cart-shop-more"
                onClick={onShopMore}
                className="text-xs font-medium text-brand-gold-dark hover:text-brand-gold hover:underline cursor-pointer"
              >
                ← Tambah Item / Belanja Lagi
              </button>
            </div>
          </div>

          {/* Right Column: Checkout summaries */}
          <div className="space-y-6">
            
            {/* Voucher Coupon Form */}
            <div className="bg-white dark:bg-zinc-900 border border-brand-cream/15 dark:border-zinc-800 p-5 rounded-2xl shadow-sm">
              <h3 className="text-xs font-bold uppercase tracking-wider block mb-3.5 dark:text-white flex items-center gap-1.5">
                <Tag className="w-4 h-4 text-brand-gold" />
                Voucher Potongan Harga
              </h3>
              
              {!appliedVoucher ? (
                <form onSubmit={handleVoucherSubmit} className="flex gap-2">
                  <input
                    id="input-cart-voucher"
                    type="text"
                    required
                    placeholder="Masukan Kupon (e.g. KHASYAYABEAUTY)"
                    value={voucherCode}
                    onChange={(e) => setVoucherCode(e.target.value)}
                    className="w-full text-xs px-3.5 py-2.5 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 focus:border-brand-gold focus:bg-white rounded-lg dark:text-white"
                  />
                  <button
                    id="btn-cart-apply-voucher"
                    type="submit"
                    className="px-4.5 py-2.5 bg-brand-dark dark:bg-brand-gold hover:bg-brand-gold-dark text-white rounded-lg text-xs font-semibold cursor-pointer transition-colors"
                  >
                    Pasang
                  </button>
                </form>
              ) : (
                <div className="bg-brand-gold/10 border border-brand-gold/30 p-3.5 rounded-lg text-xs">
                  <div className="flex justify-between items-start mb-1.5">
                    <span className="font-bold text-brand-gold-dark flex items-center gap-1">
                      <Check className="w-4 h-4 text-green-500" />
                      KUPON TERPASANG: {appliedVoucher.code}
                    </span>
                    <button
                      id="btn-cart-remove-voucher"
                      onClick={handleRemoveVoucher}
                      className="text-[10px] text-rose-500 hover:underline font-semibold cursor-pointer"
                    >
                      Batal
                    </button>
                  </div>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 font-light leading-relaxed">
                    {appliedVoucher.description}
                  </p>
                </div>
              )}

              {/* Success / Error labels */}
              <AnimatePresence mode="popLayout">
                {voucherError && (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[10px] text-rose-600 mt-2 font-medium">
                    {voucherError}
                  </motion.p>
                )}
                {voucherSuccess && (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[10px] text-green-600 mt-2 font-medium">
                    {voucherSuccess}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            {/* Live Pricing Summary block */}
            <div className="bg-white dark:bg-zinc-900 border border-brand-cream/15 dark:border-zinc-800 p-6 rounded-2xl shadow-sm font-sans space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider border-b border-zinc-100 dark:border-zinc-800 pb-3 block dark:text-white">
                Ringkasan Pembayaran
              </h3>
              
              <div className="space-y-2.5 font-sans text-xs">
                {/* Subtotal */}
                <div className="flex justify-between text-zinc-500 dark:text-zinc-400">
                  <span>Subtotal Belanja</span>
                  <span className="font-mono">{formatIDR(subtotal)}</span>
                </div>

                {/* Voucher Discount */}
                {appliedVoucher && (
                  <div className="flex justify-between text-green-600 font-medium">
                    <span className="flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      Diskon Kupon ({appliedVoucher.code})
                    </span>
                    <span className="font-mono">- {formatIDR(discountAmount)}</span>
                  </div>
                )}

                {/* Delivery fees */}
                <div className="flex justify-between text-zinc-500 dark:text-zinc-400">
                  <span>Estimasi Ongkos Kirim</span>
                  <span className="font-mono">
                    {isFreeShipping ? (
                      <strong className="text-green-600 uppercase text-[10px]">Gratis Ongkir</strong>
                    ) : (
                      formatIDR(shippingFee)
                    )}
                  </span>
                </div>

                {/* Shipping target note bar */}
                {!isFreeShipping && (
                  <div className="bg-amber-50 dark:bg-amber-950/15 border border-amber-150 dark:border-amber-900/40 p-2.5 rounded-lg text-[10px] text-amber-700 dark:text-amber-400 flex gap-1.5 leading-relaxed font-sans">
                    <HelpCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>Tambahkan belanjaan senilai <strong>{formatIDR(400000 - subtotal)}</strong> lagi untuk mengaktifkan promo <strong>Gratis Ongkir</strong> ke seluruh Indonesia!</span>
                  </div>
                )}
              </div>

              {/* Grand Total */}
              <div className="flex justify-between border-t border-zinc-100 dark:border-zinc-850 pt-3.5 text-xs">
                <span className="font-bold text-brand-dark dark:text-white">Total Tagihan</span>
                <span className="text-base font-bold text-brand-gold font-mono">{formatIDR(grandTotal)}</span>
              </div>

              {/* Proceed Cart Checkout CTA button */}
              <button
                id="btn-cart-checkout"
                onClick={onNavigateToCheckout}
                className="w-full py-3.5 bg-brand-gold hover:bg-brand-gold-dark text-white rounded-xl text-xs font-semibold uppercase tracking-widest flex items-center justify-center gap-1.5 cursor-pointer transition-colors shadow-sm hover:shadow-lg mt-2"
              >
                <span>Lanjutkan Ke Checkout</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>
      ) : (
        /* Empty Plate cart representation */
        <div className="bg-white dark:bg-zinc-900 border border-brand-cream/15 p-16 text-center rounded-3xl border-dashed">
          <ShoppingBag className="w-14 h-14 text-zinc-300 dark:text-zinc-700 mx-auto mb-4" />
          <h3 className="text-base font-serif font-bold mb-1.5 block dark:text-white">Keranjang Kosong</h3>
          <p className="text-xs text-zinc-500 font-light max-w-sm mx-auto mb-6">
            Wah, keranjang Ukhti saat ini kosong melompong. Silakan lihat katalog produk kami untuk memesan dress muslimah impian Ukhti.
          </p>
          <button
            id="btn-cart-empty-shop"
            onClick={onShopMore}
            className="px-8 py-3.5 bg-brand-gold hover:bg-brand-gold-dark text-white rounded-xl text-xs font-semibold uppercase tracking-widest cursor-pointer transition-colors"
          >
            Mulai Belanja Hijab & Gamis
          </button>
        </div>
      )}

    </div>
  );
}
