import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, Sparkles, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { WatchImage } from './WatchImage';
import { formatNpr, getCategoryLabel, getEffectivePrice } from '../utils/commerce';

export function SearchModal() {
  const { products, searchOpen, setSearchOpen } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(!searchOpen);
      } else if (e.key === 'Escape' && searchOpen) {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [searchOpen, setSearchOpen]);

  useEffect(() => {
    if (searchOpen) {
      setQuery('');
      const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
      return () => window.clearTimeout(timer);
    }
  }, [searchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return products.filter((p) => p.isFeatured || p.isLuxury).slice(0, 6);
    }
    return products
      .filter((p) => {
        const hay = `${p.title} ${p.brand} ${p.sku} ${p.movement} ${p.material} ${p.category}`.toLowerCase();
        return hay.includes(q);
      })
      .slice(0, 8);
  }, [products, query]);

  if (!searchOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-14 sm:pt-24 px-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Search timepieces"
      onClick={() => setSearchOpen(false)}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-[#121215] border border-white/[0.12] shadow-[0_30px_100px_rgba(0,0,0,0.85)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Header */}
        <div className="flex items-center gap-3 px-4 sm:px-5 py-4 border-b border-white/[0.08]">
          <Search className="w-4 h-4 text-[#D4AF37] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by watch name, brand, movement, or SKU..."
            className="flex-1 bg-transparent text-sm sm:text-base text-[#FAFAFA] placeholder:text-[#71717A] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-xs text-[#A1A1AA] hover:text-[#FAFAFA] px-2 py-1 rounded"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
            className="w-8 h-8 rounded-lg border border-white/[0.1] text-[#A1A1AA] hover:text-[#FAFAFA] hover:border-white/25 inline-flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Trending Chips */}
        <div className="px-4 sm:px-5 py-2.5 bg-[#0E0E11] border-b border-white/[0.06] flex flex-wrap items-center gap-2">
          <span className="text-[11px] uppercase tracking-[0.12em] text-[#71717A] flex items-center gap-1 mr-1">
            <Sparkles className="w-3 h-3 text-[#D4AF37]" />
            Quick:
          </span>
          {['Automatic', 'Seiko', 'Tissot', 'Wall Clock', 'Sapphire'].map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => setQuery(term)}
              className="px-2.5 py-1 text-xs rounded-md bg-white/[0.04] border border-white/[0.08] text-[#D4D4D8] hover:border-[#D4AF37]/50 hover:text-[#D4AF37] transition-colors"
            >
              {term}
            </button>
          ))}
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto divide-y divide-white/[0.06]">
          {results.length === 0 ? (
            <div className="py-12 px-6 text-center space-y-2">
              <p className="text-sm font-medium text-[#FAFAFA]">
                No timepieces matched &ldquo;{query}&rdquo;
              </p>
              <p className="text-xs text-[#A1A1AA]">
                Try searching for Automatic, Quartz, Walnut, or browse the full catalog.
              </p>
            </div>
          ) : (
            results.map((item) => (
              <Link
                key={item.id}
                to={`/product/${item.slug}`}
                onClick={() => setSearchOpen(false)}
                className="flex items-center gap-4 px-4 sm:px-5 py-3.5 hover:bg-white/[0.03] transition-colors group"
              >
                <div className="w-14 h-14 rounded-lg overflow-hidden bg-[#0E0E11] border border-white/[0.08] shrink-0">
                  <WatchImage
                    src={item.images[0]}
                    alt={item.title}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 text-[11px] text-[#A1A1AA]">
                    <span className="text-[#D4AF37] font-medium">{item.brand}</span>
                    <span>·</span>
                    <span>{getCategoryLabel(item.category)}</span>
                    <span>·</span>
                    <span className="font-mono">{item.sku}</span>
                  </div>
                  <p className="text-sm font-semibold text-[#FAFAFA] group-hover:text-[#D4AF37] transition-colors truncate mt-0.5">
                    {item.title}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-semibold text-[#FAFAFA] tabular-nums">
                    {formatNpr(getEffectivePrice(item))}
                  </p>
                  <span className="inline-flex items-center gap-1 text-[11px] text-[#A1A1AA] group-hover:text-[#D4AF37]">
                    Inspect <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </Link>
            ))
          )}
        </div>

        <div className="px-4 sm:px-5 py-3 bg-[#0E0E11] border-t border-white/[0.08] flex items-center justify-between text-xs text-[#71717A]">
          <span>Press ESC to close</span>
          <Link
            to="/shop"
            onClick={() => setSearchOpen(false)}
            className="text-[#D4AF37] hover:underline inline-flex items-center gap-1 font-medium"
          >
            Browse All Timepieces <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}
