'use client';

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { CheckCircle2, MapPin, Package, Truck } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { formatCurrency } from '@/lib/shipping';

export default function OrderConfirmationPage() {
  const params = useParams<{ id: string }>();
  const { orders } = useApp();
  const order = orders.find((o) => o.id === params.id || o.orderNumber === params.id);

  if (!order) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center space-y-4">
        <h1 className="font-display text-3xl font-bold text-white">Order not found</h1>
        <Link
          href="/shop"
          className="inline-block rounded-full bg-[#d8b879] px-6 py-2.5 text-sm font-bold text-[#101c18]"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35 }}
        className="rounded-3xl border border-[#d8b879]/35 bg-[#174638]/65 p-8 sm:p-10 space-y-6 shadow-2xl backdrop-blur-md"
      >
        <div className="text-center space-y-3">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 18 }}
            className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#d8b879] text-[#101c18]"
          >
            <CheckCircle2 className="h-9 w-9" />
          </motion.div>
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.22em] text-[#d8b879]">
            Order Confirmed
          </span>
          <h1 className="font-display text-3xl font-bold text-white">
            Thank You, {order.customerName.split(' ')[0]}!
          </h1>
          <p className="text-sm text-[#e9dfc9]/85">
            Order ID: <strong className="text-white">{order.orderNumber}</strong> •
            Payment: <strong className="uppercase text-[#d8b879]">{order.paymentStatus.replace(/_/g, ' ')}</strong>
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 rounded-2xl bg-[#101c18]/75 p-5 border border-white/10 text-xs">
          <div className="space-y-1">
            <p className="flex items-center gap-1.5 font-bold text-[#d8b879]">
              <MapPin className="h-3.5 w-3.5" /> Shipping Address
            </p>
            <p className="text-white">{order.shippingAddress.fullName}</p>
            <p className="text-[#e9dfc9]/75">
              {order.shippingAddress.street}, {order.shippingAddress.city},{' '}
              {order.shippingAddress.state} — {order.shippingAddress.postcode}
            </p>
          </div>
          <div className="space-y-1">
            <p className="flex items-center gap-1.5 font-bold text-[#d8b879]">
              <Truck className="h-3.5 w-3.5" /> Estimated Delivery
            </p>
            <p className="text-white">{order.shippingQuote.providerName}</p>
            <p className="font-semibold text-[#d8b879]">
              {order.shippingQuote.estimatedDays} • AWB: {order.trackingNumber}
            </p>
          </div>
        </div>

        <div className="space-y-2 border-t border-white/10 pt-4 text-sm">
          <p className="flex items-center gap-1.5 font-bold text-[#d8b879] text-xs uppercase tracking-wider">
            <Package className="h-4 w-4" /> Products Ordered
          </p>
          {order.items.map((item) => (
            <div key={item.productId} className="flex justify-between text-[#e9dfc9]">
              <span>
                {item.productName} ({item.unit}) × <strong>{item.quantity}</strong>
              </span>
              <span className="font-semibold text-white">{formatCurrency(item.price * item.quantity)}</span>
            </div>
          ))}
          <div className="flex justify-between border-t border-white/10 pt-3 text-base font-extrabold text-white">
            <span>Grand Total</span>
            <span className="text-[#d8b879]">{formatCurrency(order.total)}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href={`/track-order?order=${encodeURIComponent(order.orderNumber)}`}
            className="rounded-full bg-[#d8b879] px-7 py-3 text-sm font-bold text-[#101c18] hover:bg-[#e9dfc9]"
          >
            Track Order
          </Link>
          <Link
            href="/shop"
            className="rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
          >
            Continue Shopping
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
