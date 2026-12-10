import { useState } from 'react';
import { Heart, Search, SlidersHorizontal, Star, X } from 'lucide-react';
import {
  CATEGORIES,
  CategoryId,
  Product,
  ProductTypeTag,
  formatINR,
  getDiscountPercent,
} from '../data/catalog';
import { ProductVisual } from './ProductVisual';

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating-desc';

interface ProductGridProps {
  products: Product[];
  activeCategory: CategoryId;
  onSelectCategory: (cat: CategoryId) => void;
  activeItemType: ProductTypeTag;
  onSelectItemType: (type: ProductTypeTag) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  sortBy: SortOption;
  onSortChange: (s: SortOption) => void;
  wishlistOnly: boolean;
  onToggleWishlistOnly: () => void;
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product, variantLabel: string) => void;
  onResetFilters: () => void;
}

const FILTER_TABS: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'All Departments' },
  { id: 'fashion', label: 'Fashion' },
  { id: 'electronics', label: 'Electronics' },
  { id: 'beauty', label: 'Beauty' },
  { id: 'home', label: 'Home Use' },
];

const TYPE_TABS: { id: ProductTypeTag; label: string }[] = [
  { id: 'all', label: 'All Items' },
  { id: 'mobile', label: 'Phones & Mobiles' },
  { id: 'watch', label: 'Watches' },
  { id: 'dress', label: 'Dresses & Kurtas' },
  { id: 'shoes', label: 'Shoes' },
  { id: 'tech', label: 'Audio & Laptops' },
  { id: 'beauty', label: 'Beauty' },
  { id: 'home', label: 'Home Appliances' },
];

export function ProductGrid({
  products,
  activeCategory,
  onSelectCategory,
  activeItemType,
  onSelectItemType,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  wishlistOnly,
  onToggleWishlistOnly,
  wishlistIds,
  onToggleWishlist,
  onSelectProduct,
  onQuickAdd,
  onResetFilters,
}: ProductGridProps) {
  const [selectedVariantMap, setSelectedVariantMap] = useState<Record<string, string>>({});

  return (
    <section id="catalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      {/* Section Heading */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Colorful Marketplace Catalog
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Explore dresses, watches, shoes, 5G mobile phones, beauty, and home gear—tap any color swatch to preview live.
          </p>
        </div>
        <p className="font-mono text-xs tabular-nums text-slate-600 font-medium">
          Showing {products.length} {products.length === 1 ? 'item' : 'items'}
        </p>
      </div>

      {/* Unified Search, Department Tabs, Item Type Strip, Sort & Wishlist Toolbar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 mb-8 flex flex-col gap-3.5 shadow-xs">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          {/* Live Search Input */}
          <div className="relative flex-1 max-w-xl">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search dress, watch, shoes, mobile phone, serum, espresso..."
              aria-label="Search products, brands, and categories"
              className="w-full h-11 pl-10 pr-10 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-lg placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#FF9900] focus:ring-2 focus:ring-amber-500/20 transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search query"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 rounded"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Sort & Wishlist Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onToggleWishlistOnly}
              aria-pressed={wishlistOnly}
              className={`inline-flex items-center gap-2 h-11 px-4 text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#FF9900] ${
                wishlistOnly
                  ? 'bg-rose-50 border-rose-200 text-rose-700'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Heart className={`w-4 h-4 ${wishlistOnly ? 'fill-rose-600 text-rose-600' : ''}`} />
              <span>Saved</span>
              <span className="font-mono text-xs tabular-nums text-slate-500">
                ({wishlistIds.length})
              </span>
            </button>

            <div className="relative inline-flex items-center">
              <SlidersHorizontal
                className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none"
                aria-hidden="true"
              />
              <select
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                aria-label="Sort products"
                className="h-11 pl-9 pr-8 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#FF9900] cursor-pointer"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating-desc">Customer Rating</option>
              </select>
            </div>
          </div>
        </div>

        {/* Department Filter Segmented Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            <div className="inline-flex items-center gap-1.5 p-1 bg-slate-100 rounded-lg">
              {FILTER_TABS.map((tab) => {
                const active = activeCategory === tab.id;
                const activeColors: Record<CategoryId, string> = {
                  all: 'bg-[#131921] text-white shadow-xs font-semibold',
                  fashion: 'bg-orange-600 text-white shadow-xs font-semibold',
                  electronics: 'bg-[#1d4ed8] text-white shadow-xs font-semibold',
                  beauty: 'bg-rose-600 text-white shadow-xs font-semibold',
                  home: 'bg-emerald-700 text-white shadow-xs font-semibold',
                };
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      onSelectCategory(tab.id);
                      onSelectItemType('all');
                    }}
                    className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#FF9900] ${
                      active
                        ? activeColors[tab.id]
                        : 'text-slate-700 hover:bg-white hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Item Type Selector (Phones, Watches, Dresses, Shoes) */}
          <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0">
            <div className="inline-flex items-center gap-1 p-1 bg-slate-50 border border-slate-200 rounded-lg">
              {TYPE_TABS.map((t) => {
                const active = activeItemType === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => onSelectItemType(t.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#FFD814] text-slate-950 font-bold shadow-xs'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-white'
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Empty State */}
      {products.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl py-16 px-6 text-center">
          <p className="font-display text-lg font-semibold text-slate-900 mb-1">
            No matching products found
          </p>
          <p className="text-sm text-slate-500 mb-6 max-w-md mx-auto">
            Try clearing your search term, switching departments, or viewing all catalog items.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="px-5 py-2.5 text-sm font-bold text-slate-950 bg-[#FFD814] hover:bg-[#F7CA00] rounded-full transition-colors"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        /* 3-Column Uniform Product Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => {
            const discount = getDiscountPercent(product.price, product.mrp);
            const isWishlisted = wishlistIds.includes(product.id);
            const activeVariant =
              product.variants.find((v) => v.id === selectedVariantMap[product.id]) ||
              product.variants[0];
            const catMeta = CATEGORIES.find((c) => c.id === product.category);

            return (
              <article
                key={product.id}
                className="group bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:shadow-md"
              >
                {/* Media Frame (aspect 4:3) */}
                <div className="relative aspect-[4/3] w-full bg-stone-100 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="w-full h-full block text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#FF9900]"
                    aria-label={`View details for ${product.title}`}
                  >
                    <ProductVisual
                      product={product}
                      selectedColorHex={activeVariant.swatchHex}
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleWishlist(product.id)}
                    aria-label={isWishlisted ? `Remove ${product.title} from saved` : `Save ${product.title}`}
                    aria-pressed={isWishlisted}
                    className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/90 backdrop-blur-xs border border-slate-200/80 flex items-center justify-center text-slate-600 hover:text-rose-600 transition-colors focus-visible:outline-2 focus-visible:outline-[#FF9900]"
                  >
                    <Heart
                      className={`w-4 h-4 transition-colors ${
                        isWishlisted ? 'fill-rose-600 text-rose-600' : ''
                      }`}
                    />
                  </button>
                </div>

                {/* Card Content — Identical Field Order Across Every Card */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    {/* Clean unboxed department + brand metadata */}
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                      <span className={catMeta ? catMeta.textAccentClass : 'text-slate-600'}>
                        {product.categoryLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{product.brand}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="text-left block w-full focus-visible:outline-2 focus-visible:outline-[#FF9900] rounded"
                    >
                      <h3 className="font-display text-base font-semibold text-slate-900 leading-snug line-clamp-2 group-hover:text-[#1d4ed8] transition-colors">
                        {product.title}
                      </h3>
                    </button>

                    <p className="text-xs text-slate-500 mt-1.5 line-clamp-1">
                      {product.tagline}
                    </p>

                    {/* Interactive Color Swatches Row */}
                    <div className="mt-3 flex items-center justify-between gap-2">
                      <div
                        className="flex items-center gap-1.5"
                        role="group"
                        aria-label={`Color options for ${product.title}`}
                      >
                        {product.variants.map((variant) => {
                          const isCurrent = activeVariant.id === variant.id;
                          return (
                            <button
                              key={variant.id}
                              type="button"
                              onClick={() =>
                                setSelectedVariantMap((prev) => ({
                                  ...prev,
                                  [product.id]: variant.id,
                                }))
                              }
                              aria-label={`Select ${variant.label}`}
                              aria-pressed={isCurrent}
                              title={variant.label}
                              className={`w-5 h-5 rounded-full border transition-transform ${
                                isCurrent
                                  ? 'ring-2 ring-offset-1 ring-slate-900 scale-110 border-white'
                                  : 'border-black/15 hover:scale-105'
                              }`}
                              style={{ backgroundColor: variant.swatchHex }}
                            />
                          );
                        })}
                      </div>
                      <span className="text-[11px] font-medium text-slate-600 truncate max-w-[140px]">
                        {activeVariant.label}
                      </span>
                    </div>

                    {/* Rating & Count as unboxed tabular text */}
                    <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-600 font-mono tabular-nums">
                      <Star className="w-3.5 h-3.5 fill-[#FFA41C] text-[#FFA41C] shrink-0" aria-hidden="true" />
                      <span className="font-semibold text-slate-800">{product.rating.toFixed(1)}</span>
                      <span aria-hidden="true" className="text-slate-300">·</span>
                      <span className="text-slate-500">
                        {product.ratingCount.toLocaleString('en-IN')} ratings
                      </span>
                    </div>
                    <p className="text-[11px] font-medium text-teal-800 mt-1">
                      FREE {product.deliveryDays === 1 ? 'Next-Day' : `${product.deliveryDays}-Day`} Delivery
                    </p>
                  </div>

                  {/* Price & Add to Cart Footer */}
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                    <div className="flex items-baseline flex-wrap gap-x-2 gap-y-0.5 tabular-nums">
                      <span className="font-display text-lg font-bold text-slate-900">
                        {formatINR(product.price)}
                      </span>
                      <span className="text-xs text-slate-400 line-through">
                        {formatINR(product.mrp)}
                      </span>
                      {discount > 0 && (
                        <span className="text-xs font-semibold text-emerald-700">
                          {discount}% off
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onQuickAdd(product, activeVariant.label)}
                      className="px-4 py-2 text-xs font-bold text-slate-950 bg-[#FFD814] hover:bg-[#F7CA00] rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 shadow-xs focus-visible:outline-2 focus-visible:outline-[#FF9900]"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
