import { useEffect, useState } from 'react';
import { Check, Heart, MapPin, ShieldCheck, Star, Truck, X } from 'lucide-react';
import {
  Product,
  estimateDeliveryByPincode,
  formatINR,
  getDiscountPercent,
} from '../data/catalog';
import { ProductVisual } from './ProductVisual';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, variantLabel: string, buyNow?: boolean) => void;
  isWishlisted: boolean;
  onToggleWishlist: (id: string) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
  isWishlisted,
  onToggleWishlist,
}: ProductDetailModalProps) {
  const [selectedVariant, setSelectedVariant] = useState<string>('');
  const [pincode, setPincode] = useState('560001');
  const [checkedPincode, setCheckedPincode] = useState('560001');

  useEffect(() => {
    if (product && product.variants.length > 0) {
      setSelectedVariant(product.variants[0].label);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const discount = getDiscountPercent(product.price, product.mrp);
  const deliveryInfo = estimateDeliveryByPincode(checkedPincode, product.deliveryDays);
  const activeVariantObj =
    product.variants.find((v) => v.label === selectedVariant) || product.variants[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-slate-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Close Bar */}
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-xs border-b border-slate-200 px-5 sm:px-7 py-3.5 flex items-center justify-between gap-4">
          <div className="text-xs font-medium text-slate-500 truncate">
            <span>{product.categoryLabel}</span>
            <span className="mx-1.5" aria-hidden="true">/</span>
            <span className="text-slate-900">{product.brand}</span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleWishlist(product.id)}
              aria-label={isWishlisted ? 'Remove from saved' : 'Save product'}
              className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:text-rose-600 hover:bg-slate-50 transition-colors"
            >
              <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-600 text-rose-600' : ''}`} />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Contiguous Split Purchase Module */}
        <div className="p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Studio Gallery & Highlights */}
          <div className="lg:col-span-6 space-y-6">
            <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-stone-100 border border-slate-200">
              <ProductVisual
                product={product}
                selectedColorHex={activeVariantObj?.swatchHex}
              />
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
              <h3 className="font-display text-sm font-semibold text-slate-900 mb-3">
                Key Highlights
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {product.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#2874F0] mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Contiguous Purchase Module */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#2874F0] mb-1.5">
                  {product.brand} · In Stock
                </p>
                <h2
                  id="pdp-title"
                  className="font-display text-2xl sm:text-3xl font-bold text-slate-900 leading-tight"
                >
                  {product.title}
                </h2>
                <div className="mt-2.5 flex items-center gap-2 text-sm text-slate-600 font-mono tabular-nums">
                  <Star className="w-4 h-4 fill-amber-500 text-amber-500" aria-hidden="true" />
                  <span className="font-semibold text-slate-900">{product.rating.toFixed(1)}</span>
                  <span className="text-slate-300" aria-hidden="true">·</span>
                  <span>{product.ratingCount.toLocaleString('en-IN')} verified ratings</span>
                </div>
              </div>

              {/* Price Block */}
              <div className="py-4 border-y border-slate-200">
                <div className="flex items-baseline gap-3 tabular-nums">
                  <span className="font-display text-3xl font-bold text-slate-900">
                    {formatINR(product.price)}
                  </span>
                  <span className="text-base text-slate-400 line-through">
                    {formatINR(product.mrp)}
                  </span>
                  {discount > 0 && (
                    <span className="text-sm font-semibold text-emerald-700">
                      Save {discount}%
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-500 mt-1">Inclusive of all taxes · GST invoice available</p>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">{product.description}</p>

              {/* Variant Selector */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
                  Select {product.variantLabel}:{' '}
                  <span className="text-slate-900 normal-case font-semibold">{selectedVariant}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((variant) => {
                    const active = selectedVariant === variant.label;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariant(variant.label)}
                        className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                          active
                            ? 'border-[#2874F0] bg-blue-50/80 text-[#2874F0] font-semibold'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        {variant.swatchHex && (
                          <span
                            className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
                            style={{ backgroundColor: variant.swatchHex }}
                            aria-hidden="true"
                          />
                        )}
                        <span>{variant.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Pincode Delivery Checker */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="pdp-pincode" className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#2874F0]" />
                    <span>Check Delivery &amp; COD Availability</span>
                  </label>
                </div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setCheckedPincode(pincode);
                  }}
                  className="flex gap-2"
                >
                  <input
                    id="pdp-pincode"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                    placeholder="Enter 6-digit pincode"
                    className="flex-1 h-10 px-3 text-sm font-mono tabular-nums bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#2874F0]"
                  />
                  <button
                    type="submit"
                    className="px-4 h-10 text-xs font-semibold text-[#2874F0] bg-white border border-slate-200 hover:border-[#2874F0] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    Check
                  </button>
                </form>

                <div className="text-xs space-y-1">
                  {deliveryInfo.valid ? (
                    <>
                      <p className="font-medium text-slate-800 flex items-center gap-1.5">
                        <Truck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>
                          {deliveryInfo.etaText} ({deliveryInfo.cityHint})
                        </span>
                      </p>
                      <p className="text-slate-600 flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                        <span>
                          {product.codEligible
                            ? 'Cash on Delivery & UPI eligible at this pincode'
                            : 'Prepaid UPI / Card / NetBanking checkout (high-value insured transit)'}
                        </span>
                      </p>
                    </>
                  ) : (
                    <p className="text-rose-600 font-medium">{deliveryInfo.etaText}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Primary Amazon-Style Buy Box Actions */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, selectedVariant || product.variants[0].label, false);
                  onClose();
                }}
                className="h-12 px-5 text-sm font-bold text-slate-950 bg-[#FFD814] hover:bg-[#F7CA00] rounded-full transition-colors whitespace-nowrap shadow-xs"
              >
                Add to Cart
              </button>
              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, selectedVariant || product.variants[0].label, true);
                  onClose();
                }}
                className="h-12 px-5 text-sm font-bold text-slate-950 bg-[#FFA41C] hover:bg-[#FA8900] rounded-full transition-colors whitespace-nowrap shadow-xs"
              >
                Buy Now
              </button>
            </div>

            {/* Verified Buyer Reviews */}
            {product.reviews.length > 0 && (
              <div className="pt-4 border-t border-slate-200 space-y-3">
                <h3 className="font-display text-sm font-semibold text-slate-900">
                  Recent Verified Reviews
                </h3>
                <div className="space-y-3">
                  {product.reviews.map((rev, i) => (
                    <div key={i} className="p-3.5 rounded-lg bg-slate-50 border border-slate-200/80">
                      <div className="flex items-center justify-between gap-2 text-xs mb-1">
                        <span className="font-semibold text-slate-900">{rev.title}</span>
                        <span className="font-mono tabular-nums text-amber-700 font-semibold">
                          {rev.rating}.0 ★
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{rev.comment}</p>
                      <p className="text-[11px] text-slate-400 mt-1.5">
                        {rev.author} · {rev.city} · {rev.date}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
