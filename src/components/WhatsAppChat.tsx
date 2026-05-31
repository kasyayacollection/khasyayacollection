import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, X, Send, Check } from 'lucide-react';

export default function WhatsAppChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [showNotification, setShowNotification] = useState(false);

  useEffect(() => {
    // Show supportive notification after 5 seconds to invite user to chat
    const timer = setTimeout(() => {
      setShowNotification(true);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/6281234567890?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
    setMessage('');
    setIsOpen(false);
  };

  const handleDirectClick = () => {
    setIsOpen(!isOpen);
    setShowNotification(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 font-sans">
      <AnimatePresence>
        {/* Help Bubble Notification */}
        {showNotification && !isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="absolute bottom-16 right-0 mb-2 w-72 bg-white dark:bg-zinc-800 p-4 rounded-2xl shadow-xl border border-brand-cream/40 dark:border-zinc-700 pointer-events-auto"
          >
            <div className="flex justify-between items-start mb-1">
              <span className="text-xs text-brand-gold font-semibold uppercase tracking-wider">Tanya Kostum Advisor</span>
              <button 
                id="close-wa-notif"
                onClick={() => setShowNotification(false)}
                className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
              Assalamualaikum ukhti, butuh rekomendasi ukuran gamis atau konsultasi bahan khimar? Chat kami sekarang yuk! ✨
            </p>
            <div className="mt-2.5 flex justify-end">
              <button 
                id="btn-wa-notif"
                onClick={() => {
                  setIsOpen(true);
                  setShowNotification(false);
                }}
                className="text-[11px] font-medium text-brand-gold-dark hover:text-brand-gold hover:underline cursor-pointer"
              >
                Konsultasikan Sekarang
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {/* Main WhatsApp Window */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="absolute bottom-16 right-0 w-80 bg-white dark:bg-zinc-900 rounded-3xl shadow-2xl overflow-hidden border border-brand-cream/30 dark:border-zinc-800"
          >
            {/* Header */}
            <div className="bg-brand-dark text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 bg-brand-cream text-brand-dark font-serif rounded-full flex items-center justify-center font-semibold border border-brand-gold">
                    KC
                  </div>
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border border-white"></span>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-brand-cream font-serif">Khasyaya Care</h4>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] text-zinc-400">Aktif • Advisor Mode</span>
                  </div>
                </div>
              </div>
              <button 
                id="close-wa-box"
                onClick={() => setIsOpen(false)}
                className="p-1 text-zinc-400 hover:text-white rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Body */}
            <div className="p-4 bg-brand-light dark:bg-zinc-950 min-h-[180px] flex flex-col gap-3 max-h-[250px] overflow-y-auto">
              <div className="bg-zinc-100 dark:bg-zinc-800 p-3 rounded-2xl rounded-tl-none max-w-[85%] self-start">
                <p className="text-xs text-zinc-800 dark:text-zinc-200 leading-relaxed">
                  Assalamualaikum Warahmatullahi Wabarakatuh ✨
                </p>
              </div>
              <div className="bg-zinc-100 dark:bg-zinc-800 p-3 rounded-2xl rounded-tl-none max-w-[85%] self-start">
                <p className="text-xs text-zinc-800 dark:text-zinc-200 leading-relaxed">
                  Ada yang bisa kami bantu hari ini? Kami siap melayani tanya jawab ukuran, pemesanan kustomisasi, maupun informasi ketersediaan warna jilbab.
                </p>
                <span className="text-[9px] text-zinc-400 mt-1 block text-right">08:00</span>
              </div>
            </div>

            {/* Footer Form */}
            <form onSubmit={handleSendMessage} className="p-3 border-t border-zinc-100 dark:border-zinc-800 flex gap-2 items-center bg-white dark:bg-zinc-900">
              <input
                id="input-wa-msg"
                type="text"
                placeholder="Tulis pesan konsultasimu..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="flex-1 text-xs px-3 py-2.5 bg-zinc-50 dark:bg-zinc-800 rounded-full focus:bg-white focus:ring-1 focus:ring-brand-gold dark:text-white dark:focus:bg-zinc-800"
              />
              <button
                id="btn-send-wa"
                type="submit"
                className="p-2.5 bg-green-500 hover:bg-green-600 text-white rounded-full transition-colors flex items-center justify-center cursor-pointer"
                aria-label="Kirim ke WhatsApp"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button */}
      <motion.button
        id="btn-whatsapp-floating"
        onClick={handleDirectClick}
        className="p-4 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-xl flex items-center justify-center cursor-pointer transition-transform"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Hubungi Admin WhatsApp"
      >
        <MessageCircle className="w-6 h-6 shrink-0" />
      </motion.button>
    </div>
  );
}
