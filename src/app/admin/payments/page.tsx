'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { formatCurrency } from '@/lib/shipping';
import { AdminShell } from '@/components/AdminShell';

export default function AdminPaymentsPage() {
  const { orders, processOrderRefund } = useApp();
  const [refundInputs, setRefundInputs] = useState<Record<string, number>>({});

  return (
    <AdminShell
      title="Payments & Refund Management"
      subtitle="Track gateway settlements (Cards, UPI/Wallets, COD) and issue full or partial refunds."
    >
      <div className="overflow-hidden rounded-3xl border border-[#e6e2d8] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#e6e2d8] bg-[#faf8f3] uppercase text-neutral-500">
              <tr>
                <th className="px-5 py-3.5">Order</th>
                <th className="px-5 py-3.5">Gateway Ref</th>
                <th className="px-5 py-3.5">Method</th>
                <th className="px-5 py-3.5">Amount</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5">Refund Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f3f0e8]">
              {orders.map((o) => {
                const canRefund = o.paymentStatus === 'paid';
                const val = refundInputs[o.id] ?? o.total;

                return (
                  <tr key={o.id} className="hover:bg-[#faf8f3]/50">
                    <td className="px-5 py-4 font-bold text-[#17211d]">
                      {o.orderNumber}
                      <span className="block font-normal text-neutral-500">
                        {o.customerName}
                      </span>
                    </td>
                    <td className="px-5 py-4 font-mono">{o.paymentReference}</td>
                    <td className="px-5 py-4">{o.paymentDetailLabel}</td>
                    <td className="px-5 py-4 font-bold">
                      {formatCurrency(o.total)}
                      {o.refundAmount && (
                        <span className="block text-[11px] text-blue-700 font-medium">
                          Refunded: {formatCurrency(o.refundAmount)}
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase ${
                          o.paymentStatus === 'paid'
                            ? 'bg-emerald-100 text-emerald-800'
                            : o.paymentStatus.includes('refunded')
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {o.paymentStatus.replace(/_/g, ' ')}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      {canRefund ? (
                        <div className="flex items-center gap-2">
                          <input
                            type="number"
                            max={o.total}
                            min={1}
                            value={val}
                            onChange={(e) =>
                              setRefundInputs({
                                ...refundInputs,
                                [o.id]: Number(e.target.value),
                              })
                            }
                            className="w-20 rounded-lg border border-[#e6e2d8] px-2 py-1 font-mono"
                          />
                          <button
                            onClick={() => processOrderRefund(o.id, val)}
                            className="rounded-lg bg-[#17211d] px-3 py-1 font-bold text-white hover:bg-[#1f4e3d]"
                          >
                            Refund
                          </button>
                        </div>
                      ) : (
                        <span className="text-neutral-400">—</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
