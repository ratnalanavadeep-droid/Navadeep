import { CategoryId } from '../data/catalog';

interface FooterProps {
  onSelectCategory: (cat: CategoryId) => void;
  onOpenOrders: () => void;
  onOpenBag: () => void;
}

export function Footer({ onSelectCategory, onOpenOrders, onOpenBag }: FooterProps) {
  const jumpToCategory = (cat: CategoryId) => {
    onSelectCategory(cat);
    const el = document.getElementById('catalog');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="bg-[#232F3E] text-slate-300">
      {/* Classic Amazon-style Back to Top Strip */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="w-full py-3.5 text-xs font-semibold text-white bg-[#37475A] hover:bg-[#485769] transition-colors text-center"
      >
        Back to top
      </button>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-3">
            <span className="font-display text-xl font-extrabold tracking-tight text-white">
              Kart<span className="text-[#FF9900]">Plus</span>
            </span>
            <p className="text-xs text-slate-300 leading-relaxed max-w-xs">
              Curated marketplace bringing together verified electronics, everyday fashion, clinical
              beauty, and home appliances under one transparent checkout.
            </p>
          </div>

          <div>
            <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-white mb-3">
              Departments
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => jumpToCategory('fashion')}
                  className="hover:text-[#FF9900] transition-colors"
                >
                  Fashion &amp; Footwear
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpToCategory('electronics')}
                  className="hover:text-[#FF9900] transition-colors"
                >
                  Electronics &amp; Audio
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpToCategory('beauty')}
                  className="hover:text-[#FF9900] transition-colors"
                >
                  Beauty &amp; Skincare
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpToCategory('home')}
                  className="hover:text-[#FF9900] transition-colors"
                >
                  Home &amp; Kitchen
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-white mb-3">
              Shopping Tools
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={onOpenBag}
                  className="hover:text-[#FF9900] transition-colors"
                >
                  View Shopping Cart
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenOrders}
                  className="hover:text-[#FF9900] transition-colors"
                >
                  Your Orders &amp; Tracking
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => jumpToCategory('all')}
                  className="hover:text-[#FF9900] transition-colors"
                >
                  Browse Full Catalog
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-white mb-3">
              Buyer Policies
            </h3>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>Free express delivery on orders above ₹499</li>
              <li>7-day doorstep size &amp; replacement guarantee</li>
              <li>Pay on Delivery &amp; UPI accepted nationwide</li>
              <li>GST billing available on all purchases</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-[#131921] py-5 px-4 border-t border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>© 2026 KartPlus Retail Pvt. Ltd. All rights reserved.</p>
          <p>Prices shown in INR inclusive of applicable taxes.</p>
        </div>
      </div>
    </footer>
  );
}
