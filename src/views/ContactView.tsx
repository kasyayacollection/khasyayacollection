import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, Check, MessageSquare, Instagram, Facebook } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function ContactView() {
  const [form, setForm] = useState({ name: '', email: '', wa: '', message: '' });
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    
    // Simulate API contact trigger
    setIsSent(true);
    setForm({ name: '', email: '', wa: '', message: '' });
    
    setTimeout(() => {
      setIsSent(false);
    }, 5000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div id="contact-view" className="max-w-7xl mx-auto px-4 md:px-8 py-20 mt-16 font-sans">
      
      {/* Title */}
      <div className="text-center max-w-xl mx-auto mb-16 select-none">
        <span className="text-xs uppercase font-bold tracking-widest text-[#C8A97E]">Kontak Kami</span>
        <h2 className="font-serif text-3xl md:text-4xl font-bold dark:text-white mt-1.5 mb-3">Hubungi Khasyaya</h2>
        <div className="h-0.5 w-16 bg-brand-gold mx-auto mb-4" />
        <p className="text-xs text-zinc-500 font-light leading-relaxed">
          Kami siap melayani saran, kritik, konsultas kain, maupun kebutuhan reseller/agen di kota Anda.
        </p>
      </div>

      {/* Grid: Details VS Form Inputs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        
        {/* Left Side: Contact Information Cards */}
        <div className="space-y-6 text-xs sm:text-sm font-sans font-light">
          <h3 className="font-serif text-2xl font-semibold text-brand-dark dark:text-brand-cream leading-tight mb-4 text-left select-none">
            Layanan Pelanggan Butik Utama Khasyaya
          </h3>
          <p className="text-zinc-500 dark:text-zinc-300 leading-relaxed mb-6">
            Ada kendala saat berbelanja, butuh size kustom, atau tertarik menjalin kemitraan keagenan? Jangan sungkan menghubungi kami melalui pilihan saluran di bawah ini.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* Call card */}
            <div className="bg-white dark:bg-zinc-900 border border-brand-cream/10 p-5 rounded-2xl flex items-start gap-4">
              <div className="p-3 bg-brand-cream/35 text-brand-gold-dark dark:bg-zinc-800 rounded-xl">
                <Phone className="w-5 h-5 shrink-0" />
              </div>
              <div className="space-y-1">
                <h4 className="font-serif text-xs font-bold dark:text-white">HOTLINE WHATSAPP</h4>
                <a href="https://wa.me/6281234567890" target="_blank" className="text-zinc-400 font-mono hover:text-brand-gold transition duration-200 block text-xs">
                  +62 812-3456-7890
                </a>
                <span className="text-[10px] text-zinc-400 block font-sans">Senin-Minggu: 08.00 - 20.00 WIB</span>
              </div>
            </div>

            {/* Email card */}
            <div className="bg-white dark:bg-zinc-900 border border-brand-cream/10 p-5 rounded-2xl flex items-start gap-4">
              <div className="p-3 bg-brand-cream/35 text-brand-gold-dark dark:bg-zinc-800 rounded-xl">
                <Mail className="w-5 h-5 shrink-0" />
              </div>
              <div className="space-y-1">
                <h4 className="font-serif text-xs font-bold dark:text-white">SURAT ELEKTRONIK</h4>
                <span className="text-zinc-400 font-mono block text-xs">cs@khasyayacollection.com</span>
                <span className="text-[10px] text-zinc-400 block font-sans">Respon balik dalam waktu 24 jam</span>
              </div>
            </div>

            {/* Address card */}
            <div className="bg-white dark:bg-zinc-900 border border-brand-cream/10 p-5 rounded-2xl flex items-start gap-4 sm:col-span-2">
              <div className="p-3 bg-brand-cream/35 text-brand-gold-dark dark:bg-zinc-800 rounded-xl">
                <MapPin className="w-5 h-5 shrink-0" />
              </div>
              <div className="space-y-1">
                <h4 className="font-serif text-xs font-bold dark:text-white">BUTIK UTAMA</h4>
                <span className="text-zinc-400 block text-xs leading-relaxed">
                  Khasyaya Mansion No.15, Kebayoran Baru, Jakarta Selatan, Daerah Khusus Ibukota Jakarta 12110
                </span>
              </div>
            </div>

          </div>

          {/* Social connections block */}
          <div className="pt-6 border-t border-zinc-100 dark:border-zinc-850">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#C8A97E]">TEMUKAN KAMI DI MEDIA SOSIAL</span>
            <div className="flex gap-4 mt-3">
              <a href="https://instagram.com" target="_blank" className="p-3 bg-white hover:bg-brand-gold hover:text-white text-zinc-500 rounded-xl border border-zinc-150 transition-colors cursor-pointer" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://facebook.com" target="_blank" className="p-3 bg-white hover:bg-brand-gold hover:text-white text-zinc-500 rounded-xl border border-zinc-150 transition-colors cursor-pointer" aria-label="Facebook">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Right Side: Contact Form Input fields */}
        <div className="bg-white dark:bg-zinc-900 border border-brand-cream/15 p-6 md:p-8 rounded-3xl shadow-sm">
          <h3 className="font-serif text-xl font-bold dark:text-white mb-6 flex items-center gap-2 select-none">
            <MessageSquare className="w-5 h-5 text-brand-gold shrink-0" />
            <span>Kirim Pesan Langsung</span>
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
            
            {/* Name */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-form-name" className="text-[10px] text-zinc-400 font-bold uppercase">NAMA LENGKAP UKHTI</label>
              <input
                id="contact-form-name"
                name="name"
                type="text"
                required
                placeholder="e.g. Zulaikha"
                value={form.name}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 focus:border-brand-gold rounded-xl focus:bg-white dark:text-white"
              />
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-form-email" className="text-[10px] text-zinc-400 font-bold uppercase">ALAMAT EMAIL AKTIF</label>
              <input
                id="contact-form-email"
                name="email"
                type="email"
                required
                placeholder="e.g. zulaikha@gmail.com"
                value={form.email}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 focus:border-brand-gold rounded-xl focus:bg-white dark:text-white"
              />
            </div>

            {/* WhatsApp */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-form-wa" className="text-[10px] text-zinc-400 font-bold uppercase">NOMOR WHATSAPP (OPSIONAL)</label>
              <input
                id="contact-form-wa"
                name="wa"
                type="tel"
                placeholder="e.g. 081234567890"
                value={form.wa}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 focus:border-brand-gold rounded-xl focus:bg-white dark:text-white"
              />
            </div>

            {/* Message */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-form-message" className="text-[10px] text-zinc-400 font-bold uppercase">ISI PESAN PERTANYAAN</label>
              <textarea
                id="contact-form-message"
                name="message"
                required
                rows={4}
                placeholder="Tulis pesan pertanyaan mengenai spek ukuran baju, stok warna pashmina, dll..."
                value={form.message}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 focus:border-brand-gold rounded-xl focus:bg-white dark:text-white resize-none"
              />
            </div>

            {/* Send submit */}
            <div className="pt-2 select-none">
              <button
                id="btn-contact-submit"
                type="submit"
                className="w-full py-4 bg-brand-gold hover:bg-brand-gold-dark text-white rounded-xl text-xs uppercase font-semibold tracking-widest flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-sm"
              >
                <Send className="w-4 h-4 shrink-0" />
                <span>Kirimkan Pesan Saya</span>
              </button>
            </div>

            {/* Success feedback toast */}
            <AnimatePresence>
              {isSent && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="bg-brand-gold/15 border border-brand-gold/30 p-4 rounded-xl flex gap-3 text-[11px] text-zinc-800 dark:text-brand-cream leading-relaxed font-light"
                >
                  <Check className="w-5 h-5 text-[#C8A97E] shrink-0" />
                  <div>
                    <p className="font-semibold block text-xs">Syukran Jazakillah!</p>
                    <p className="text-zinc-500 dark:text-zinc-400 font-light mt-0.5">Pesan pertanyaan Ukhti telah terkirim ke server customer service butik Khasyaya. Kami akan merespon balik secepatnya.</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </form>
        </div>

      </div>

    </div>
  );
}
