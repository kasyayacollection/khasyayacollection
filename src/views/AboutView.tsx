import { Award, Leaf, Heart, ShieldCheck } from 'lucide-react';
import { ABOUT_BOUTIQUE_SRC } from '../data';

export default function AboutView() {
  return (
    <div id="about-view" className="max-w-7xl mx-auto px-4 md:px-8 py-20 mt-16 font-sans">
      
      {/* Page Header */}
      <div className="text-center max-w-xl mx-auto mb-16 select-none">
        <span className="text-xs uppercase font-bold tracking-widest text-[#C8A97E]">Sejarah Butik</span>
        <h2 className="font-serif text-3xl md:text-4xl font-bold dark:text-white mt-1.5 mb-3">Tentang Khasyaya</h2>
        <div className="h-0.5 w-16 bg-brand-gold mx-auto mb-4" />
        <p className="text-xs text-zinc-500 font-light leading-relaxed">
          Dedikasi kami dalam menemani perjalanan kualitatif busana syar'i modern wanita Indonesia.
        </p>
      </div>

      {/* Grid: Story Box & Image */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-24">
        {/* Left: Boutique interior photo presentation block */}
        <div className="aspect-square w-full rounded-3xl overflow-hidden bg-zinc-150 border border-brand-cream/40 shadow-lg relative max-w-md mx-auto lg:max-w-none">
          <img
            src={ABOUT_BOUTIQUE_SRC}
            alt="Interior Butik Khasyaya"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Right: History narrative text */}
        <div className="space-y-6 text-sm leading-relaxed text-justify text-zinc-600 dark:text-zinc-300 font-light">
          <h3 className="font-serif text-2xl font-semibold text-brand-dark dark:text-brand-cream text-left leading-tight">
            Keanggunan yang Santun, Dirajut dengan Iman
          </h3>
          <p>
            Khasyaya Collection diinisiasi pada awal tahun 2018 dengan niat tulus menyebarkan nilai moral berbusana syar'i yang menutup aurat sempurna, sekaligus mengembuskan napas estetika modern yang elegan, glamor, dan anggun.
          </p>
          <p>
            Bermula dari sebuah butik kecil pengerajin rumahan di pinggiran Jakarta, kami berkomitmen hanya menggunakan serat kain mulberry silk murni, linen rami, dan ceruti premium impor demi menjaga sirkulasi udara optimal di iklim cuaca tropis khatulistiwa. Kami percaya, kecantikan sejati seorang wanita mulia bermuara dari kesantunan sikap dan keberkahan busana yang digunakannya.
          </p>
          <p>
            Kini, Khasyaya dipercaya melayani puluhan ribu pelanggan setia di seluruh penjuru kepulauan Nusantara, mengawal keanggunan istimewa para muslimah muslimah modern baik di hari pengajian mingguan, aktivitas profesional kantoran, hingga kemeriahan kondangan agung keluarga.
          </p>
        </div>
      </div>

      {/* Vision & Mission grid boxes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24 max-w-5xl mx-auto text-xs sm:text-sm font-sans font-light">
        
        {/* Vision card */}
        <div className="bg-white dark:bg-zinc-900 border border-brand-cream/15 p-8 rounded-3xl space-y-4">
          <h3 className="font-serif text-xl font-bold text-brand-gold-dark dark:text-brand-cream flex items-center gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-2.5">
            <span>VISI KAMI</span>
          </h3>
          <p className="leading-relaxed text-zinc-500 dark:text-zinc-400">
            Menjadi pelopor butik fashion muslimah syar'i modern nomor satu di Indonesia yang sukses memadupadankan kehormatan kesantunan berbusana syar'i murni dengan mutu kemewahan berskala internasional.
          </p>
        </div>

        {/* Mission card */}
        <div className="bg-white dark:bg-zinc-900 border border-brand-cream/15 p-8 rounded-3xl space-y-4">
          <h3 className="font-serif text-xl font-bold text-brand-gold-dark dark:text-brand-cream flex items-center gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-2.5">
            <span>MISI KAMI</span>
          </h3>
          <ul className="space-y-2 text-zinc-500 dark:text-zinc-400">
            <li className="flex gap-2.5 items-start">
              <span className="text-brand-gold font-bold">1.</span>
              <span>Menjamin kepatuhan longgar (loose fit A-line) busana aman dari lekuk bayang tubuh.</span>
            </li>
            <li className="flex gap-2.5 items-start">
              <span className="text-brand-gold font-bold">2.</span>
              <span>Menyediakan kualitas serat benang ramah kulit yang menyerap keringat optimal.</span>
            </li>
            <li className="flex gap-2.5 items-start">
              <span className="text-brand-gold font-bold">3.</span>
              <span>Memberikan pelayanan ramah, bersahabat, and terpercaya dengan standar pengerjaan butik eksklusif.</span>
            </li>
          </ul>
        </div>

      </div>

      {/* Brand values highlights */}
      <div className="border-t border-zinc-150 dark:border-zinc-850 pt-20">
        <div className="text-center max-w-xl mx-auto mb-16 select-none">
          <span className="text-xs uppercase font-bold tracking-widest text-[#C8A97E]">Kualitas Utama</span>
          <h2 className="font-serif text-2xl md:text-3xl font-semibold dark:text-white mt-1">Nilai Dan Integritas Butik</h2>
          <div className="h-0.5 w-16 bg-brand-gold mx-auto mt-3" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center text-xs sm:text-sm font-sans font-light">
          
          <div className="space-y-3.5 flex flex-col items-center">
            <div className="p-4 bg-brand-cream/35 dark:bg-zinc-800 text-brand-gold-dark rounded-full w-fit">
              <ShieldCheck className="w-6 h-6 shrink-0" />
            </div>
            <h4 className="font-serif text-base font-bold dark:text-white">Syar'i Garansi Utama</h4>
            <p className="text-zinc-400 leading-relaxed max-w-xs">Pengawasan ketat memastikan gaun longgar tidak membentuk pinggul aman melampaui standar muamalah syariat.</p>
          </div>

          <div className="space-y-3.5 flex flex-col items-center">
            <div className="p-4 bg-brand-cream/35 dark:bg-zinc-800 text-brand-gold-dark rounded-full w-fit">
              <Leaf className="w-6 h-6 shrink-0" />
            </div>
            <h4 className="font-serif text-base font-bold dark:text-white">Serat Benang Alami</h4>
            <p className="text-zinc-400 leading-relaxed max-w-xs">Pemilihan prioritas katun slub, crinkle linen, dan mulberry silk premium demi serat pendingin kulit bermutu tinggi.</p>
          </div>

          <div className="space-y-3.5 flex flex-col items-center">
            <div className="p-4 bg-brand-cream/35 dark:bg-zinc-800 text-brand-gold-dark rounded-full w-fit">
              <Award className="w-6 h-6 shrink-0" />
            </div>
            <h4 className="font-serif text-base font-bold dark:text-white">Jahitan Halus Butik</h4>
            <p className="text-zinc-400 leading-relaxed max-w-xs">Sentuhan kelim super halus dan detail ruffles jahit lipit tanpa benang obras acak-acakan di luar.</p>
          </div>

          <div className="space-y-3.5 flex flex-col items-center">
            <div className="p-4 bg-brand-cream/35 dark:bg-zinc-800 text-brand-gold-dark rounded-full w-fit">
              <Heart className="w-6 h-6 shrink-0" />
            </div>
            <h4 className="font-serif text-base font-bold dark:text-white">Sikap Melayani Ukhti</h4>
            <p className="text-zinc-400 leading-relaxed max-w-xs">Komitmen mendengarkan keluhan kustomisasi tinggi atau penukaran size tulus ikhlas penuh tanggung jawab.</p>
          </div>

        </div>
      </div>

    </div>
  );
}
