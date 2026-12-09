'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { ProductCard } from '@/components/ProductCard';

export default function NewArrivalsPage() {
  const { products } = useApp();
  const arrivals = [...products].filter((p) => p.isActive).reverse().slice(0, 6);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 space-y-8">
      <div className="border-b border-white/10 pb-5">
        <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#d8b879]">
          Freshly Bottled &amp; Cave-Released
        </span>
        <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-white">New Arrivals</h1>
      </div>

      <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3 pt-2">
        {arrivals.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
