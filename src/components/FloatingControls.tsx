import React, { useState, useEffect } from 'react';
import { Send, ArrowUp } from 'lucide-react';

export const FloatingControls: React.FC = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 pointer-events-auto">
      {/* WhatsApp Floating CTA */}
      <a
        href="https://wa.me/923417451712?text=Hi%20Parinda%20Befikr%20Travels!%20I%20want%20to%20inquire%20about%20a%20tour%20package."
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center justify-center p-4 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-2xl shadow-emerald-500/40 transition-all duration-300 transform hover:scale-110 active:scale-95"
        title="Chat on WhatsApp"
      >
        <Send className="w-6 h-6 fill-current" />
        
        {/* Pulse Ring */}
        <span className="absolute -inset-1 rounded-full bg-emerald-500 opacity-40 animate-ping pointer-events-none" />

        {/* Tooltip */}
        <span className="absolute right-full mr-3 bg-slate-900 text-white text-xs font-bold px-3 py-1.5 rounded-xl shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-slate-800">
          Chat With Us on WhatsApp
        </span>
      </a>

      {/* Back to Top */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="p-3.5 rounded-full bg-slate-900 dark:bg-slate-800 hover:bg-red-600 dark:hover:bg-red-600 text-white shadow-xl border border-slate-700 transition-all transform hover:scale-105 active:scale-95 animate-in fade-in duration-200"
          title="Back to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
};
