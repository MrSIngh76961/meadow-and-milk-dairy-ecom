'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { formatCurrency } from '@/lib/shipping';
import { AccountShell } from '@/components/AccountShell';

export default function AccountPaymentsPage() {
  const { orders, customer } = useApp();
  const myOrders = orders.filter((o) => o.customerId === customer.id);

  return (
    <AccountShell
      title="Payment & Refund History"
      subtitle="View all card, digital wallet, COD transactions, and refund statuses."
    >
      <div className="overflow-hidden rounded-3xl border border-[#e6e2d8] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#e6e2d8] bg-[#faf8f3] text-xs uppercase text-neutral-500">
              <tr>
                <th className="px-5 py-3.5">Order</th>
                <th className="px-5 py-3.5">Reference</th>
                <th className="px-5 py-3.5">Method</th>
                <th className="px-5 py-3.5">Amount</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f3f0e8]">
              {myOrders.map((o) => (
                <tr key={o.id} className="hover:bg-[#faf8f3]/60">
                  <td className="px-5 py-4 font-bold text-[#17211d]">{o.orderNumber}</td>
                  <td className="px-5 py-4 font-mono text-xs text-neutral-600">
                    {o.paymentReference}
                  </td>
                  <td className="px-5 py-4 text-xs text-neutral-700">
                    {o.paymentDetailLabel}
                  </td>
                  <td className="px-5 py-4 font-bold text-[#17211d]">
                    {formatCurrency(o.total)}
                    {o.refundAmount && (
                      <span className="block text-[11px] font-medium text-emerald-700">
                        Refunded: {formatCurrency(o.refundAmount)}
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase ${
                        o.paymentStatus === 'paid'
                          ? 'bg-emerald-100 text-emerald-800'
                          : o.paymentStatus === 'refunded' || o.paymentStatus === 'partially_refunded'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {o.paymentStatus.replace(/_/g, ' ')}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-xs text-neutral-500">
                    {new Date(o.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AccountShell>
  );
}
