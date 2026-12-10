import { Link } from 'react-router-dom';
import { GitCompareArrows, ShoppingBag, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { WatchImage } from './WatchImage';
import { formatNpr, getCategoryLabel, getEffectivePrice } from '../utils/commerce';

export function CompareModal() {
  const {
    products,
    compareIds,
    compareOpen,
    setCompareOpen,
    toggleCompare,
    clearCompare,
    addToCart,
    showToast,
  } = useStore();

  const compareProducts = products.filter((p) => compareIds.includes(p.id));

  if (compareProducts.length === 0) return null;

  return (
    <>
      {/* Floating Compare Bar */}
      {!compareOpen && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 px-4 w-full max-w-xl">
          <div className="rounded-2xl bg-[#121215]/95 backdrop-blur-md border border-[#D4AF37]/40 shadow-[0_18px_60px_rgba(0,0,0,0.85)] px-4 py-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <GitCompareArrows className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <span className="text-xs sm:text-sm font-medium text-[#FAFAFA] truncate">
                Compare Timepieces ({compareProducts.length}/3)
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={clearCompare}
                className="px-2.5 py-1.5 text-xs text-[#A1A1AA] hover:text-[#FAFAFA]"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => setCompareOpen(true)}
                className="px-3.5 py-1.5 text-xs font-semibold bg-[#D4AF37] text-[#09090B] rounded-lg hover:bg-[#E2C258] transition-colors"
              >
                Compare Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Side-by-Side Comparison Modal */}
      {compareOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Compare timepieces"
          onClick={() => setCompareOpen(false)}
        >
          <div
            className="w-full max-w-5xl rounded-2xl bg-[#121215] border border-white/[0.12] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-white/[0.08] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <GitCompareArrows className="w-4 h-4 text-[#D4AF37]" />
                <h2 className="font-display text-2xl font-semibold text-[#FAFAFA]">
                  Side-by-Side Horology Comparison
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCompareOpen(false)}
                aria-label="Close comparison"
                className="w-9 h-9 rounded-lg border border-white/[0.1] text-[#A1A1AA] hover:text-[#FAFAFA] inline-flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="overflow-x-auto overflow-y-auto p-6">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr>
                    <th className="w-36 pb-4 text-xs uppercase tracking-[0.12em] text-[#71717A] align-top">
                      Specification
                    </th>
                    {compareProducts.map((item) => (
                      <th key={item.id} className="pb-4 px-3 align-top">
                        <div className="relative rounded-xl bg-[#0B0B0E] border border-white/[0.08] p-3">
                          <button
                            type="button"
                            onClick={() => toggleCompare(item)}
                            aria-label={`Remove ${item.title} from comparison`}
                            className="absolute top-2 right-2 w-6 h-6 rounded-md bg-[#121215] border border-white/[0.1] text-[#A1A1AA] hover:text-rose-400 inline-flex items-center justify-center"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                          <div className="aspect-[4/3] rounded-lg overflow-hidden mb-3">
                            <WatchImage
                              src={item.images[0]}
                              alt={item.title}
                              fallbackTitle={item.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <p className="text-[11px] text-[#D4AF37] font-medium">{item.brand}</p>
                          <Link
                            to={`/product/${item.slug}`}
                            onClick={() => setCompareOpen(false)}
                            className="text-sm font-semibold text-[#FAFAFA] hover:text-[#D4AF37] line-clamp-2 mt-0.5 block"
                          >
                            {item.title}
                          </Link>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06] text-sm">
                  <tr>
                    <td className="py-3 text-xs text-[#A1A1AA]">Price</td>
                    {compareProducts.map((item) => (
                      <td key={item.id} className="py-3 px-3 font-semibold text-[#D4AF37] tabular-nums">
                        {formatNpr(getEffectivePrice(item))}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 text-xs text-[#A1A1AA]">Category</td>
                    {compareProducts.map((item) => (
                      <td key={item.id} className="py-3 px-3 text-[#FAFAFA]">
                        {getCategoryLabel(item.category)}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 text-xs text-[#A1A1AA]">Movement</td>
                    {compareProducts.map((item) => (
                      <td key={item.id} className="py-3 px-3 text-[#FAFAFA]">
                        {item.movement}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 text-xs text-[#A1A1AA]">Material</td>
                    {compareProducts.map((item) => (
                      <td key={item.id} className="py-3 px-3 text-[#FAFAFA]">
                        {item.material}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 text-xs text-[#A1A1AA]">Diameter</td>
                    {compareProducts.map((item) => (
                      <td key={item.id} className="py-3 px-3 text-[#FAFAFA]">
                        {item.specs.diameterMm}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 text-xs text-[#A1A1AA]">Water Resistance</td>
                    {compareProducts.map((item) => (
                      <td key={item.id} className="py-3 px-3 text-[#FAFAFA]">
                        {item.specs.waterResistance}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 text-xs text-[#A1A1AA]">Crystal</td>
                    {compareProducts.map((item) => (
                      <td key={item.id} className="py-3 px-3 text-[#FAFAFA]">
                        {item.specs.glassType}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 text-xs text-[#A1A1AA]">Warranty</td>
                    {compareProducts.map((item) => (
                      <td key={item.id} className="py-3 px-3 text-emerald-400 text-xs">
                        {item.specs.warrantyPeriod}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-4" />
                    {compareProducts.map((item) => (
                      <td key={item.id} className="py-4 px-3">
                        <button
                          type="button"
                          disabled={item.stockQuantity <= 0}
                          onClick={() => {
                            addToCart(item, 1, false);
                            showToast(`Added ${item.title} to your bag`, 'gold');
                          }}
                          className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold bg-[#FAFAFA] text-[#09090B] rounded-lg hover:bg-[#D4AF37] transition-colors disabled:opacity-40"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>{item.stockQuantity <= 0 ? 'Sold Out' : 'Add to Bag'}</span>
                        </button>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
