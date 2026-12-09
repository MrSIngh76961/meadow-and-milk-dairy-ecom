'use client';

import React from 'react';
import { Tag } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { ProductCard } from '@/components/ProductCard';

export default function OffersPage() {
  const { products, coupons } = useApp();
  const discounted = products.filter(
    (p) => p.isActive && p.compareAtPrice && p.compareAtPrice > p.price
  );
  const activeCoupons = coupons.filter((c) => c.active);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 space-y-10">
      <div className="rounded-3xl border border-[#d8b879]/35 bg-gradient-to-r from-[#174638] to-[#101c18] p-8 sm:p-12 text-white space-y-3 shadow-xl">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#d8b879] px-3 py-1 text-xs font-bold text-[#101c18]">
          <Tag className="h-3.5 w-3.5" /> Harvest Deals &amp; Coupons
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-bold">Offers &amp; Dairy Bundles</h1>
        <p className="text-sm text-[#e9dfc9]/85 max-w-2xl">
          Save on farm-fresh A2 milk, Bilona ghee, and cultured butter with active seasonal
          discounts.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {activeCoupons.map((c) => (
          <div
            key={c.id}
            className="rounded-2xl border border-white/15 bg-[#174638]/55 p-5 flex items-center justify-between hover:bg-[#174638] transition"
          >
            <div>
              <p className="font-mono text-base font-extrabold text-[#d8b879]">{c.code}</p>
              <p className="text-xs text-[#e9dfc9]/80 mt-0.5">{c.description}</p>
            </div>
            <span className="rounded-full bg-[#d8b879] px-3 py-1 text-xs font-bold text-[#101c18]">
              Active
            </span>
          </div>
        ))}
      </div>

      <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3 pt-2">
        {discounted.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
