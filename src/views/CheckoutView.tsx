import React, { useState, useMemo } from 'react';
import { CartItem, Voucher, CheckoutForm } from '../types';
import { CreditCard, Truck, User, Smartphone, MapPin, CheckCircle2, ShoppingBag, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CheckoutViewProps {
  cart: CartItem[];
  appliedVoucher: Voucher | null;
  onClearCart: () => void;
  onNavigateHome: () => void;
}

export default function CheckoutView({
  cart,
  appliedVoucher,
  onClearCart,
  onNavigateHome,
}: CheckoutViewProps) {
  const [formData, setFormData] = useState<CheckoutForm>({
    name: '',
    phone: '',
    address: '',
    city: '',
    province: '',
    courier: 'J&T Express',
    paymentMethod: 'Transfer Bank BCA',
  });

  const [orderCompleted, setOrderCompleted] = useState(false);
  const [invoiceMessage, setInvoiceMessage] = useState('');
  const [createdOrderSummary, setCreatedOrderSummary] = useState<any>(null);

  const formatIDR = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  // Pricing calculations
  const subtotal = useMemo(() => {
    return cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  }, [cart]);

  const discountAmount = useMemo(() => {
    if (!appliedVoucher) return 0;
    if (appliedVoucher.discountType === 'percentage') {
      return (subtotal * appliedVoucher.value) / 100;
    } else {
      return appliedVoucher.value;
    }
  }, [appliedVoucher, subtotal]);

  const isFreeShipping = subtotal >= 400000;
  const shippingFee = cart.length > 0 && !isFreeShipping ? 15000 : 0;
  const grandTotal = Math.max(0, subtotal - discountAmount + shippingFee);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Compile final invoice and triggers checkout complete view
  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.address || !formData.city || !formData.province) {
      alert('Mohon isi semua data pengiriman dengan lengkap, ukhti.');
      return;
    }

    // Build invoice string for copy / WhatsApp sending
    let itemRows = cart
      .map((item, idx) => `${idx + 1}. ${item.product.name} (${item.selectedColor}, Size ${item.selectedSize}) x ${item.quantity} = ${formatIDR(item.product.price * item.quantity)}`)
      .join('\n');

    let waMessage = `*KHASYAYA COLLECTION - PREMIUM INVOICE ORDER*\n`;
    waMessage += `==================================\n\n`;
    waMessage += `*DATA PENERIMA:*\n`;
    waMessage += `• Nama Lengkap: ${formData.name}\n`;
    waMessage += `• No. WhatsApp: ${formData.phone}\n`;
    waMessage += `• Alamat: ${formData.address}\n`;
    waMessage += `• Kota/Provinsi: ${formData.city}, ${formData.province}\n\n`;
    waMessage += `*RINCIAN GAUN DIPESAN:*\n`;
    waMessage += `${itemRows}\n\n`;
    waMessage += `*RINCIAN DANA:*\n`;
    waMessage += `• Subtotal: ${formatIDR(subtotal)}\n`;
    if (appliedVoucher) {
      waMessage += `• Kupon Diskon (${appliedVoucher.code}): -${formatIDR(discountAmount)}\n`;
    }
    waMessage += `• Ongkir: ${isFreeShipping ? 'GRATIS ONGKIR' : formatIDR(shippingFee)}\n`;
    waMessage += `• *TOTAL TAGIHAN: ${formatIDR(grandTotal)}*\n\n`;
    waMessage += `*METODE OPERASIONAL:*\n`;
    waMessage += `• Kurir Ekspedisi: ${formData.courier}\n`;
    waMessage += `• Metode Pembayaran: ${formData.paymentMethod}\n\n`;
    waMessage += `==================================\n`;
    waMessage += `Syukran Jazakillah Khairan atas kepercayaan Ukhti berbelanja di butik kami. Mohon bantu proses kelanjutan transaksi ini admin Khasyaya. 💕`;

    // Save summary
    setCreatedOrderSummary({
      id: `KC-INV-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
      ...formData,
      subtotal,
      discountAmount,
      shippingFee,
      grandTotal,
    });

    setInvoiceMessage(waMessage);
    setOrderCompleted(true);
  };

  const handleSendToWhatsApp = () => {
    // Standard format for WA direct API links
    const phoneNo = '6281234567890'; // Boutique Admin Phone
    const encoded = encodeURIComponent(invoiceMessage);
    window.open(`https://wa.me/${phoneNo}?text=${encoded}`, '_blank');
    
    // Cleanup shopping flow state
    onClearCart();
  };

  if (orderCompleted && createdOrderSummary) {
    return (
      <div id="checkout-success-view" className="max-w-xl mx-auto px-4 py-24 mt-16 font-sans text-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', damping: 20 }}
          className="bg-white dark:bg-zinc-900 border border-brand-cream/15 p-8 rounded-3xl shadow-xl space-y-6"
        >
          <div className="w-16 h-16 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div className="space-y-1.5 select-none">
            <h2 className="font-serif text-xl md:text-2xl font-bold dark:text-white">Alhamdulillah, Pesanan Berhasil Direkam!</h2>
            <span className="text-zinc-400 text-xs block font-mono font-semibold text-brand-gold">{createdOrderSummary.id} • {createdOrderSummary.date}</span>
          </div>

          <p className="text-xs text-zinc-500 leading-relaxed font-light">
            Pesanan Anda telah kami susun dalam bentuk format invoice resmi Khasyaya. Silakan klik tombol di bawah untuk mengirimkan pesanan langsung ke admin WhatsApp butik kami agar segera dikirimkan.
          </p>

          {/* Invoice Summary inside Card */}
          <div className="bg-brand-light dark:bg-zinc-950 p-4 rounded-2xl border border-dashed text-left space-y-2.5 text-xs">
            <div className="flex justify-between border-b border-zinc-150 dark:border-zinc-800 pb-2">
              <span className="text-zinc-400">Penerima</span>
              <span className="font-semibold dark:text-white">{createdOrderSummary.name}</span>
            </div>
            <div className="flex justify-between border-b border-zinc-150 dark:border-zinc-800 pb-2">
              <span className="text-zinc-400">Total Pembayaran</span>
              <span className="font-semibold text-brand-gold font-mono">{formatIDR(createdOrderSummary.grandTotal)}</span>
            </div>
            <div className="flex justify-between border-b border-zinc-150 dark:border-zinc-800 pb-2">
              <span className="text-zinc-400">Pembayaran</span>
              <span className="font-semibold text-zinc-650 dark:text-zinc-200">{createdOrderSummary.paymentMethod}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Ekspedisi</span>
              <span className="font-semibold text-zinc-650 dark:text-zinc-200">{createdOrderSummary.courier}</span>
            </div>
          </div>

          {/* Checkout CTA triggers */}
          <div className="space-y-3 pt-4">
            <button
              id="btn-send-invoice-whatsapp"
              onClick={handleSendToWhatsApp}
              className="w-full py-4 bg-green-500 hover:bg-green-650 text-white rounded-xl text-xs uppercase font-semibold tracking-widest flex items-center justify-center gap-2.5 cursor-pointer shadow-md transition-colors"
            >
              <Send className="w-4 h-4 shrink-0" />
              <span>Kirim Invoice Ke WhatsApp Admin</span>
            </button>
            <button
              id="btn-checkout-success-home"
              onClick={() => {
                onClearCart();
                onNavigateHome();
              }}
              className="w-full py-3.5 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-600 dark:text-zinc-200 rounded-xl text-xs font-semibold cursor-pointer transition-colors"
            >
              Kembali ke Beranda
            </button>
          </div>

        </motion.div>
      </div>
    );
  }

  return (
    <div id="checkout-view" className="max-w-7xl mx-auto px-4 md:px-8 py-20 mt-16 font-sans">
      
      {/* View Title */}
      <div className="text-center md:text-left mb-10 pb-5 border-b border-zinc-150 dark:border-zinc-850 select-none">
        <h2 className="font-serif text-2xl md:text-3xl font-bold dark:text-white">Formulir Checkout Belanja</h2>
        <p className="text-xs text-zinc-400 font-light mt-1">Lengkapi rincian pengiriman untuk meneruskan pesanan Ukhti.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
        
        {/* Left Column: Input Form fields */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmitOrder} className="bg-white dark:bg-zinc-900 border border-brand-cream/15 dark:border-zinc-800 p-6 md:p-8 rounded-2xl shadow-sm space-y-6">
            
            {/* Header section form block */}
            <h3 className="text-xs font-bold uppercase tracking-wider block border-b border-zinc-100 dark:border-zinc-800 pb-3 dark:text-white flex items-center gap-1.5 select-none">
              <User className="w-4 h-4 text-brand-gold" />
              Rincian Identitas & Alamat Penerima
            </h3>

            {/* Fields Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs font-sans">
              
              {/* Nama Lengkap field */}
              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label htmlFor="checkout-input-name" className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">NAMA LENGKAP PENERIMA</label>
                <input
                  id="checkout-input-name"
                  type="text"
                  name="name"
                  required
                  placeholder="e.g. Fatimah Az-Zahra"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 focus:border-brand-gold rounded-xl dark:text-white focus:bg-white"
                />
              </div>

              {/* No WhatsApp field */}
              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label htmlFor="checkout-input-phone" className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">NOMOR WHATSAPP PENERIMA</label>
                <input
                  id="checkout-input-phone"
                  type="tel"
                  name="phone"
                  required
                  placeholder="e.g. 081234567890"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 focus:border-brand-gold rounded-xl dark:text-white focus:bg-white"
                />
              </div>

              {/* Alamat Lengkap textarea */}
              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label htmlFor="checkout-input-address" className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">ALAMAT LENGKAP RUMAH</label>
                <textarea
                  id="checkout-input-address"
                  name="address"
                  required
                  rows={3}
                  placeholder="e.g. Perumahan Permata Hijau, Blok B5 No 12A, RT 04 / RW 08"
                  value={formData.address}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 focus:border-brand-gold rounded-xl dark:text-white focus:bg-white resize-none"
                />
              </div>

              {/* Kota field */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="checkout-input-city" className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">KOTA / KABUPATEN</label>
                <input
                  id="checkout-input-city"
                  type="text"
                  name="city"
                  required
                  placeholder="e.g. Jakarta Selatan"
                  value={formData.city}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 focus:border-brand-gold rounded-xl dark:text-white focus:bg-white"
                />
              </div>

              {/* Provinsi field */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="checkout-input-province" className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">PROVINSI</label>
                <input
                  id="checkout-input-province"
                  type="text"
                  name="province"
                  required
                  placeholder="e.g. DKI Jakarta"
                  value={formData.province}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 focus:border-brand-gold rounded-xl dark:text-white focus:bg-white"
                />
              </div>

            </div>

            {/* Courier Choice Section */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 text-xs font-sans">
              
              {/* Kurir drop down */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="checkout-input-courier" className="text-[10px] text-[#C8A97E] font-bold uppercase tracking-wider flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5" />
                  PILIH KURIR EKSPEDISI
                </label>
                <select
                  id="checkout-input-courier"
                  name="courier"
                  value={formData.courier}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-850 border border-zinc-200 dark:border-zinc-700 rounded-xl font-medium dark:text-white focus:bg-white"
                >
                  <option value="J&T Express">J&T Express (Standard flatrate)</option>
                  <option value="JNE Reguler">JNE Reguler (1-3 Hari kerja)</option>
                  <option value="SiCepat REG">SiCepat REG (Express hemat)</option>
                  <option value="Pos Indonesia Kilat">Pos Indonesia Kilat (Pelosok)</option>
                </select>
              </div>

              {/* Payment drop down */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="checkout-input-payment" className="text-[10px] text-[#C8A97E] font-bold uppercase tracking-wider flex items-center gap-1">
                  <CreditCard className="w-3.5 h-3.5" />
                  PILIH METODE PEMBAYARAN
                </label>
                <select
                  id="checkout-input-payment"
                  name="paymentMethod"
                  value={formData.paymentMethod}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-850 border border-zinc-200 dark:border-zinc-700 rounded-xl font-medium dark:text-white focus:bg-white"
                >
                  <option value="Transfer Bank BCA">Mandiri Transfer BCA Manual</option>
                  <option value="Transfer Bank Mandiri">Transfer Bank Mandiri (VA)</option>
                  <option value="ShopeePay / QRIS">QRIS / ShopeePay Instan</option>
                  <option value="Sistem COD">Sistem COD (Bayar di Tempat)</option>
                </select>
              </div>

            </div>

            {/* Form submit */}
            <div className="pt-4 select-none">
              <button
                id="btn-checkout-submit"
                type="submit"
                className="w-full py-4 bg-brand-gold hover:bg-brand-gold-dark text-white rounded-xl text-xs uppercase font-semibold tracking-widest cursor-pointer transition-all shadow-md hover:shadow-lg text-center"
              >
                Susun Invoice & Teruskan Order
              </button>
            </div>

          </form>
        </div>

        {/* Right Column: Ordered Items List & pricing breakdowns */}
        <div className="bg-white dark:bg-zinc-900 border border-brand-cream/15 p-6 rounded-2xl shadow-sm space-y-6">
          <h3 className="text-xs font-semibold uppercase tracking-wider border-b border-zinc-100 dark:border-zinc-850 pb-3 block dark:text-white select-none">
            Review Belanjaan Ukhti
          </h3>

          {/* Cart review list */}
          <div className="divide-y divide-zinc-100 dark:divide-zinc-850 space-y-4 max-h-[280px] overflow-y-auto">
            {cart.map((item, idx) => (
              <div key={idx} className="flex gap-3.5 pt-3.5 first:pt-0">
                <div className="w-12 h-16 rounded-lg overflow-hidden shrink-0 bg-zinc-50">
                  <img src={item.product.images[0]} alt={item.product.name} referrerPolicy="no-referrer" className="w-full h-full object-cover object-top" />
                </div>
                <div className="flex-1 text-xs select-none">
                  <h4 className="font-semibold dark:text-white line-clamp-1">{item.product.name}</h4>
                  <p className="text-[10px] text-zinc-400 mt-0.5">{item.selectedColor}, Size {item.selectedSize}</p>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-[11px] text-zinc-500 font-mono">{item.quantity} x {formatIDR(item.product.price)}</span>
                    <span className="font-semibold text-[#C8A97E] font-mono">{formatIDR(item.product.price * item.quantity)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pricing Grid breakdowns */}
          <div className="border-t border-zinc-100 dark:border-zinc-850 pt-4 space-y-2.5 text-xs font-sans">
            <div className="flex justify-between text-zinc-500 dark:text-zinc-400">
              <span>Subtotal Belanja</span>
              <span className="font-mono">{formatIDR(subtotal)}</span>
            </div>
            {appliedVoucher && (
              <div className="flex justify-between text-green-600 font-medium">
                <span>Diskon Kupon ({appliedVoucher.code})</span>
                <span className="font-mono">-{formatIDR(discountAmount)}</span>
              </div>
            )}
            <div className="flex justify-between text-zinc-500 dark:text-zinc-400 font-sans">
              <span>Estimasi Ongkir</span>
              <span className="font-mono">
                {isFreeShipping ? <strong className="text-green-600 uppercase text-[10px]">Gratis Ongkir</strong> : formatIDR(shippingFee)}
              </span>
            </div>

            <div className="flex justify-between border-t border-zinc-100 dark:border-zinc-800 pt-3.5">
              <span className="font-bold text-zinc-800 dark:text-white">Total Pembayaran</span>
              <span className="text-base font-bold text-brand-gold font-mono">{formatIDR(grandTotal)}</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
