'use client';

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, CheckCircle2, Clock, MapPin, Truck, XCircle } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { formatCurrency } from '@/lib/shipping';
import { AccountShell } from '@/components/AccountShell';

export default function AccountOrderDetailPage() {
  const params = useParams<{ id: string }>();
  const { orders } = useApp();
  const order = orders.find((o) => o.id === params.id || o.orderNumber === params.id);

  if (!order) {
    return (
      <AccountShell title="Order Details">
        <div className="rounded-3xl border border-[#e6e2d8] bg-white p-10 text-center space-y-3">
          <p className="font-bold text-[#17211d]">Order not found</p>
          <Link href="/account/orders" className="text-sm font-semibold text-[#1f4e3d] hover:underline">
            Back to My Orders
          </Link>
        </div>
      </AccountShell>
    );
  }

  return (
    <AccountShell
      title={`Order ${order.orderNumber}`}
      subtitle={`AWB: ${order.trackingNumber} • ${order.shippingQuote.providerName}`}
    >
      <Link
        href="/account/orders"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1f4e3d] hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to My Orders
      </Link>

      <div className="rounded-3xl border border-[#e6e2d8] bg-white p-6 space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 text-xs">
          <div className="rounded-2xl bg-[#faf8f3] p-4 space-y-1">
            <p className="flex items-center gap-1.5 font-bold text-[#17211d]">
              <MapPin className="h-4 w-4 text-[#1f4e3d]" /> Shipping Address
            </p>
            <p>{order.shippingAddress.fullName}</p>
            <p className="text-neutral-600">
              {order.shippingAddress.street}, {order.shippingAddress.city} —{' '}
              {order.shippingAddress.postcode}
            </p>
          </div>
          <div className="rounded-2xl bg-[#faf8f3] p-4 space-y-1">
            <p className="flex items-center gap-1.5 font-bold text-[#17211d]">
              <Truck className="h-4 w-4 text-[#1f4e3d]" /> Payment & Carrier
            </p>
            <p>{order.paymentDetailLabel} ({order.paymentStatus.replace(/_/g, ' ').toUpperCase()})</p>
            <p className="text-neutral-600">
              Chargeable Weight: {order.shippingQuote.chargeableWeightKg}kg •{' '}
              {order.shippingQuote.zoneLabel}
            </p>
          </div>
        </div>

        <div className="space-y-2 border-t border-[#f3f0e8] pt-4 text-sm">
          {order.items.map((item) => (
            <div key={item.productId} className="flex justify-between">
              <span>
                {item.productName} ({item.unit}) × <strong>{item.quantity}</strong>
              </span>
              <span className="font-semibold">{formatCurrency(item.price * item.quantity)}</span>
            </div>
          ))}
          <div className="flex justify-between border-t border-[#f3f0e8] pt-3 text-base font-extrabold text-[#17211d]">
            <span>Total</span>
            <span>{formatCurrency(order.total)}</span>
          </div>
        </div>

        <div className="space-y-2.5 border-t border-[#f3f0e8] pt-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#1f4e3d]">
            Tracking Timeline
          </h3>
          {order.timeline.map((step, i) => (
            <div key={i} className="flex items-start gap-3 text-xs">
              {step.status === 'cancelled' ? (
                <XCircle className="h-4 w-4 text-red-600 mt-0.5" />
              ) : step.status === 'delivered' ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-600 mt-0.5" />
              ) : (
                <Clock className="h-4 w-4 text-[#1f4e3d] mt-0.5" />
              )}
              <div>
                <p className="font-semibold text-[#17211d]">{step.label}</p>
                <p className="text-neutral-500">{new Date(step.timestamp).toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AccountShell>
  );
}
