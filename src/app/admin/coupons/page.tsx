'use client';

import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { formatCurrency } from '@/lib/shipping';
import { AdminShell } from '@/components/AdminShell';

export default function AdminCouponsPage() {
  const { coupons, upsertCoupon, deleteCoupon } = useApp();
  const [code, setCode] = useState('');
  const [type, setType] = useState<'percentage' | 'fixed'>('percentage');
  const [value, setValue] = useState(10);
  const [minOrder, setMinOrder] = useState(500);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;
    upsertCoupon({
      id: `coup-${Date.now()}`,
      code: code.trim().toUpperCase(),
      description:
        type === 'percentage'
          ? `${value}% off orders above ₹${minOrder}`
          : `Flat ₹${value} off orders above ₹${minOrder}`,
      type,
      value,
      minOrderAmount: minOrder,
      maxDiscount: type === 'percentage' ? 300 : undefined,
      active: true,
      expiresAt: '2027-12-31',
      usageCount: 0,
    });
    setCode('');
  };

  return (
    <AdminShell
      title="Coupons & Discounts"
      subtitle="Create promotional dairy discount codes and manage active status."
    >
      <form
        onSubmit={handleAdd}
        className="rounded-3xl border border-[#e6e2d8] bg-white p-6 grid gap-3 sm:grid-cols-5 items-end"
      >
        <div>
          <label className="block text-xs font-semibold text-neutral-500 mb-1">Code</label>
          <input
            required
            placeholder="MILK20"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-full rounded-xl border border-[#e6e2d8] px-3 py-2 text-sm uppercase font-mono"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-neutral-500 mb-1">Type</label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value as 'percentage' | 'fixed')}
            className="w-full rounded-xl border border-[#e6e2d8] px-3 py-2 text-sm"
          >
            <option value="percentage">Percentage (%)</option>
            <option value="fixed">Fixed (₹)</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-neutral-500 mb-1">Value</label>
          <input
            type="number"
            value={value}
            onChange={(e) => setValue(Number(e.target.value))}
            className="w-full rounded-xl border border-[#e6e2d8] px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-neutral-500 mb-1">
            Min Order (₹)
          </label>
          <input
            type="number"
            value={minOrder}
            onChange={(e) => setMinOrder(Number(e.target.value))}
            className="w-full rounded-xl border border-[#e6e2d8] px-3 py-2 text-sm"
          />
        </div>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#1f4e3d] py-2.5 px-4 text-xs font-bold text-white"
        >
          <Plus className="h-4 w-4" /> Create Coupon
        </button>
      </form>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {coupons.map((c) => (
          <div
            key={c.id}
            className="rounded-3xl border border-[#e6e2d8] bg-white p-5 space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="rounded-lg bg-[#faf8f3] border border-[#e6e2d8] px-3 py-1 font-mono text-sm font-extrabold text-[#1f4e3d]">
                {c.code}
              </span>
              <button
                onClick={() => upsertCoupon({ ...c, active: !c.active })}
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                  c.active
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-neutral-200 text-neutral-600'
                }`}
              >
                {c.active ? 'Active' : 'Paused'}
              </button>
            </div>
            <p className="text-xs text-neutral-600">{c.description}</p>
            <div className="flex items-center justify-between text-xs text-neutral-500 pt-2 border-t border-[#f3f0e8]">
              <span>
                Min: {formatCurrency(c.minOrderAmount)} • Used: {c.usageCount}×
              </span>
              <button
                onClick={() => deleteCoupon(c.id)}
                className="text-red-600 hover:text-red-800"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </AdminShell>
  );
}
