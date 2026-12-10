import { ArrowRight, Headphones, Lamp, Shirt, Sparkles } from 'lucide-react';
import { CATEGORIES, CategoryId, HERO_IMAGE, formatINR } from '../data/catalog';

interface HeroSectionProps {
  activeCategory: CategoryId;
  onSelectCategory: (category: CategoryId) => void;
}

const DEPT_VISUAL_STYLES: Record<
  Exclude<CategoryId, 'all'>,
  {
    gradient: string;
    icon: typeof Shirt;
    ring: string;
    ctaLabel: string;
  }
> = {
  fashion: {
    gradient: 'bg-gradient-to-br from-orange-600 via-amber-600 to-rose-700',
    icon: Shirt,
    ring: 'ring-amber-400',
    ctaLabel: 'Shop Fashion',
  },
  electronics: {
    gradient: 'bg-gradient-to-br from-[#1e3a8a] via-[#1d4ed8] to-[#0f766e]',
    icon: Headphones,
    ring: 'ring-sky-400',
    ctaLabel: 'Shop Electronics',
  },
  beauty: {
    gradient: 'bg-gradient-to-br from-rose-600 via-pink-600 to-purple-700',
    icon: Sparkles,
    ring: 'ring-rose-300',
    ctaLabel: 'Shop Beauty',
  },
  home: {
    gradient: 'bg-gradient-to-br from-emerald-700 via-teal-700 to-cyan-800',
    icon: Lamp,
    ring: 'ring-emerald-300',
    ctaLabel: 'Shop Home Use',
  },
};

export function HeroSection({ activeCategory, onSelectCategory }: HeroSectionProps) {
  const handleJump = (cat: CategoryId) => {
    onSelectCategory(cat);
    const catalog = document.getElementById('catalog');
    if (catalog) {
      catalog.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="top"
      className="bg-gradient-to-b from-[#232F3E] via-[#2c3a4b] to-[#EAEDED] pb-6"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 lg:pt-8 space-y-6">
        {/* Amazon-Inspired Hero Showcase */}
        <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-[#131921] via-[#232F3E] to-[#1e293b] text-white shadow-lg border border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch p-6 sm:p-8 lg:p-10">
            {/* Left Copy Column */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#FF9900] mb-3">
                  Prime Marketplace Storefront
                </p>
                <h1
                  className="font-display font-bold text-white tracking-tight leading-[1.08] mb-4"
                  style={{
                    fontSize: 'clamp(2.15rem, 3.5vw, 3.25rem)',
                    textWrap: 'balance',
                  }}
                >
                  Everything for fashion, tech, beauty, and home.
                </h1>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-md mb-7">
                  Discover multi-color arrivals, verified electronics, daily skincare rituals, and
                  modern kitchen gear with fast next-day Prime-style delivery.
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleJump('all')}
                    className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-bold text-slate-950 bg-[#FFD814] hover:bg-[#F7CA00] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span>Shop Today&apos;s Deals</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-white/15 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-300">
                <span>100% Genuine Brands</span>
                <span aria-hidden="true">·</span>
                <span>Pay on Delivery</span>
                <span aria-hidden="true">·</span>
                <span>7-Day Easy Returns</span>
              </div>
            </div>

            {/* Right Media Column */}
            <div className="lg:col-span-7">
              <div className="relative w-full h-72 sm:h-96 lg:h-full min-h-[320px] rounded-xl overflow-hidden bg-slate-900 ring-1 ring-white/15 shadow-xl">
                <img
                  src={HERO_IMAGE}
                  alt="Curated wireless headphones, tailored linen jacket, botanical vitamin C serum, and ceramic pour-over carafe"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4 text-white">
                  <div>
                    <p className="text-xs font-semibold text-[#FF9900]">
                      Curated Storefront · 16 Multi-Color Products
                    </p>
                    <p className="font-display text-lg font-bold leading-snug">
                      Up to 40% off across all 4 departments
                    </p>
                  </div>
                  <span className="font-mono text-xs font-semibold tabular-nums text-white bg-black/40 backdrop-blur-xs px-2.5 py-1 rounded-md whitespace-nowrap shrink-0 hidden sm:inline">
                    From {formatINR(899)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Colorful Amazon-Style Department Showcase Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CATEGORIES.map((cat) => {
            const isSelected = activeCategory === cat.id;
            const styleMeta = DEPT_VISUAL_STYLES[cat.id];
            const Icon = styleMeta.icon;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleJump(cat.id)}
                className={`group relative overflow-hidden text-left p-5 rounded-2xl text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
                  styleMeta.gradient
                } ${isSelected ? `ring-4 ring-offset-2 ${styleMeta.ring} shadow-lg` : 'shadow-md'}`}
              >
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-xs flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-white" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs font-semibold tabular-nums text-white bg-black/20 px-2.5 py-1 rounded-md whitespace-nowrap shrink-0">
                    From {formatINR(cat.startingPrice)}
                  </span>
                </div>

                <h2 className="font-display text-lg font-bold tracking-tight text-white mb-1">
                  {cat.label}
                </h2>
                <p className="text-xs text-white/90 leading-relaxed line-clamp-2 mb-3">
                  {cat.shortDesc}
                </p>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-200 group-hover:text-white transition-colors">
                  <span>{styleMeta.ctaLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
