'use client';

import React from 'react';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { ProductCard } from '@/components/ProductCard';

export default function PublicWishlistPage() {
  const { wishlist, products } = useApp();
  const saved = products.filter((p) => wishlist.includes(p.id));
  const recommended = products.filter((p) => !wishlist.includes(p.id)).slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 space-y-12">
      <div className="border-b border-white/10 pb-5">
        <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#d8b879]">
          Saved Favorites
        </span>
        <h1 className="mt-1 font-display text-3xl font-bold text-white">
          My Dairy Wishlist ({saved.length})
        </h1>
      </div>

      {saved.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-white/20 bg-[#174638]/30 p-14 text-center space-y-3">
          <Heart className="mx-auto h-10 w-10 text-[#d8b879]/60" />
          <p className="text-lg font-bold text-white">No saved dairy items yet</p>
          <Link
            href="/shop"
            className="inline-block rounded-full bg-[#d8b879] px-6 py-2.5 text-sm font-bold text-[#101c18]"
          >
            Explore Storefront
          </Link>
        </div>
      ) : (
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3 pt-2">
          {saved.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}

      <section className="border-t border-white/10 pt-10">
        <h2 className="font-display text-2xl font-bold text-white mb-6">Recommended For You</h2>
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3 pt-2">
          {recommended.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
