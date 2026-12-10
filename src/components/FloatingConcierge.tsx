import { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { STORE_INFO } from '../data/seedData';

export function FloatingConcierge() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
          className="w-10 h-10 rounded-full bg-[#121215]/90 backdrop-blur-md border border-white/[0.14] text-[#FAFAFA] hover:border-[#D4AF37] hover:text-[#D4AF37] shadow-lg inline-flex items-center justify-center transition-colors"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      <a
        href={STORE_INFO.whatsappBaseUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Toshal Watches on WhatsApp"
        className="group inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#121215]/95 backdrop-blur-md border border-[#D4AF37]/45 text-[#FAFAFA] hover:bg-[#D4AF37] hover:text-[#09090B] shadow-[0_12px_36px_rgba(0,0,0,0.75)] transition-all"
      >
        <MessageCircle className="w-4 h-4 text-[#D4AF37] group-hover:text-[#09090B] transition-colors" />
        <span className="text-xs font-semibold hidden sm:inline">WhatsApp Concierge</span>
      </a>
    </div>
  );
}
