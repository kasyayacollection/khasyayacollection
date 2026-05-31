import React, { useState } from 'react';
import { BlogPost } from '../types';
import { DUMMY_BLOGS } from '../data';
import { Calendar, User, Clock, ArrowLeft, ArrowRight, Share2, Bookmark } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function BlogView() {
  const [selectedBlog, setSelectedBlog] = useState<BlogPost | null>(null);
  const [bookmarked, setBookmarked] = useState<string[]>([]);
  const [showShareToast, setShowShareToast] = useState(false);

  const handleToggleBookmark = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (bookmarked.includes(id)) {
      setBookmarked(prev => prev.filter(b => b !== id));
    } else {
      setBookmarked(prev => [...prev, id]);
    }
  };

  const handleShare = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(`${window.location.origin}/#blog-${id}`);
    setShowShareToast(true);
    setTimeout(() => {
      setShowShareToast(false);
    }, 2500);
  };

  // 1. Dynamic Reader View
  if (selectedBlog) {
    return (
      <div id="blog-reader-view" className="max-w-3xl mx-auto px-4 py-24 mt-16 font-sans">
        
        {/* Back Button */}
        <button
          id="btn-back-to-blogs"
          onClick={() => setSelectedBlog(null)}
          className="flex items-center gap-2 text-xs font-semibold text-zinc-500 hover:text-brand-gold mb-8 cursor-pointer select-none"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Jurnal Fashion</span>
        </button>

        <article className="space-y-8">
          {/* Header Metadata */}
          <div className="space-y-3.5 text-center sm:text-left select-none">
            <span className="text-[10px] uppercase font-bold tracking-widest text-brand-gold bg-brand-gold/10 px-3 py-1 rounded-full w-fit">
              {selectedBlog.category}
            </span>
            <h1 className="font-serif text-2xl sm:text-4xl font-bold text-brand-dark dark:text-white leading-tight">
              {selectedBlog.title}
            </h1>
            
            {/* Metadata bar */}
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs text-zinc-400 font-sans border-b border-zinc-100 dark:border-zinc-850 pb-5 pt-2">
              <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4 text-brand-gold" /> {selectedBlog.date}</span>
              <span>•</span>
              <span className="flex items-center gap-1.5"><User className="w-4 h-4 text-brand-gold" /> Oleh {selectedBlog.author}</span>
              <span>•</span>
              <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-brand-gold" /> {selectedBlog.readTime}</span>
            </div>
          </div>

          {/* Featured Header Illustration image */}
          <div className="w-full aspect-[16/9] rounded-3xl overflow-hidden bg-zinc-100 border relative">
            <img
              src={selectedBlog.image}
              alt={selectedBlog.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Rich Content prose text body */}
          <div className="text-zinc-650 dark:text-zinc-250 leading-relaxed font-light text-sm sm:text-base space-y-6 text-justify whitespace-pre-line font-sans">
            {selectedBlog.content}
          </div>

        </article>

        {/* Share Feedback Toast */}
        <div className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-50 bg-brand-dark border-brand-gold border px-6 py-3.5 rounded-full text-white text-xs flex items-center gap-2.5 shadow-2xl transition-all duration-305 ${
          showShareToast ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
        }`}>
          <span>Tautan artikel berhasil disalin ke papan klip! ✨</span>
        </div>

      </div>
    );
  }

  // 2. Default Blogs List Grid View
  return (
    <div id="blog-list-view" className="max-w-7xl mx-auto px-4 md:px-8 py-20 mt-16 font-sans">
      
      {/* View Title */}
      <div className="text-center max-w-xl mx-auto mb-16 select-none">
        <span className="text-xs uppercase font-bold tracking-widest text-[#C8A97E]">Khasyaya Jurnal Jilbab</span>
        <h2 className="font-serif text-3xl md:text-4xl font-bold dark:text-white mt-1.5 mb-3">Blog Mode Muslimah</h2>
        <div className="h-0.5 w-16 bg-brand-gold mx-auto mb-4" />
        <p className="text-xs text-zinc-500 font-light leading-relaxed">
          Temukan tips busana ramah cuaca, inspirasi gaun kondangan, dan tren pashmina syar’i penutup dada.
        </p>
      </div>

      {/* Blogs Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {DUMMY_BLOGS.map((blog) => {
          const isBookmarked = bookmarked.includes(blog.id);
          return (
            <div
              key={blog.id}
              onClick={() => {
                setSelectedBlog(blog);
                window.scrollTo({ top: 120, behavior: 'smooth' });
              }}
              className="bg-white dark:bg-zinc-900 border border-brand-cream/15 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:border-brand-gold/20 transition-all duration-300 flex flex-col cursor-pointer group h-full relative"
            >
              {/* Card visual banner */}
              <div className="aspect-[16/10] w-full bg-zinc-50 overflow-hidden relative">
                <img
                  src={blog.image}
                  alt={blog.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top transition duration-700 group-hover:scale-105"
                />
                
                {/* Float Category layout button */}
                <span className="absolute top-4 left-4 bg-white/90 dark:bg-zinc-800/95 font-semibold text-[9px] px-3 py-1 rounded-full uppercase tracking-wider text-brand-gold-dark border">
                  {blog.category}
                </span>

                {/* Float interactive bookmark icon */}
                <button
                  id={`btn-bookmark-blog-${blog.id}`}
                  onClick={(e) => handleToggleBookmark(blog.id, e)}
                  className="absolute top-4 right-4 z-10 p-2 bg-white/90 dark:bg-zinc-800/95 shadow-md hover:bg-white text-zinc-400 hover:text-brand-gold rounded-full cursor-pointer transition"
                  title="Simpan Jurnal"
                >
                  <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-brand-gold text-brand-gold' : 'text-zinc-400'}`} />
                </button>
              </div>

              {/* Card Contents */}
              <div className="p-6 flex flex-col flex-1">
                {/* Metadata Row */}
                <div className="flex gap-4 text-[10px] text-zinc-400 font-sans font-medium mb-3 select-none">
                  <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {blog.date}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {blog.readTime}</span>
                </div>

                {/* Article Title */}
                <h3 className="font-serif text-base font-bold text-brand-dark dark:text-zinc-100 group-hover:text-brand-gold transition-colors mb-2.5 line-clamp-2 leading-snug">
                  {blog.title}
                </h3>

                {/* Excerpt Summary */}
                <p className="text-[11px] leading-relaxed text-zinc-400 font-light line-clamp-3 mb-5 font-sans">
                  {blog.excerpt}
                </p>

                {/* Bottom Trigger button */}
                <div className="mt-auto flex justify-between items-center select-none pt-4 border-t border-zinc-100 dark:border-zinc-850">
                  <span className="text-[10px] font-semibold tracking-wider text-brand-gold-dark group-hover:text-brand-gold transition uppercase flex items-center gap-1.5">
                    <span>Baca Selengkapnya</span>
                    <ArrowRight className="w-3.5 h-3.5 animate-pulse" />
                  </span>
                  
                  <button
                    id={`btn-share-blog-${blog.id}`}
                    onClick={(e) => handleShare(blog.id, e)}
                    className="p-2 text-zinc-400 hover:text-brand-gold-dark rounded-full cursor-pointer hover:bg-zinc-50 dark:hover:bg-zinc-800"
                    title="Bagikan Tautan"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}
