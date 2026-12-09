'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { formatCurrency } from '@/lib/shipping';
import { AdminShell } from '@/components/AdminShell';
import { OrderStatus } from '@/types';

const STATUS_OPTIONS: OrderStatus[] = [
  'pending',
  'confirmed',
  'packed',
  'shipped',
  'out_for_delivery',
  'delivered',
  'cancelled',
];

export default function AdminOrdersPage() {
  const { orders, updateOrderStatus } = useApp();
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const filtered =
    filterStatus === 'all'
      ? orders
      : orders.filter((o) => o.status === filterStatus);

  return (
    <AdminShell
      title="Order Management"
      subtitle="Update fulfillment stages, inspect carrier AWBs, and trigger customer email updates."
    >
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setFilterStatus('all')}
          className={`rounded-full px-4 py-1.5 text-xs font-bold ${
            filterStatus === 'all'
              ? 'bg-[#1f4e3d] text-white'
              : 'bg-white border border-[#e6e2d8] text-neutral-700'
          }`}
        >
          All ({orders.length})
        </button>
        {STATUS_OPTIONS.map((st) => (
          <button
            key={st}
            onClick={() => setFilterStatus(st)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize ${
              filterStatus === st
                ? 'bg-[#1f4e3d] text-white'
                : 'bg-white border border-[#e6e2d8] text-neutral-700'
            }`}
          >
            {st.replace(/_/g, ' ')}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.map((order) => (
          <div
            key={order.id}
            className="rounded-3xl border border-[#e6e2d8] bg-white p-6 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#f3f0e8] pb-3">
              <div>
                <p className="font-bold text-base text-[#17211d]">
                  {order.orderNumber}{' '}
                  <span className="text-xs font-normal text-neutral-500">
                    • {order.customerName} ({order.customerEmail})
                  </span>
                </p>
                <p className="text-xs text-neutral-500 mt-0.5">
                  Carrier: <strong>{order.shippingQuote.providerName}</strong> • AWB:{' '}
                  <span className="font-mono">{order.trackingNumber}</span> • Chg. Wt:{' '}
                  {order.shippingQuote.chargeableWeightKg}kg
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-base font-extrabold text-[#17211d]">
                  {formatCurrency(order.total)}
                </span>
                <select
                  value={order.status}
                  onChange={(e) =>
                    updateOrderStatus(order.id, e.target.value as OrderStatus)
                  }
                  className="rounded-xl border border-[#e6e2d8] bg-[#faf8f3] px-3 py-1.5 text-xs font-bold text-[#1f4e3d] outline-none"
                >
                  {STATUS_OPTIONS.map((st) => (
                    <option key={st} value={st}>
                      {st.replace(/_/g, ' ').toUpperCase()}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid gap-2 text-xs text-neutral-600 sm:grid-cols-2">
              <div>
                <p className="font-bold text-[#17211d] mb-1">Items</p>
                {order.items.map((item) => (
                  <p key={item.productId}>
                    {item.productName} × {item.quantity} ({formatCurrency(item.price * item.quantity)})
                  </p>
                ))}
              </div>
              <div>
                <p className="font-bold text-[#17211d] mb-1">Delivery Address</p>
                <p>
                  {order.shippingAddress.street}, {order.shippingAddress.city},{' '}
                  {order.shippingAddress.state} — {order.shippingAddress.postcode}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </AdminShell>
  );
}
