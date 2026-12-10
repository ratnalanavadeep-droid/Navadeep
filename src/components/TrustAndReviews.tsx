import { CreditCard, RefreshCw, ShieldCheck, Truck } from 'lucide-react';

const ASSURANCES = [
  {
    icon: ShieldCheck,
    title: '100% Authentic Brands',
    detail: 'Direct authorized sourcing with GST invoices and manufacturer warranties.',
    badgeClass: 'bg-blue-100 text-[#2874F0]',
  },
  {
    icon: Truck,
    title: 'Pan-India Express Shipping',
    detail: 'Next-day metro fulfillment and reliable delivery across 19,000+ pincodes.',
    badgeClass: 'bg-amber-100 text-orange-700',
  },
  {
    icon: RefreshCw,
    title: '7-Day Hassle-Free Returns',
    detail: 'Instant size exchanges and zero-fee doorstep reverse pickups.',
    badgeClass: 'bg-rose-100 text-rose-700',
  },
  {
    icon: CreditCard,
    title: 'Secure UPI & Pay on Delivery',
    detail: 'Encrypted checkout or doorstep Cash & UPI payment after inspection.',
    badgeClass: 'bg-emerald-100 text-emerald-700',
  },
];

const VERIFIED_STORIES = [
  {
    quote:
      'Ordered the AeroPulse headphones and espresso machine together—both arrived sealed the next afternoon in Bengaluru with GST billing.',
    name: 'Siddharth Nair',
    role: 'Product Architect · Mumbai & Bengaluru',
    category: 'Electronics & Home',
  },
  {
    quote:
      'Size exchange on the herringbone overshirt took one tap and the courier swapped it at my doorstep within 24 hours.',
    name: 'Kabir Malhotra',
    role: 'Creative Director · New Delhi',
    category: 'Fashion',
  },
  {
    quote:
      'Every skincare bottle carried a fresh batch code and arrived chilled in insulated packaging even in peak summer.',
    name: 'Meera Iyer',
    role: 'Clinical Nutritionist · Chennai',
    category: 'Beauty',
  },
];

export function TrustAndReviews() {
  return (
    <section className="bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16 space-y-12">
        {/* 4 Marketplace Trust Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ASSURANCES.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="space-y-2.5">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${item.badgeClass}`}>
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-base font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.detail}</p>
              </div>
            );
          })}
        </div>

        {/* Adjacent Buyer Evidence */}
        <div className="pt-10 border-t border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                Trusted by Everyday Buyers
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                4.8 average rating across 24,000+ fulfilled orders in 2026.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VERIFIED_STORIES.map((story) => (
              <blockquote
                key={story.name}
                className="p-5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between gap-4"
              >
                <p className="text-sm text-slate-700 leading-relaxed">“{story.quote}”</p>
                <footer className="pt-3 border-t border-slate-200/80">
                  <p className="text-sm font-semibold text-slate-900">{story.name}</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {story.role} · {story.category}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
