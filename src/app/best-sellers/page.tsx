'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { ProductCard } from '@/components/ProductCard';

export default function BestSellersPage() {
  const { products } = useApp();
  const bestSellers = [...products]
    .filter((p) => p.isActive)
    .sort((a, b) => b.reviewCount - a.reviewCount)
    .slice(0, 6);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 space-y-8">
      <div className="border-b border-white/10 pb-5">
        <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#d8b879]">
          Customer Favorites
        </span>
        <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-white">Best Sellers</h1>
      </div>

      <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3 pt-2">
        {bestSellers.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
