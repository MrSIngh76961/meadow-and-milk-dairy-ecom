'use client';

import React from 'react';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { AccountShell } from '@/components/AccountShell';
import { ProductCard } from '@/components/ProductCard';

export default function AccountWishlistPage() {
  const { wishlist, products } = useApp();
  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <AccountShell
      title="My Dairy Wishlist"
      subtitle="Save your favorite farmstead cheeses, A2 milk, and ghee for quick reordering."
    >
      {savedProducts.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-[#d8d3c8] bg-white p-12 text-center space-y-3">
          <Heart className="mx-auto h-10 w-10 text-neutral-300" />
          <p className="font-bold text-[#17211d]">Your wishlist is empty</p>
          <Link
            href="/shop"
            className="inline-block rounded-full bg-[#1f4e3d] px-6 py-2.5 text-xs font-bold text-white"
          >
            Browse Dairy Catalog
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {savedProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </AccountShell>
  );
}
