'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  CreditCard,
  Lock,
  MapPin,
  Package,
  Plus,
  ShieldCheck,
  Smartphone,
  Tag,
  Truck,
  Wallet,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { calculateShippingQuotes, formatCurrency } from '@/lib/shipping';
import { PaymentMethod, ShippingProviderId } from '@/types';

export default function CheckoutPage() {
  const router = useRouter();
  const {
    cart,
    products,
    customer,
    shippingProviders,
    coupons,
    taxRules,
    addAddress,
    placeOrder,
  } = useApp();

  const [selectedAddressId, setSelectedAddressId] = useState(
    customer.addresses.find((a) => a.isDefault)?.id || customer.addresses[0]?.id || ''
  );
  const [showNewAddress, setShowNewAddress] = useState(false);
  const [newAddr, setNewAddr] = useState({
    label: 'Home',
    fullName: customer.name,
    phone: customer.phone,
    street: '',
    city: '',
    state: 'Maharashtra',
    postcode: '411001',
    country: 'India',
    isDefault: false,
  });

  const [selectedProviderId, setSelectedProviderId] =
    useState<ShippingProviderId>('shiprocket');
  const [couponInput, setCouponInput] = useState('');
  const [appliedCouponCode, setAppliedCouponCode] = useState<string | undefined>();
  const [couponError, setCouponError] = useState('');

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('09/29');
  const [cardCvv, setCardCvv] = useState('842');
  const [walletType, setWalletType] = useState('Google Pay / UPI');

  const cartItems = useMemo(
    () =>
      cart
        .map((ci) => {
          const product = products.find((p) => p.id === ci.productId);
          return product ? { product, quantity: ci.quantity } : null;
        })
        .filter((x): x is NonNullable<typeof x> => x !== null),
    [cart, products]
  );

  const activeAddress =
    customer.addresses.find((a) => a.id === selectedAddressId) || customer.addresses[0];

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const shippingQuotes = useMemo(() => {
    if (!activeAddress || cartItems.length === 0) return [];
    return calculateShippingQuotes({
      postcode: activeAddress.postcode,
      items: cartItems,
      subtotal,
      providers: shippingProviders,
    });
  }, [activeAddress, cartItems, subtotal, shippingProviders]);

  const selectedQuote =
    shippingQuotes.find((q) => q.providerId === selectedProviderId) || shippingQuotes[0];

  const appliedCoupon = coupons.find((c) => c.code === appliedCouponCode && c.active);
  const discountAmount = useMemo(() => {
    if (!appliedCoupon) return 0;
    if (subtotal < appliedCoupon.minOrderAmount) return 0;
    if (appliedCoupon.type === 'fixed') return appliedCoupon.value;
    const pct = Math.round((subtotal * appliedCoupon.value) / 100);
    return appliedCoupon.maxDiscount ? Math.min(pct, appliedCoupon.maxDiscount) : pct;
  }, [appliedCoupon, subtotal]);

  const taxAmount = useMemo(() => {
    return cartItems.reduce((sum, { product, quantity }) => {
      const specificRule = taxRules.find(
        (t) => t.active && t.categoryId === product.categoryId
      );
      const fallbackRule = taxRules.find((t) => t.active && t.categoryId === 'all');
      const rate = specificRule ? specificRule.ratePercent : fallbackRule?.ratePercent || 5;
      return sum + Math.round((product.price * quantity * rate) / 100);
    }, 0);
  }, [cartItems, taxRules]);

  const shippingCost = selectedQuote ? selectedQuote.totalCost : 0;
  const grandTotal = Math.max(0, subtotal - discountAmount + taxAmount + shippingCost);

  const handleApplyCoupon = () => {
    setCouponError('');
    const code = couponInput.trim().toUpperCase();
    const found = coupons.find((c) => c.code === code && c.active);
    if (!found) {
      setCouponError('Invalid or expired coupon code. Try FRESH15 or DAIRY100.');
      return;
    }
    if (subtotal < found.minOrderAmount) {
      setCouponError(`Minimum order of ${formatCurrency(found.minOrderAmount)} required.`);
      return;
    }
    setAppliedCouponCode(found.code);
  };

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddr.street || !newAddr.city || !newAddr.postcode) return;
    addAddress(newAddr);
    setShowNewAddress(false);
    setNewAddr({ ...newAddr, street: '', city: '' });
  };

  const handlePlaceOrder = () => {
    if (!activeAddress || !selectedQuote || cartItems.length === 0) return;
    const paymentDetailLabel =
      paymentMethod === 'card'
        ? `Card •••• ${cardNumber.slice(-4)}`
        : paymentMethod === 'wallet'
          ? walletType
          : 'Cash on Delivery';

    const order = placeOrder({
      shippingAddress: activeAddress,
      shippingQuote: selectedQuote,
      paymentMethod,
      paymentDetailLabel,
      couponCode: appliedCoupon?.code,
      discountAmount,
      taxAmount,
      subtotal,
      total: grandTotal,
    });
    router.push(`/order-confirmation/${order.id}`);
  };

  if (cartItems.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center space-y-4">
        <h1 className="font-display text-3xl font-bold text-white">Your basket is empty</h1>
        <Link
          href="/shop"
          className="inline-block rounded-full bg-[#d8b879] px-7 py-3 text-sm font-bold text-[#101c18]"
        >
          Browse Dairy Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="mb-8 border-b border-white/10 pb-5">
        <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#d8b879]">
          Secure Cold-Chain Checkout
        </span>
        <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-white">
          Delivery, Dynamic Shipping &amp; Payment
        </h1>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
          {/* 1. Delivery Address */}
          <section className="rounded-3xl border border-white/15 bg-[#174638]/55 p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-bold text-white">
                <MapPin className="h-5 w-5 text-[#d8b879]" />
                <h2>1. Select Delivery Address</h2>
              </div>
              <button
                onClick={() => setShowNewAddress(!showNewAddress)}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#d8b879] hover:underline"
              >
                <Plus className="h-3.5 w-3.5" /> Add Address
              </button>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {customer.addresses.map((addr) => (
                <button
                  key={addr.id}
                  type="button"
                  onClick={() => setSelectedAddressId(addr.id)}
                  className={`rounded-2xl border p-4 text-left transition ${
                    selectedAddressId === addr.id
                      ? 'border-[#d8b879] bg-[#102d24] ring-1 ring-[#d8b879]'
                      : 'border-white/15 bg-[#101c18]/50 hover:border-white/35'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[#d8b879] px-2.5 py-0.5 text-[11px] font-bold text-[#101c18]">
                      {addr.label}
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#e9dfc9]/80">
                      PIN: {addr.postcode}
                    </span>
                  </div>
                  <p className="mt-2 font-bold text-sm text-white">{addr.fullName}</p>
                  <p className="text-xs text-[#e9dfc9]/80 mt-0.5">
                    {addr.street}, {addr.city}, {addr.state}
                  </p>
                  <p className="text-xs text-[#e9dfc9]/60 mt-1">{addr.phone}</p>
                </button>
              ))}
            </div>

            {showNewAddress && (
              <form
                onSubmit={handleSaveAddress}
                className="mt-4 grid gap-3 rounded-2xl border border-white/15 bg-[#101c18]/75 p-4 sm:grid-cols-2"
              >
                <input
                  required
                  placeholder="Label (e.g. Parents Home)"
                  value={newAddr.label}
                  onChange={(e) => setNewAddr({ ...newAddr, label: e.target.value })}
                  className="rounded-xl border border-white/15 bg-[#102d24] px-3 py-2 text-sm text-white outline-none"
                />
                <input
                  required
                  placeholder="6-Digit Postcode (e.g. 560001)"
                  maxLength={6}
                  value={newAddr.postcode}
                  onChange={(e) => setNewAddr({ ...newAddr, postcode: e.target.value })}
                  className="rounded-xl border border-white/15 bg-[#102d24] px-3 py-2 text-sm text-white font-mono outline-none"
                />
                <input
                  required
                  placeholder="Street Address"
                  value={newAddr.street}
                  onChange={(e) => setNewAddr({ ...newAddr, street: e.target.value })}
                  className="sm:col-span-2 rounded-xl border border-white/15 bg-[#102d24] px-3 py-2 text-sm text-white outline-none"
                />
                <input
                  required
                  placeholder="City"
                  value={newAddr.city}
                  onChange={(e) => setNewAddr({ ...newAddr, city: e.target.value })}
                  className="rounded-xl border border-white/15 bg-[#102d24] px-3 py-2 text-sm text-white outline-none"
                />
                <input
                  required
                  placeholder="State"
                  value={newAddr.state}
                  onChange={(e) => setNewAddr({ ...newAddr, state: e.target.value })}
                  className="rounded-xl border border-white/15 bg-[#102d24] px-3 py-2 text-sm text-white outline-none"
                />
                <button
                  type="submit"
                  className="sm:col-span-2 rounded-full bg-[#d8b879] py-2 text-sm font-bold text-[#101c18]"
                >
                  Save &amp; Use Address
                </button>
              </form>
            )}
          </section>

          {/* 2. Dynamic Shipping Module */}
          <section className="rounded-3xl border border-white/15 bg-[#174638]/55 p-6 space-y-4 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-bold text-white">
                <Truck className="h-5 w-5 text-[#d8b879]" />
                <h2>2. Dynamic Cold-Chain Shipping Carrier</h2>
              </div>
              {selectedQuote && (
                <span className="rounded-full bg-[#d8b879] px-3 py-1 text-xs font-bold text-[#101c18]">
                  {selectedQuote.zoneLabel} • {selectedQuote.distanceKm} km
                </span>
              )}
            </div>

            {selectedQuote && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-2xl bg-[#101c18]/75 p-3.5 text-xs border border-white/10">
                <div>
                  <p className="text-[#e9dfc9]/65">Products</p>
                  <p className="font-bold text-white">{selectedQuote.itemCount} items</p>
                </div>
                <div>
                  <p className="text-[#e9dfc9]/65">Actual Weight</p>
                  <p className="font-mono font-bold text-white">{selectedQuote.actualWeightKg} kg</p>
                </div>
                <div>
                  <p className="text-[#e9dfc9]/65">Volumetric Wt</p>
                  <p className="font-mono font-bold text-white">{selectedQuote.volumetricWeightKg} kg</p>
                </div>
                <div>
                  <p className="text-[#e9dfc9]/65">Chargeable Wt</p>
                  <p className="font-mono font-bold text-[#d8b879]">{selectedQuote.chargeableWeightKg} kg</p>
                </div>
              </div>
            )}

            <div className="space-y-3">
              {shippingQuotes.map((quote) => {
                const isSelected = selectedQuote?.providerId === quote.providerId;
                return (
                  <button
                    key={quote.providerId}
                    type="button"
                    onClick={() => setSelectedProviderId(quote.providerId)}
                    className={`w-full rounded-2xl border p-4 text-left transition flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      isSelected
                        ? 'border-[#d8b879] bg-[#102d24] ring-1 ring-[#d8b879]'
                        : 'border-white/15 bg-[#101c18]/50 hover:border-white/35'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-white">
                          {quote.providerName}
                        </span>
                        <span className="rounded-full border border-[#d8b879]/40 bg-[#174638] px-2 py-0.5 text-[11px] font-semibold text-[#d8b879]">
                          {quote.estimatedDays}
                        </span>
                      </div>
                      <p className="text-xs text-[#e9dfc9]/75 mt-0.5">{quote.serviceLevel}</p>
                      <p className="text-[11px] text-[#e9dfc9]/55 mt-1">
                        Base ₹{quote.baseRate} + Wt ₹{quote.weightSurcharge} + Zone ₹
                        {quote.distanceSurcharge} + 4°C Box ₹{quote.coldChainFee}
                      </p>
                    </div>
                    <div className="text-left sm:text-right">
                      <span className="text-lg font-extrabold text-[#d8b879]">
                        {quote.freeShippingApplied ? 'FREE' : formatCurrency(quote.totalCost)}
                      </span>
                      {quote.freeShippingApplied && (
                        <p className="text-[11px] text-emerald-300 font-semibold">
                          Free Shipping Applied
                        </p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 3. Payment Gateway Integration */}
          <section className="rounded-3xl border border-white/15 bg-[#174638]/55 p-6 space-y-5 shadow-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-bold text-white">
                <Lock className="h-5 w-5 text-[#d8b879]" />
                <h2>3. Payment Method</h2>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-300">
                <ShieldCheck className="h-4 w-4" /> 256-bit Encrypted Gateway
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {[
                { id: 'card' as const, label: 'Credit / Debit Card', icon: CreditCard },
                { id: 'wallet' as const, label: 'Digital Wallets / UPI', icon: Smartphone },
                { id: 'cod' as const, label: 'Cash on Delivery', icon: Wallet },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setPaymentMethod(m.id)}
                  className={`flex items-center gap-2.5 rounded-2xl border p-3.5 text-sm font-semibold transition ${
                    paymentMethod === m.id
                      ? 'border-[#d8b879] bg-[#d8b879] text-[#101c18]'
                      : 'border-white/15 bg-[#101c18]/55 text-[#e9dfc9] hover:border-white/35'
                  }`}
                >
                  <m.icon className="h-4 w-4 shrink-0" />
                  <span>{m.label}</span>
                </button>
              ))}
            </div>

            {paymentMethod === 'card' && (
              <div className="grid gap-3 rounded-2xl border border-white/10 bg-[#101c18]/75 p-4 sm:grid-cols-3">
                <div className="sm:col-span-3">
                  <label className="block text-xs font-semibold text-[#e9dfc9]/80 mb-1">
                    Card Number
                  </label>
                  <input
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#102d24] px-3 py-2 text-sm text-white font-mono outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#e9dfc9]/80 mb-1">
                    Expiry (MM/YY)
                  </label>
                  <input
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#102d24] px-3 py-2 text-sm text-white font-mono outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#e9dfc9]/80 mb-1">
                    CVV
                  </label>
                  <input
                    type="password"
                    value={cardCvv}
                    onChange={(e) => setCardCvv(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#102d24] px-3 py-2 text-sm text-white font-mono outline-none"
                  />
                </div>
              </div>
            )}

            {paymentMethod === 'wallet' && (
              <div className="grid gap-2 sm:grid-cols-2 rounded-2xl border border-white/10 bg-[#101c18]/75 p-4">
                {['Google Pay / UPI', 'PhonePe Wallet', 'Paytm Postpaid / UPI', 'Amazon Pay'].map(
                  (w) => (
                    <button
                      type="button"
                      key={w}
                      onClick={() => setWalletType(w)}
                      className={`rounded-xl border px-4 py-2.5 text-left text-xs font-semibold ${
                        walletType === w
                          ? 'border-[#d8b879] bg-[#d8b879] text-[#101c18]'
                          : 'border-white/10 bg-[#102d24] text-[#e9dfc9]'
                      }`}
                    >
                      {w}
                    </button>
                  )
                )}
              </div>
            )}

            {paymentMethod === 'cod' && (
              <div className="rounded-2xl border border-[#d8b879]/40 bg-[#101c18]/75 p-4 text-xs text-[#e9dfc9]">
                Pay via Cash or UPI QR at your doorstep when the cold-chain rider arrives.
              </div>
            )}
          </section>
        </div>

        {/* Right: Order Summary */}
        <aside className="rounded-3xl border border-[#d8b879]/30 bg-[#f7f2e7] p-6 space-y-5 h-fit sticky top-24 text-[#101c18] shadow-2xl">
          <div className="flex items-center gap-2 font-display text-lg font-bold text-[#101c18]">
            <Package className="h-5 w-5 text-[#174638]" />
            <h2>Order Summary</h2>
          </div>

          <div className="space-y-2.5 max-h-52 overflow-y-auto pr-1 border-b border-[#e9dfc9] pb-4">
            {cartItems.map(({ product, quantity }) => (
              <div key={product.id} className="flex justify-between text-xs">
                <span className="text-neutral-700">
                  {product.name} × <strong>{quantity}</strong>
                </span>
                <span className="font-semibold text-[#101c18]">
                  {formatCurrency(product.price * quantity)}
                </span>
              </div>
            ))}
          </div>

          {/* Coupon */}
          <div className="space-y-2">
            <div className="flex gap-2">
              <div className="flex flex-1 items-center rounded-xl border border-[#102d24]/20 bg-white px-3 py-2">
                <Tag className="h-3.5 w-3.5 text-neutral-400 mr-2" />
                <input
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="Coupon (e.g. FRESH15)"
                  className="w-full bg-transparent text-xs uppercase outline-none"
                />
              </div>
              <button
                type="button"
                onClick={handleApplyCoupon}
                className="rounded-xl bg-[#102d24] px-4 py-2 text-xs font-semibold text-[#e9dfc9] hover:bg-[#174638]"
              >
                Apply
              </button>
            </div>
            {couponError && <p className="text-[11px] text-red-600">{couponError}</p>}
            {appliedCoupon && (
              <p className="text-[11px] font-semibold text-emerald-700">
                Applied {appliedCoupon.code}: -{formatCurrency(discountAmount)}
              </p>
            )}
          </div>

          <div className="space-y-2 border-t border-[#e9dfc9] pt-4 text-sm">
            <div className="flex justify-between text-neutral-600">
              <span>Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            {discountAmount > 0 && (
              <div className="flex justify-between text-emerald-700 font-medium">
                <span>Coupon Discount</span>
                <span>-{formatCurrency(discountAmount)}</span>
              </div>
            )}
            <div className="flex justify-between text-neutral-600">
              <span>GST (Category Rules)</span>
              <span>{formatCurrency(taxAmount)}</span>
            </div>
            <div className="flex justify-between text-neutral-600">
              <span>Dynamic Shipping</span>
              <span>
                {shippingCost === 0 ? 'FREE' : formatCurrency(shippingCost)}
              </span>
            </div>
            <div className="flex justify-between border-t border-[#e9dfc9] pt-3 text-lg font-extrabold text-[#101c18]">
              <span>Total</span>
              <span>{formatCurrency(grandTotal)}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handlePlaceOrder}
            className="w-full rounded-full bg-[#102d24] py-3.5 text-sm font-bold text-[#d8b879] hover:bg-[#174638] transition shadow-md"
          >
            {paymentMethod === 'cod'
              ? `Place COD Order • ${formatCurrency(grandTotal)}`
              : `Pay & Place Order • ${formatCurrency(grandTotal)}`}
          </button>
        </aside>
      </div>
    </div>
  );
}
