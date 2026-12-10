import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { WatchImage } from './WatchImage';
import { formatNpr, getEffectivePrice } from '../utils/commerce';

export function WishlistDrawer() {
  const {
    products,
    wishlistIds,
    wishlistOpen,
    setWishlistOpen,
    toggleWishlist,
    addToCart,
    showToast,
  } = useStore();

  if (!wishlistOpen) return null;

  const savedProducts = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Saved timepieces"
      onClick={() => setWishlistOpen(false)}
    >
      <div
        className="w-full max-w-md bg-[#121215] border-l border-white/[0.1] h-full flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-white/[0.08] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Heart className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" />
            <h2 className="font-display text-xl font-semibold text-[#FAFAFA]">
              Saved Timepieces ({savedProducts.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setWishlistOpen(false)}
            aria-label="Close wishlist"
            className="w-9 h-9 rounded-lg border border-white/[0.1] text-[#A1A1AA] hover:text-[#FAFAFA] inline-flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {savedProducts.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/25 flex items-center justify-center mx-auto">
                <Heart className="w-5 h-5 text-[#D4AF37]" />
              </div>
              <p className="text-sm font-medium text-[#FAFAFA]">No saved timepieces yet</p>
              <p className="text-xs text-[#A1A1AA] max-w-xs mx-auto leading-relaxed">
                Tap the heart icon on any watch or wall clock to shortlist pieces for your Baneshwor visit.
              </p>
              <Link
                to="/shop"
                onClick={() => setWishlistOpen(false)}
                className="inline-flex items-center justify-center px-4 py-2.5 text-xs font-semibold bg-[#D4AF37] text-[#09090B] rounded-lg hover:bg-[#E2C258] transition-colors mt-2"
              >
                Explore Collection
              </Link>
            </div>
          ) : (
            savedProducts.map((item) => (
              <div
                key={item.id}
                className="p-3.5 rounded-xl bg-[#0B0B0E] border border-white/[0.08] flex gap-3.5"
              >
                <Link
                  to={`/product/${item.slug}`}
                  onClick={() => setWishlistOpen(false)}
                  className="w-20 h-20 rounded-lg overflow-hidden bg-[#121215] border border-white/[0.08] shrink-0"
                >
                  <WatchImage
                    src={item.images[0]}
                    alt={item.title}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover"
                  />
                </Link>
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] text-[#D4AF37] font-medium">{item.brand}</p>
                    <Link
                      to={`/product/${item.slug}`}
                      onClick={() => setWishlistOpen(false)}
                      className="text-sm font-semibold text-[#FAFAFA] hover:text-[#D4AF37] line-clamp-1"
                    >
                      {item.title}
                    </Link>
                    <p className="text-xs font-semibold text-[#FAFAFA] tabular-nums mt-1">
                      {formatNpr(getEffectivePrice(item))}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 mt-2">
                    <button
                      type="button"
                      disabled={item.stockQuantity <= 0}
                      onClick={() => {
                        addToCart(item, 1, false);
                        showToast(`Moved ${item.title} to your bag`, 'gold');
                      }}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#FAFAFA] text-[#09090B] rounded-md hover:bg-[#D4AF37] transition-colors disabled:opacity-40"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>{item.stockQuantity <= 0 ? 'Sold Out' : 'Add to Bag'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(item)}
                      aria-label={`Remove ${item.title} from wishlist`}
                      className="p-1.5 rounded-md border border-white/[0.1] text-[#A1A1AA] hover:text-rose-400 hover:border-rose-400/40 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
