import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Minus,
  PackageCheck,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { PROMO_CODES, Product, formatINR } from '../data/catalog';
import { ProductVisual } from './ProductVisual';

export interface CartItem {
  key: string;
  product: Product;
  variantLabel: string;
  quantity: number;
}

export interface ConfirmedOrder {
  orderId: string;
  createdAt: string;
  customerName: string;
  phone: string;
  pincode: string;
  address: string;
  paymentMethod: 'upi' | 'cod';
  totalAmount: number;
  items: { title: string; variantLabel: string; quantity: number; price: number }[];
  status: string;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
  orders: ConfirmedOrder[];
  onPlaceOrder: (order: ConfirmedOrder) => void;
  initialView?: 'bag' | 'checkout' | 'orders';
}

const FREE_DELIVERY_THRESHOLD = 499;
const STANDARD_DELIVERY_FEE = 49;

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  orders,
  onPlaceOrder,
  initialView = 'bag',
}: CartDrawerProps) {
  const [view, setView] = useState<'bag' | 'checkout' | 'confirmed' | 'orders'>(initialView);
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState('');

  // Checkout form fields
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [pincode, setPincode] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'cod'>('upi');
  const [formError, setFormError] = useState('');
  const [latestOrder, setLatestOrder] = useState<ConfirmedOrder | null>(null);

  useEffect(() => {
    if (isOpen) {
      setView(initialView);
      setFormError('');
    }
  }, [isOpen, initialView]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalMrp = items.reduce((sum, item) => sum + item.product.mrp * item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const productDiscount = totalMrp - subtotal;

  const promoMeta = appliedPromo ? PROMO_CODES[appliedPromo] : null;
  const promoDiscount = promoMeta ? Math.round((subtotal * promoMeta.discountPct) / 100) : 0;
  const afterPromo = Math.max(0, subtotal - promoDiscount);
  const deliveryFee =
    items.length === 0 || afterPromo >= FREE_DELIVERY_THRESHOLD ? 0 : STANDARD_DELIVERY_FEE;
  const finalTotal = afterPromo + deliveryFee;

  const allCodEligible = items.every((item) => item.product.codEligible);
  const progressPct = Math.min(100, Math.round((afterPromo / FREE_DELIVERY_THRESHOLD) * 100));

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (PROMO_CODES[code]) {
      setAppliedPromo(code);
      setPromoError('');
      setPromoInput('');
    } else {
      setPromoError('Invalid code. Try WELCOME10 or KART15.');
    }
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (fullName.trim().length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!/^[6-9][0-9]{9}$/.test(phone.trim())) {
      setFormError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (!/^[1-9][0-9]{5}$/.test(pincode.trim())) {
      setFormError('Please enter a valid 6-digit delivery pincode.');
      return;
    }
    if (address.trim().length < 8) {
      setFormError('Please enter your full street address and landmark.');
      return;
    }
    if (paymentMethod === 'cod' && !allCodEligible) {
      setFormError('One or more high-value electronics items require UPI / Card prepaid transit.');
      return;
    }

    const orderNum = `KP-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder: ConfirmedOrder = {
      orderId: orderNum,
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      customerName: fullName.trim(),
      phone: phone.trim(),
      pincode: pincode.trim(),
      address: address.trim(),
      paymentMethod,
      totalAmount: finalTotal,
      items: items.map((i) => ({
        title: i.product.title,
        variantLabel: i.variantLabel,
        quantity: i.quantity,
        price: i.product.price,
      })),
      status: 'Confirmed — Preparing Shipment',
    };

    onPlaceOrder(newOrder);
    onClearCart();
    setAppliedPromo(null);
    setLatestOrder(newOrder);
    setFormError('');
    setView('confirmed');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag and Checkout"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white h-full flex flex-col border-l border-slate-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3">
            {view === 'checkout' && (
              <button
                type="button"
                onClick={() => setView('bag')}
                aria-label="Back to shopping bag"
                className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h2 className="font-display text-lg font-bold text-slate-900">
              {view === 'bag' && `Shopping Cart (${items.reduce((s, i) => s + i.quantity, 0)})`}
              {view === 'checkout' && 'Delivery & Payment'}
              {view === 'confirmed' && 'Order Confirmation'}
              {view === 'orders' && `Your Orders (${orders.length})`}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {view !== 'orders' && (
              <button
                type="button"
                onClick={() => setView('orders')}
                className="px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:text-slate-950 hover:bg-slate-100 rounded-md transition-colors whitespace-nowrap"
              >
                Orders ({orders.length})
              </button>
            )}
            {view === 'orders' && (
              <button
                type="button"
                onClick={() => setView('bag')}
                className="px-2.5 py-1.5 text-xs font-semibold text-slate-900 bg-[#FFD814] hover:bg-[#F7CA00] rounded-md transition-colors whitespace-nowrap"
              >
                Back to Cart
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close drawer"
              className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
          {view === 'bag' && (
            <>
              {items.length === 0 ? (
                <div className="py-16 text-center space-y-4">
                  <div className="w-14 h-14 mx-auto rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                    <ShoppingBag className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-display text-base font-semibold text-slate-900">
                      Your shopping cart is empty
                    </p>
                    <p className="text-sm text-slate-500 mt-1 max-w-xs mx-auto">
                      Add fashion staples, electronics, beauty essentials, or home appliances to
                      get started.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-5 py-2.5 text-sm font-bold text-slate-950 bg-[#FFD814] hover:bg-[#F7CA00] rounded-full transition-colors"
                  >
                    Browse Products
                  </button>
                </div>
              ) : (
                <>
                  {/* Free Delivery Threshold */}
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
                      <Truck className="w-4 h-4 text-[#2874F0] shrink-0" />
                      {deliveryFee === 0 ? (
                        <span>You qualify for free express delivery across India.</span>
                      ) : (
                        <span>
                          Add {formatINR(FREE_DELIVERY_THRESHOLD - afterPromo)} more for free
                          express delivery.
                        </span>
                      )}
                    </div>
                    <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#2874F0] transition-all duration-300"
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                  </div>

                  {/* Cart Line Items */}
                  <ul className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden bg-white">
                    {items.map((item) => (
                      <li key={item.key} className="p-4 flex gap-4">
                        <div className="w-20 h-16 rounded-lg overflow-hidden bg-stone-100 border border-slate-200 shrink-0">
                          <ProductVisual product={item.product} />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                                {item.product.brand}
                              </p>
                              <h3 className="text-sm font-semibold text-slate-900 truncate">
                                {item.product.title}
                              </h3>
                              <p className="text-xs text-slate-500 mt-0.5">
                                {item.product.variantLabel}: {item.variantLabel}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.key)}
                              aria-label={`Remove ${item.product.title}`}
                              className="p-1.5 text-slate-400 hover:text-rose-600 rounded transition-colors shrink-0"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center justify-between gap-3">
                            <div className="inline-flex items-center border border-slate-200 rounded-lg bg-slate-50">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.key, -1)}
                                aria-label="Decrease quantity"
                                className="w-8 h-8 flex items-center justify-center text-slate-600 hover:text-slate-900"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="w-8 text-center text-xs font-mono font-semibold tabular-nums text-slate-900">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.key, 1)}
                                aria-label="Increase quantity"
                                className="w-8 h-8 flex items-center justify-center text-slate-600 hover:text-slate-900"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <div className="text-right tabular-nums">
                              <span className="font-display text-sm font-bold text-slate-900">
                                {formatINR(item.product.price * item.quantity)}
                              </span>
                              <span className="block text-[11px] text-slate-400 line-through">
                                {formatINR(item.product.mrp * item.quantity)}
                              </span>
                            </div>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {/* Promo Code Input */}
                  <div className="space-y-2">
                    <form onSubmit={handleApplyPromo} className="flex gap-2">
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="Promo code (e.g. WELCOME10)"
                        aria-label="Promo code"
                        className="flex-1 h-10 px-3 text-sm uppercase font-mono bg-slate-50 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#2874F0]"
                      />
                      <button
                        type="submit"
                        className="px-4 h-10 text-xs font-semibold text-[#2874F0] bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors whitespace-nowrap shrink-0"
                      >
                        Apply
                      </button>
                    </form>
                    {promoError && <p className="text-xs text-rose-600">{promoError}</p>}
                    {appliedPromo && promoMeta && (
                      <div className="flex items-center justify-between text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-lg">
                        <span>
                          Code <strong className="font-mono">{appliedPromo}</strong> applied ({promoMeta.label})
                        </span>
                        <button
                          type="button"
                          onClick={() => setAppliedPromo(null)}
                          className="text-emerald-800 underline font-medium"
                        >
                          Remove
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Price Details Breakdown */}
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5 text-sm">
                    <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Price Details
                    </h3>
                    <div className="flex justify-between text-slate-600 tabular-nums">
                      <span>Total MRP</span>
                      <span>{formatINR(totalMrp)}</span>
                    </div>
                    <div className="flex justify-between text-emerald-700 tabular-nums">
                      <span>Catalog Discount</span>
                      <span>-{formatINR(productDiscount)}</span>
                    </div>
                    {promoDiscount > 0 && (
                      <div className="flex justify-between text-emerald-700 tabular-nums">
                        <span>Promo Savings ({appliedPromo})</span>
                        <span>-{formatINR(promoDiscount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-slate-600 tabular-nums">
                      <span>Delivery Fee</span>
                      <span>{deliveryFee === 0 ? 'Free' : formatINR(deliveryFee)}</span>
                    </div>
                    <div className="pt-2.5 border-t border-slate-200 flex justify-between font-display font-bold text-base text-slate-900 tabular-nums">
                      <span>Total Payable</span>
                      <span>{formatINR(finalTotal)}</span>
                    </div>
                  </div>
                </>
              )}
            </>
          )}

          {view === 'checkout' && (
            <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-5">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-sm tabular-nums">
                <span className="text-slate-600">
                  Order Total ({items.reduce((s, i) => s + i.quantity, 0)} items)
                </span>
                <span className="font-display font-bold text-slate-900 text-base">
                  {formatINR(finalTotal)}
                </span>
              </div>

              <div className="space-y-4">
                <h3 className="font-display text-sm font-semibold text-slate-900">
                  Shipping Address
                </h3>

                <div>
                  <label htmlFor="chk-name" className="block text-xs font-medium text-slate-700 mb-1">
                    Full Name
                  </label>
                  <input
                    id="chk-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Aarav Sharma"
                    required
                    className="w-full h-10 px-3 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#2874F0]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="chk-phone" className="block text-xs font-medium text-slate-700 mb-1">
                      10-Digit Mobile
                    </label>
                    <input
                      id="chk-phone"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                      placeholder="9876543210"
                      required
                      className="w-full h-10 px-3 text-sm font-mono tabular-nums bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#2874F0]"
                    />
                  </div>
                  <div>
                    <label htmlFor="chk-pin" className="block text-xs font-medium text-slate-700 mb-1">
                      6-Digit Pincode
                    </label>
                    <input
                      id="chk-pin"
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                      placeholder="560001"
                      required
                      className="w-full h-10 px-3 text-sm font-mono tabular-nums bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#2874F0]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="chk-addr" className="block text-xs font-medium text-slate-700 mb-1">
                    House / Flat, Street &amp; Landmark
                  </label>
                  <textarea
                    id="chk-addr"
                    rows={3}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="42 Indiranagar 100 Feet Road, Near Metro Station, Bengaluru"
                    required
                    className="w-full p-3 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#2874F0]"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-display text-sm font-semibold text-slate-900">
                  Payment Method
                </h3>

                <label
                  className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                    paymentMethod === 'upi'
                      ? 'border-[#2874F0] bg-blue-50/60'
                      : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === 'upi'}
                    onChange={() => setPaymentMethod('upi')}
                    className="mt-1 accent-[#2874F0]"
                  />
                  <div className="flex-1">
                    <span className="text-sm font-semibold text-slate-900 flex items-center gap-1.5">
                      <CreditCard className="w-4 h-4 text-[#2874F0]" />
                      UPI / Cards / NetBanking
                    </span>
                    <span className="block text-xs text-slate-500 mt-0.5">
                      Instant verified checkout with zero convenience fee
                    </span>
                  </div>
                </label>

                <label
                  className={`flex items-start gap-3 p-3.5 rounded-xl border transition-colors ${
                    !allCodEligible
                      ? 'border-slate-200 bg-slate-100 opacity-60 cursor-not-allowed'
                      : paymentMethod === 'cod'
                      ? 'border-[#2874F0] bg-blue-50/60 cursor-pointer'
                      : 'border-slate-200 bg-white hover:bg-slate-50 cursor-pointer'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    disabled={!allCodEligible}
                    checked={paymentMethod === 'cod'}
                    onChange={() => setPaymentMethod('cod')}
                    className="mt-1 accent-[#2874F0]"
                  />
                  <div className="flex-1">
                    <span className="text-sm font-semibold text-slate-900">
                      Cash on Delivery (Pay via Cash or UPI at Doorstep)
                    </span>
                    <span className="block text-xs text-slate-500 mt-0.5">
                      {allCodEligible
                        ? `Pay ${formatINR(finalTotal)} upon delivery verification`
                        : 'Unavailable for insured high-value laptops or large displays'}
                    </span>
                  </div>
                </label>
              </div>

              {formError && (
                <p className="text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200 px-3 py-2.5 rounded-lg">
                  {formError}
                </p>
              )}
            </form>
          )}

          {view === 'confirmed' && latestOrder && (
            <div className="py-6 space-y-6">
              <div className="p-5 rounded-xl bg-emerald-50 border border-emerald-200 space-y-2">
                <div className="flex items-center gap-2 text-emerald-800">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span className="font-display text-base font-bold">
                    Order #{latestOrder.orderId} {latestOrder.status}
                  </span>
                </div>
                <p className="text-xs text-emerald-700 leading-relaxed">
                  Receipt sent to +91 {latestOrder.phone}. Delivering to {latestOrder.customerName},{' '}
                  {latestOrder.pincode}.
                </p>
              </div>

              <div className="border border-slate-200 rounded-xl p-4 space-y-3 text-sm">
                <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Order Receipt Summary
                </h3>
                <ul className="divide-y divide-slate-100">
                  {latestOrder.items.map((item, idx) => (
                    <li key={idx} className="py-2.5 flex justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-medium text-slate-900 truncate">{item.title}</p>
                        <p className="text-xs text-slate-500">
                          {item.variantLabel} · Qty {item.quantity}
                        </p>
                      </div>
                      <span className="font-mono tabular-nums font-semibold text-slate-900 shrink-0">
                        {formatINR(item.price * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="pt-3 border-t border-slate-200 flex justify-between font-display font-bold text-slate-900 tabular-nums">
                  <span>
                    {latestOrder.paymentMethod === 'cod' ? 'Payable on Delivery' : 'Paid via UPI / Card'}
                  </span>
                  <span>{formatINR(latestOrder.totalAmount)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-full h-11 text-sm font-semibold text-white bg-[#2874F0] hover:bg-[#1d5cd1] rounded-xl transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          )}

          {view === 'orders' && (
            <div className="space-y-4">
              {orders.length === 0 ? (
                <div className="py-14 text-center space-y-2">
                  <PackageCheck className="w-8 h-8 text-slate-300 mx-auto" />
                  <p className="font-display text-base font-semibold text-slate-900">
                    No placed orders yet
                  </p>
                  <p className="text-xs text-slate-500">
                    Completed checkouts will appear here for instant tracking.
                  </p>
                </div>
              ) : (
                orders.map((ord) => (
                  <div
                    key={ord.orderId}
                    className="p-4 rounded-xl border border-slate-200 bg-white space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-[#2874F0]">
                        Order #{ord.orderId}
                      </span>
                      <span className="text-xs text-slate-500">{ord.createdAt}</span>
                    </div>
                    <p className="text-xs font-medium text-emerald-700">{ord.status}</p>
                    <p className="text-xs text-slate-600">
                      {ord.items.map((i) => `${i.quantity}x ${i.title}`).join(' · ')}
                    </p>
                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs tabular-nums">
                      <span className="text-slate-500">
                        Pincode {ord.pincode} · {ord.paymentMethod.toUpperCase()}
                      </span>
                      <span className="font-display font-bold text-slate-900">
                        {formatINR(ord.totalAmount)}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* Sticky Footer CTA */}
        {view === 'bag' && items.length > 0 && (
          <div className="p-5 border-t border-slate-200 bg-white shrink-0 flex items-center justify-between gap-4">
            <div className="tabular-nums">
              <span className="block text-xs text-slate-500">Total Payable</span>
              <span className="font-display text-xl font-bold text-slate-900">
                {formatINR(finalTotal)}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setView('checkout')}
              className="flex-1 h-12 px-5 text-sm font-bold text-slate-950 bg-[#FFD814] hover:bg-[#F7CA00] rounded-full transition-colors whitespace-nowrap"
            >
              Proceed to Buy
            </button>
          </div>
        )}

        {view === 'checkout' && (
          <div className="p-5 border-t border-slate-200 bg-white shrink-0">
            <button
              type="submit"
              form="checkout-form"
              className="w-full h-12 px-5 text-sm font-bold text-slate-950 bg-[#FFA41C] hover:bg-[#FA8900] rounded-full transition-colors whitespace-nowrap"
            >
              Place Order · {formatINR(finalTotal)}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
