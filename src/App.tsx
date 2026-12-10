import { useEffect, useMemo, useState } from 'react';
import { Check } from 'lucide-react';
import { CategoryId, PRODUCTS, Product, ProductTypeTag } from './data/catalog';
import { TopNav } from './components/TopNav';
import { HeroSection } from './components/HeroSection';
import { ProductGrid, SortOption } from './components/ProductGrid';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer, CartItem, ConfirmedOrder } from './components/CartDrawer';
import { TrustAndReviews } from './components/TrustAndReviews';
import { Footer } from './components/Footer';

const STORAGE_KEYS = {
  cart: 'kartplus_cart_v1',
  wishlist: 'kartplus_wishlist_v1',
  orders: 'kartplus_orders_v1',
};

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [activeItemType, setActiveItemType] = useState<ProductTypeTag>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [wishlistOnly, setWishlistOnly] = useState(false);
  const [showPromo, setShowPromo] = useState(true);

  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    loadFromStorage<string[]>(STORAGE_KEYS.wishlist, [])
  );
  const [cartItems, setCartItems] = useState<CartItem[]>(() =>
    loadFromStorage<CartItem[]>(STORAGE_KEYS.cart, [])
  );
  const [orders, setOrders] = useState<ConfirmedOrder[]>(() =>
    loadFromStorage<ConfirmedOrder[]>(STORAGE_KEYS.orders, [])
  );

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartInitialView, setCartInitialView] = useState<'bag' | 'checkout' | 'orders'>('bag');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((item) => {
      if (activeCategory !== 'all' && item.category !== activeCategory) return false;
      if (activeItemType !== 'all' && item.itemType !== activeItemType) return false;
      if (wishlistOnly && !wishlistIds.includes(item.id)) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.brand.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q) ||
        item.itemType.toLowerCase().includes(q) ||
        item.tagline.toLowerCase().includes(q)
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating-desc') return b.rating - a.rating;
      return a.featuredRank - b.featuredRank;
    });
  }, [activeCategory, activeItemType, searchQuery, sortBy, wishlistOnly, wishlistIds]);

  const totalBagCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const handleToggleWishlist = (id: string) => {
    setWishlistIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddToCart = (product: Product, variantLabel: string, buyNow = false) => {
    const key = `${product.id}__${variantLabel}`;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { key, product, variantLabel, quantity: 1 }];
    });

    if (buyNow) {
      setCartInitialView('checkout');
      setCartOpen(true);
    } else {
      setToastMessage(`Added ${product.brand} to cart`);
    }
  };

  const handleQuickAdd = (product: Product, variantLabel: string) => {
    const chosenVariant = variantLabel || product.variants[0]?.label || 'Standard';
    handleAddToCart(product, chosenVariant, false);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleResetFilters = () => {
    setActiveCategory('all');
    setActiveItemType('all');
    setSearchQuery('');
    setSortBy('featured');
    setWishlistOnly(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#EAEDED] text-slate-900">
      <TopNav
        activeCategory={activeCategory}
        onSelectCategory={(cat) => {
          setActiveCategory(cat);
          setActiveItemType('all');
        }}
        cartCount={totalBagCount}
        onOpenCart={() => {
          setCartInitialView('bag');
          setCartOpen(true);
        }}
        showPromo={showPromo}
        onDismissPromo={() => setShowPromo(false)}
      />

      <main className="flex-1">
        <HeroSection
          activeCategory={activeCategory}
          onSelectCategory={(cat) => {
            setActiveCategory(cat);
            setActiveItemType('all');
          }}
        />

        <ProductGrid
          products={filteredProducts}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          activeItemType={activeItemType}
          onSelectItemType={setActiveItemType}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          sortBy={sortBy}
          onSortChange={setSortBy}
          wishlistOnly={wishlistOnly}
          onToggleWishlistOnly={() => setWishlistOnly((v) => !v)}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onSelectProduct={setSelectedProduct}
          onQuickAdd={handleQuickAdd}
          onResetFilters={handleResetFilters}
        />

        <TrustAndReviews />
      </main>

      <Footer
        onSelectCategory={setActiveCategory}
        onOpenOrders={() => {
          setCartInitialView('orders');
          setCartOpen(true);
        }}
        onOpenBag={() => {
          setCartInitialView('bag');
          setCartOpen(true);
        }}
      />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        isWishlisted={selectedProduct ? wishlistIds.includes(selectedProduct.id) : false}
        onToggleWishlist={handleToggleWishlist}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
        orders={orders}
        onPlaceOrder={(order) => setOrders((prev) => [order, ...prev])}
        initialView={cartInitialView}
      />

      {/* Non-intrusive Add-to-Cart Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 flex items-center gap-3 px-4 py-3 rounded-xl bg-[#131921] text-white text-sm shadow-lg border border-slate-700"
        >
          <Check className="w-4 h-4 text-[#FF9900] shrink-0" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setCartInitialView('bag');
              setCartOpen(true);
              setToastMessage(null);
            }}
            className="text-xs font-semibold text-[#FF9900] hover:text-amber-300 underline ml-1 whitespace-nowrap"
          >
            View Cart
          </button>
        </div>
      )}
    </div>
  );
}
