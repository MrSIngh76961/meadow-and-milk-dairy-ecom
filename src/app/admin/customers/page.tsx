'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { formatCurrency } from '@/lib/shipping';
import { AdminShell } from '@/components/AdminShell';

export default function AdminCustomersPage() {
  const { customersList, orders } = useApp();

  return (
    <AdminShell
      title="Customer Management"
      subtitle="View registered dairy buyers, lifetime spend, and delivery zones."
    >
      <div className="overflow-hidden rounded-3xl border border-[#e6e2d8] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#e6e2d8] bg-[#faf8f3] uppercase text-neutral-500">
              <tr>
                <th className="px-5 py-3.5">Customer</th>
                <th className="px-5 py-3.5">Phone</th>
                <th className="px-5 py-3.5">Primary City</th>
                <th className="px-5 py-3.5">Orders</th>
                <th className="px-5 py-3.5">Total Spend</th>
                <th className="px-5 py-3.5">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f3f0e8]">
              {customersList.map((c) => {
                const custOrders = orders.filter((o) => o.customerId === c.id);
                const spend = custOrders
                  .filter((o) => o.status !== 'cancelled')
                  .reduce((s, o) => s + o.total, 0);
                const primaryAddr = c.addresses[0];

                return (
                  <tr key={c.id} className="hover:bg-[#faf8f3]/50">
                    <td className="px-5 py-4">
                      <p className="font-bold text-sm text-[#17211d]">{c.name}</p>
                      <p className="text-neutral-500">{c.email}</p>
                    </td>
                    <td className="px-5 py-4">{c.phone}</td>
                    <td className="px-5 py-4">
                      {primaryAddr
                        ? `${primaryAddr.city} (${primaryAddr.postcode})`
                        : '—'}
                    </td>
                    <td className="px-5 py-4 font-bold">{custOrders.length}</td>
                    <td className="px-5 py-4 font-bold text-[#1f4e3d]">
                      {formatCurrency(spend)}
                    </td>
                    <td className="px-5 py-4 text-neutral-500">{c.joinedAt}</td>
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
