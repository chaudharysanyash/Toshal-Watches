import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  Check,
  Heart,
  ShieldCheck,
  ShoppingBag,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { WatchImage } from './WatchImage';
import {
  formatNpr,
  getCategoryLabel,
  getEffectivePrice,
  isLuxuryEligible,
} from '../utils/commerce';

export function QuickViewModal() {
  const {
    quickViewProduct,
    closeQuickView,
    addToCart,
    openViewingModal,
    toggleWishlist,
    isWishlisted,
    settings,
    showToast,
  } = useStore();
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setSelectedImageIdx(0);
    setJustAdded(false);
  }, [quickViewProduct]);

  useEffect(() => {
    if (!quickViewProduct) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeQuickView();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [quickViewProduct, closeQuickView]);

  if (!quickViewProduct) return null;

  const product = quickViewProduct;
  const effectivePrice = getEffectivePrice(product);
  const hasDiscount =
    typeof product.discountedPriceNpr === 'number' &&
    product.discountedPriceNpr > 0 &&
    product.discountedPriceNpr < product.priceNpr;
  const luxury = isLuxuryEligible(product, settings.luxuryThresholdNpr);
  const outOfStock = product.stockQuantity <= 0;
  const wishlisted = isWishlisted(product.id);
  const images = product.images.length > 0 ? product.images : [''];

  const handleAdd = () => {
    if (outOfStock) return;
    addToCart(product, 1, false);
    setJustAdded(true);
    showToast(`Added ${product.title} to your bag`, 'gold');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view ${product.title}`}
      onClick={closeQuickView}
    >
      <div
        className="w-full max-w-4xl rounded-2xl bg-[#121215] border border-white/[0.12] shadow-[0_32px_100px_rgba(0,0,0,0.85)] overflow-hidden grid grid-cols-1 md:grid-cols-12 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left Image Gallery */}
        <div className="md:col-span-6 bg-[#0B0B0E] p-5 flex flex-col justify-between border-b md:border-b-0 md:border-r border-white/[0.08]">
          <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[#121215] border border-white/[0.08]">
            <WatchImage
              src={images[selectedImageIdx] ?? images[0]}
              alt={product.title}
              fallbackTitle={product.title}
              className="w-full h-full object-cover"
            />
            {luxury && (
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#09090B]/85 border border-[#D4AF37]/40 text-[10px] uppercase tracking-[0.14em] text-[#D4AF37] font-semibold">
                Collector&apos;s Edition
              </span>
            )}
          </div>

          {images.length > 1 && (
            <div className="mt-3 flex items-center gap-2">
              {images.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setSelectedImageIdx(idx)}
                  className={`w-16 h-12 rounded-lg overflow-hidden border transition-colors ${
                    selectedImageIdx === idx
                      ? 'border-[#D4AF37]'
                      : 'border-white/[0.08] opacity-65 hover:opacity-100'
                  }`}
                >
                  <WatchImage src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Details */}
        <div className="md:col-span-6 p-6 sm:p-7 flex flex-col">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.14em] text-[#D4AF37] font-medium">
                {product.brand} · {getCategoryLabel(product.category)}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#FAFAFA] mt-1 leading-tight">
                {product.title}
              </h2>
              <p className="text-xs font-mono text-[#71717A] mt-1">SKU: {product.sku}</p>
            </div>
            <button
              type="button"
              onClick={closeQuickView}
              aria-label="Close quick view"
              className="w-9 h-9 rounded-lg border border-white/[0.12] text-[#A1A1AA] hover:text-[#FAFAFA] hover:border-white/25 inline-flex items-center justify-center shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-4 flex items-baseline gap-3 tabular-nums">
            <span className="text-2xl font-semibold text-[#FAFAFA]">
              {formatNpr(effectivePrice)}
            </span>
            {hasDiscount && (
              <span className="text-sm text-[#71717A] line-through">
                {formatNpr(product.priceNpr)}
              </span>
            )}
          </div>

          <p className="mt-4 text-sm text-[#A1A1AA] leading-relaxed">{product.description}</p>

          {/* Compact Spec Grid */}
          <div className="mt-5 grid grid-cols-2 gap-2.5 text-xs">
            <div className="p-2.5 rounded-lg bg-[#0B0B0E] border border-white/[0.06]">
              <p className="text-[#71717A]">Movement</p>
              <p className="text-[#FAFAFA] font-medium mt-0.5">{product.movement}</p>
            </div>
            <div className="p-2.5 rounded-lg bg-[#0B0B0E] border border-white/[0.06]">
              <p className="text-[#71717A]">Case Diameter</p>
              <p className="text-[#FAFAFA] font-medium mt-0.5">{product.specs.diameterMm}</p>
            </div>
            <div className="p-2.5 rounded-lg bg-[#0B0B0E] border border-white/[0.06]">
              <p className="text-[#71717A]">Water Resistance</p>
              <p className="text-[#FAFAFA] font-medium mt-0.5">{product.specs.waterResistance}</p>
            </div>
            <div className="p-2.5 rounded-lg bg-[#0B0B0E] border border-white/[0.06]">
              <p className="text-[#71717A]">Crystal</p>
              <p className="text-[#FAFAFA] font-medium mt-0.5">{product.specs.glassType}</p>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2 text-xs text-emerald-400">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>{product.specs.warrantyPeriod}</span>
          </div>

          {/* Actions */}
          <div className="mt-auto pt-6 space-y-2.5">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                disabled={outOfStock}
                onClick={handleAdd}
                className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold rounded-lg transition-colors ${
                  justAdded
                    ? 'bg-[#D4AF37] text-[#09090B]'
                    : 'bg-[#FAFAFA] text-[#09090B] hover:bg-[#D4AF37] disabled:bg-white/10 disabled:text-[#71717A]'
                }`}
              >
                {justAdded ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Bag</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>{outOfStock ? 'Sold Out' : 'Add to Bag'}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                className={`w-11 h-11 rounded-lg border inline-flex items-center justify-center transition-colors ${
                  wishlisted
                    ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#D4AF37]'
                    : 'border-white/[0.12] text-[#FAFAFA] hover:border-[#D4AF37] hover:text-[#D4AF37]'
                }`}
              >
                <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  closeQuickView();
                  openViewingModal(product);
                }}
                className="inline-flex items-center gap-1.5 text-xs text-[#D4AF37] hover:underline font-medium"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book Baneshwor Viewing</span>
              </button>

              <Link
                to={`/product/${product.slug}`}
                onClick={closeQuickView}
                className="inline-flex items-center gap-1 text-xs text-[#A1A1AA] hover:text-[#FAFAFA]"
              >
                <span>Full Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
