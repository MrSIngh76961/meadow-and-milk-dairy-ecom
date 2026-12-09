'use client';

import React, { Suspense, useState, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, Clock, MapPin, Package, Search, Truck, XCircle } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { formatCurrency } from '@/lib/shipping';

const ALL_STAGES = [
  { key: 'pending', label: 'Order Placed' },
  { key: 'confirmed', label: 'Payment Confirmed' },
  { key: 'packed', label: 'Packed at 4°C' },
  { key: 'shipped', label: 'Shipped' },
  { key: 'out_for_delivery', label: 'Out for Delivery' },
  { key: 'delivered', label: 'Delivered' },
];

function TrackOrderContent() {
  const searchParams = useSearchParams();
  const { orders } = useApp();
  const [orderInput, setOrderInput] = useState(searchParams.get('order') || 'MM-2026-8509');
  const [contactInput, setContactInput] = useState('');
  const [searchedId, setSearchedId] = useState(searchParams.get('order') || 'MM-2026-8509');

  useEffect(() => {
    const q = searchParams.get('order');
    if (q) {
      setOrderInput(q);
      setSearchedId(q);
    }
  }, [searchParams]);

  const foundOrder = orders.find(
    (o) =>
      o.orderNumber.toLowerCase() === searchedId.trim().toLowerCase() &&
      (!contactInput.trim() ||
        o.customerEmail.toLowerCase().includes(contactInput.trim().toLowerCase()) ||
        o.shippingAddress.phone.includes(contactInput.trim()))
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchedId(orderInput);
  };

  const currentStageIdx = foundOrder
    ? ALL_STAGES.findIndex((s) => s.key === foundOrder.status)
    : -1;

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 space-y-8">
      <div className="text-center space-y-2">
        <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#d8b879]">
          Cold-Chain Live Tracking
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">Track Your Order</h1>
        <p className="text-sm text-[#e9dfc9]/75">
          Enter your Order ID (e.g. MM-2026-8509, MM-2026-8412, MM-2026-8544) to inspect real-time progress.
        </p>
      </div>

      <form
        onSubmit={handleSearch}
        className="rounded-3xl border border-white/15 bg-[#174638]/55 p-6 grid gap-3 sm:grid-cols-3 shadow-xl"
      >
        <input
          required
          value={orderInput}
          onChange={(e) => setOrderInput(e.target.value)}
          placeholder="Order ID (e.g. MM-2026-8509)"
          className="rounded-xl border border-white/15 bg-[#101c18] px-3.5 py-2.5 text-sm text-white font-mono outline-none focus:border-[#d8b879]"
        />
        <input
          value={contactInput}
          onChange={(e) => setContactInput(e.target.value)}
          placeholder="Email or Phone (optional)"
          className="rounded-xl border border-white/15 bg-[#101c18] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#d8b879]"
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#d8b879] py-2.5 px-6 text-sm font-bold text-[#101c18] hover:bg-[#e9dfc9]"
        >
          <Search className="h-4 w-4" /> Track Order
        </button>
      </form>

      {foundOrder ? (
        <div className="rounded-3xl border border-white/15 bg-[#174638]/55 p-6 sm:p-8 space-y-6 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <h2 className="font-display text-xl font-bold text-white">{foundOrder.orderNumber}</h2>
              <p className="text-xs text-[#e9dfc9]/75">
                Carrier: <strong className="text-white">{foundOrder.shippingQuote.providerName}</strong> • AWB:{' '}
                <span className="font-mono font-semibold text-[#d8b879]">{foundOrder.trackingNumber}</span>
              </p>
            </div>
            <span className="rounded-full bg-[#d8b879] px-4 py-1 text-xs font-bold uppercase text-[#101c18]">
              {foundOrder.status.replace(/_/g, ' ')}
            </span>
          </div>

          {foundOrder.status === 'cancelled' ? (
            <div className="flex items-center gap-2 rounded-2xl bg-red-950/60 border border-red-400/30 p-4 text-sm text-red-200">
              <XCircle className="h-5 w-5 shrink-0" />
              <span>Order Cancelled ({foundOrder.cancellationReason || 'Customer Request'})</span>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-6 gap-2">
              {ALL_STAGES.map((stage, idx) => {
                const done = idx <= currentStageIdx;
                return (
                  <div
                    key={stage.key}
                    className={`rounded-2xl border p-3 text-center text-xs ${
                      done
                        ? 'border-[#d8b879] bg-[#d8b879] text-[#101c18] font-bold'
                        : 'border-white/15 bg-[#101c18]/60 text-[#e9dfc9]/50'
                    }`}
                  >
                    {done ? (
                      <CheckCircle2 className="mx-auto h-4 w-4 mb-1" />
                    ) : (
                      <Clock className="mx-auto h-4 w-4 mb-1" />
                    )}
                    {stage.label}
                  </div>
                );
              })}
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2 text-xs">
            <div className="rounded-2xl bg-[#101c18]/70 p-4 space-y-1">
              <p className="flex items-center gap-1.5 font-bold text-[#d8b879]">
                <MapPin className="h-4 w-4" /> Delivery Address
              </p>
              <p className="text-white">{foundOrder.shippingAddress.fullName}</p>
              <p className="text-[#e9dfc9]/75">
                {foundOrder.shippingAddress.street}, {foundOrder.shippingAddress.city} —{' '}
                {foundOrder.shippingAddress.postcode}
              </p>
            </div>
            <div className="rounded-2xl bg-[#101c18]/70 p-4 space-y-1">
              <p className="flex items-center gap-1.5 font-bold text-[#d8b879]">
                <Package className="h-4 w-4" /> Order Summary
              </p>
              <p className="text-white">
                {foundOrder.items.length} items • Total:{' '}
                <strong className="text-[#d8b879]">{formatCurrency(foundOrder.total)}</strong>
              </p>
              <p className="text-[#e9dfc9]/75">
                ETA: {foundOrder.shippingQuote.estimatedDays}
              </p>
            </div>
          </div>

          <div className="flex justify-between items-center pt-2 text-xs">
            <span className="flex items-center gap-1.5 text-[#e9dfc9]/75">
              <Truck className="h-4 w-4 text-[#d8b879]" /> Live cold-chain updates enabled
            </span>
            <Link href="/contact" className="font-bold text-[#d8b879] hover:underline">
              Need help? Contact Support
            </Link>
          </div>
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-white/20 bg-[#174638]/30 p-10 text-center text-sm text-[#e9dfc9]/75">
          No order matched <strong className="text-white">{searchedId}</strong>. Check your Order ID and try again.
        </div>
      )}
    </div>
  );
}

export default function TrackOrderPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-sm text-[#e9dfc9]">Loading tracker...</div>}>
      <TrackOrderContent />
    </Suspense>
  );
}
