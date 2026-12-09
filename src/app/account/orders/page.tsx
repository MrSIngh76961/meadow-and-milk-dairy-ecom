'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Clock, Package, Truck, XCircle } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { formatCurrency } from '@/lib/shipping';
import { AccountShell } from '@/components/AccountShell';
import { OrderStatus } from '@/types';

const STATUS_BADGE: Record<OrderStatus, string> = {
  pending: 'bg-amber-100 text-amber-800',
  confirmed: 'bg-blue-100 text-blue-800',
  packed: 'bg-indigo-100 text-indigo-800',
  shipped: 'bg-purple-100 text-purple-800',
  out_for_delivery: 'bg-sky-100 text-sky-800',
  delivered: 'bg-emerald-100 text-emerald-800',
  cancelled: 'bg-red-100 text-red-700',
};

export default function AccountOrdersPage() {
  const { orders, customer, cancelOrder } = useApp();
  const [cancellingId, setCancellingId] = useState<string | null>(null);
  const [reason, setReason] = useState('Ordered by mistake');

  const myOrders = orders.filter((o) => o.customerId === customer.id);

  const handleConfirmCancel = (orderId: string) => {
    cancelOrder(orderId, reason);
    setCancellingId(null);
  };

  return (
    <AccountShell
      title="Order History & Live Tracking"
      subtitle="Track your cold-chain shipments or cancel eligible orders before dispatch."
    >
      <div className="space-y-5">
        {myOrders.map((order) => {
          const canCancel = ['pending', 'confirmed', 'packed'].includes(order.status);
          return (
            <div
              key={order.id}
              className="rounded-3xl border border-[#e6e2d8] bg-white p-6 space-y-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#f3f0e8] pb-4">
                <div>
                  <div className="flex items-center gap-2.5">
                    <Link
                      href={`/account/orders/${order.id}`}
                      className="font-bold text-base text-[#17211d] hover:text-[#1f4e3d] hover:underline"
                    >
                      {order.orderNumber}
                    </Link>
                    <span
                      className={`rounded-full px-3 py-0.5 text-[11px] font-bold uppercase ${STATUS_BADGE[order.status]}`}
                    >
                      {order.status.replace(/_/g, ' ')}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-500 mt-1">
                    Placed {new Date(order.createdAt).toLocaleDateString()} • AWB:{' '}
                    <span className="font-mono font-semibold text-[#17211d]">
                      {order.trackingNumber}
                    </span>
                  </p>
                </div>

                <div className="text-left sm:text-right">
                  <p className="text-lg font-extrabold text-[#17211d]">
                    {formatCurrency(order.total)}
                  </p>
                  <p className="text-xs text-neutral-500">
                    {order.shippingQuote.providerName}
                  </p>
                </div>
              </div>

              {/* Items */}
              <div className="space-y-1.5 text-sm">
                {order.items.map((item) => (
                  <div key={item.productId} className="flex justify-between text-neutral-700">
                    <span>
                      {item.productName} ({item.unit}) × <strong>{item.quantity}</strong>
                    </span>
                    <span className="font-semibold">
                      {formatCurrency(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Tracking Timeline */}
              <div className="rounded-2xl bg-[#faf8f3] p-4 space-y-3 border border-[#f0ede4]">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1f4e3d]">
                  <Truck className="h-4 w-4" />
                  <span>Shipment Timeline</span>
                </div>
                <div className="space-y-2.5">
                  {order.timeline.map((step, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-xs">
                      {step.status === 'cancelled' ? (
                        <XCircle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
                      ) : step.status === 'delivered' ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                      ) : (
                        <Clock className="h-4 w-4 text-[#1f4e3d] shrink-0 mt-0.5" />
                      )}
                      <div className="flex-1">
                        <p className="font-semibold text-[#17211d]">{step.label}</p>
                        <p className="text-[11px] text-neutral-500">
                          {new Date(step.timestamp).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Status-based Cancellation */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <p className="text-xs text-neutral-500">
                  Delivering to: {order.shippingAddress.street}, {order.shippingAddress.city}{' '}
                  ({order.shippingAddress.postcode})
                </p>

                {canCancel ? (
                  cancellingId === order.id ? (
                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        className="rounded-xl border border-[#e6e2d8] px-3 py-1.5 text-xs"
                      >
                        <option>Ordered by mistake</option>
                        <option>Need to change delivery address</option>
                        <option>Out of town</option>
                      </select>
                      <button
                        onClick={() => handleConfirmCancel(order.id)}
                        className="rounded-full bg-red-600 px-4 py-1.5 text-xs font-bold text-white"
                      >
                        Confirm Cancel
                      </button>
                      <button
                        onClick={() => setCancellingId(null)}
                        className="text-xs text-neutral-500 hover:underline"
                      >
                        Keep
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setCancellingId(order.id)}
                      className="rounded-full border border-red-200 px-4 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                    >
                      Cancel Order
                    </button>
                  )
                ) : (
                  <span className="inline-flex items-center gap-1 text-[11px] text-neutral-400">
                    <Package className="h-3.5 w-3.5" />
                    {order.status === 'cancelled'
                      ? 'Order Cancelled'
                      : 'Cancellation locked after dispatch'}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </AccountShell>
  );
}
