import React, { useState } from 'react';
import { Mail, Check, Phone, MapPin, Instagram, Facebook, Clock, ShieldCheck, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FooterProps {
  onNavigate: (view: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setIsSubscribed(true);
    setEmail('');
    setTimeout(() => {
      setIsSubscribed(false);
    }, 6000);
  };

  return (
    <footer id="app-footer" className="bg-brand-dark text-zinc-300 font-sans border-t border-brand-gold/20 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-4 gap-12 text-sm">
        
        {/* Brand Information Column */}
        <div className="flex flex-col gap-4">
          <h3 className="font-serif text-2xl text-brand-cream tracking-wider font-semibold">
            Khasyaya <span className="text-brand-gold text-lg block italic font-normal">Collection</span>
          </h3>
          <p className="text-zinc-400 leading-relaxed font-light text-xs">
            Menghadirkan pesona syar'i moderen bernilai luxury murni. Setiap helai dirajut dengan cinta demi mempersembahkan kesopanan tertinggi bagi wanita muslimah Indonesia. Beauty in Modesty.
          </p>
          <div className="flex items-center gap-3 mt-4 text-xs font-mono text-zinc-400">
            <Clock className="w-4 h-4 text-brand-gold shrink-0" />
            <span>Setiap hari: 08.00 - 20.00 WIB</span>
          </div>
          <div className="flex items-center gap-3 text-xs text-zinc-400">
            <Phone className="w-4 h-4 text-brand-gold shrink-0" />
            <a href="https://wa.me/6281234567890" target="_blank" className="hover:text-brand-gold transition-colors">
              +62 812-3456-7890
            </a>
          </div>
        </div>

        {/* Navigation Quick Links Column */}
        <div>
          <h4 className="text-brand-cream uppercase font-semibold text-xs tracking-widest mb-6 border-b border-brand-gold/10 pb-2">
            Navigasi Toko
          </h4>
          <ul className="flex flex-col gap-3.5">
            {['Beranda', 'Katalog', 'Tentang Kami', 'Blog Fashion', 'Kontak Us'].map((item) => {
              const viewMap: { [key: string]: string } = {
                'Beranda': 'home',
                'Katalog': 'catalog',
                'Tentang Kami': 'about',
                'Blog Fashion': 'blog',
                'Kontak Us': 'contact'
              };
              return (
                <li key={item}>
                  <button
                    id={`footer-nav-${viewMap[item]}`}
                    onClick={() => onNavigate(viewMap[item])}
                    className="hover:text-brand-gold text-zinc-400 transition-colors text-xs text-left cursor-pointer transition-transform duration-200 hover:translate-x-1 inline-block"
                  >
                    {item}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Interactive VVIP Newsletter Column */}
        <div>
          <h4 className="text-brand-cream uppercase font-semibold text-xs tracking-widest mb-6 border-b border-brand-gold/10 pb-2">
            VVIP Newsletter
          </h4>
          <p className="text-xs text-zinc-400 leading-relaxed mb-4 mb-5">
            Gabung bersama ribuan Ukhti lainnya untuk mendapatkan info diskon kilat, rilis produk edisi terbatas syar'i, dan tips fashion harian.
          </p>
          
          <AnimatePresence mode="wait">
            {!isSubscribed ? (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubscribe}
                className="flex flex-col gap-2"
              >
                <div className="relative">
                  <input
                    id="footer-email-input"
                    type="email"
                    required
                    placeholder="Alamat Email Anda"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full text-xs px-4 py-3 bg-zinc-800 border border-zinc-700 focus:border-brand-gold rounded-lg text-white"
                  />
                  <button
                    id="footer-subscribe-btn"
                    type="submit"
                    className="absolute right-2 top-1.5 p-1.5 bg-brand-gold hover:bg-brand-gold-dark text-white rounded cursor-pointer transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                  </button>
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="bg-brand-gold/15 border border-brand-gold/30 p-3.5 rounded-lg text-xs flex items-start gap-2.5"
              >
                <Check className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-brand-cream mb-0.5">Syukran Jazakillah!</p>
                  <p className="text-zinc-400 text-[11px] leading-relaxed">
                    E-mail Ukhti telah terdaftar dalam antrean prioritas voucher promo Khasyaya.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex gap-4 mt-8">
            <a href="https://instagram.com" target="_blank" className="p-2.5 bg-zinc-800 hover:bg-brand-gold hover:text-white rounded-lg transition-colors cursor-pointer" aria-label="Instagram">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="https://facebook.com" target="_blank" className="p-2.5 bg-zinc-800 hover:bg-brand-gold hover:text-white rounded-lg transition-colors cursor-pointer" aria-label="Facebook">
              <Facebook className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* GPS Map Embed & Address Column */}
        <div className="flex flex-col gap-4">
          <h4 className="text-brand-cream uppercase font-semibold text-xs tracking-widest border-b border-brand-gold/10 pb-2">
            Butik Kami
          </h4>
          <div className="flex items-start gap-2.5 text-zinc-400 text-xs">
            <MapPin className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
            <span>Khasyaya Mansion No.15, Kebayoran Baru, Jakarta Selatan, 12110</span>
          </div>
          {/* Real responsive low-overhead Map Embed */}
          <div className="w-full h-32 rounded-xl overflow-hidden border border-zinc-700/50 mt-1 relative group">
            <iframe
              id="google-maps"
              title="Khasyaya Collection Boutique Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.2539660309255!2d106.79782531086053!3d-6.230214393731804!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f166b177e609%3A0xe54e1d6706e57dfc!2sKebayoran%20 Baru%2C%20Kec.%20Kby.%20Baru%2C%20Kota%20Jakarta%20Selatan%2C%20Daerah%20Khusus%20Ibukota%20Jakarta!5e0!3m2!1sid!2sid!4v1717140000000!5m2!1sid!2sid"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale brightness-90 contrast-125 opacity-80 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-300"
            ></iframe>
          </div>
        </div>

      </div>

      {/* Trust Signatures and Copyright Bar */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-16 pt-8 border-t border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-wrap gap-6 items-center">
          <div className="flex items-center gap-2 text-xs text-zinc-400">
            <ShieldCheck className="w-5 h-5 text-brand-gold" />
            <span>Lolos Uji Halal & Syar'i</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-zinc-400">
            <Award className="w-5 h-5 text-brand-gold" />
            <span>Bahan Serat Alami Premium</span>
          </div>
        </div>
        
        <p className="text-[11px] text-zinc-500 font-light text-center md:text-right">
          © 2026 Khasyaya Collection. All Rights Reserved. Crafted for Modern Muslimah.
        </p>
      </div>
    </footer>
  );
}
