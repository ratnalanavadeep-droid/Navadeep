import { ShoppingCart, X } from 'lucide-react';
import { CategoryId } from '../data/catalog';

interface TopNavProps {
  activeCategory: CategoryId;
  onSelectCategory: (cat: CategoryId) => void;
  cartCount: number;
  onOpenCart: () => void;
  showPromo: boolean;
  onDismissPromo: () => void;
}

const NAV_ITEMS: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'fashion', label: 'Fashion' },
  { id: 'electronics', label: 'Electronics' },
  { id: 'beauty', label: 'Beauty' },
  { id: 'home', label: 'Home' },
];

export function TopNav({
  activeCategory,
  onSelectCategory,
  cartCount,
  onOpenCart,
  showPromo,
  onDismissPromo,
}: TopNavProps) {
  const handleNavClick = (cat: CategoryId) => {
    onSelectCategory(cat);
    const catalogEl = document.getElementById('catalog');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="sticky top-0 z-40">
      {showPromo && (
        <div className="bg-[#232F3E] text-slate-100 h-8 px-4 flex items-center justify-center relative text-xs border-b border-white/10">
          <p className="truncate pr-8 font-medium">
            Express Prime Dispatch · Free delivery above ₹499 · Code{' '}
            <span className="font-mono font-bold text-[#FF9900]">WELCOME10</span> for 10% off
          </p>
          <button
            type="button"
            onClick={onDismissPromo}
            aria-label="Dismiss announcement"
            className="absolute right-3 p-1 text-slate-300 hover:text-white transition-colors rounded focus-visible:outline-2 focus-visible:outline-[#FF9900]"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <header className="bg-[#131921] text-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark with signature warm saffron underline accent */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onSelectCategory('all');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="relative font-display text-xl sm:text-2xl font-extrabold tracking-tight text-white whitespace-nowrap shrink-0 pb-1 focus-visible:outline-2 focus-visible:outline-[#FF9900] rounded"
          >
            Kart<span className="text-[#FF9900]">Plus</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 80 10"
              className="w-16 h-2.5 absolute -bottom-1 left-1 text-[#FF9900]"
              fill="none"
            >
              <path
                d="M4 3 Q40 10 74 3"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M68 1.5 L75 3 L71 8.5"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav
            aria-label="Store departments"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeCategory === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#FF9900] rounded ${
                    isActive
                      ? 'text-[#FF9900] font-semibold'
                      : 'text-slate-200 hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#FF9900] rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open shopping cart, ${cartCount} items`}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-bold text-slate-950 bg-[#FF9900] hover:bg-[#f08804] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>Cart</span>
              <span className="font-mono tabular-nums text-xs bg-slate-950/15 px-1.5 py-0.5 rounded">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </header>
    </div>
  );
}
