'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ChevronRight } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { ProductCard } from '@/components/ProductCard';

export default function CategoryPage() {
  const params = useParams<{ slug: string }>();
  const { categories, products } = useApp();
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');
  const [inStockOnly, setInStockOnly] = useState(false);

  const category = categories.find((c) => c.slug === params.slug);

  const categoryProducts = useMemo(() => {
    if (!category) return [];
    return products
      .filter((p) => p.isActive && p.categoryId === category.id)
      .filter((p) => (inStockOnly ? p.stock > 0 : true))
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        return Number(b.featured) - Number(a.featured);
      });
  }, [category, products, sortBy, inStockOnly]);

  const relatedCategories = categories.filter((c) => c.slug !== params.slug).slice(0, 4);

  if (!category) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center space-y-4">
        <h1 className="font-display text-3xl font-bold text-white">Category not found</h1>
        <Link
          href="/shop"
          className="inline-block rounded-full bg-[#d8b879] px-6 py-2.5 text-sm font-bold text-[#101c18]"
        >
          Browse All Products
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 space-y-12">
      <nav className="flex items-center gap-1.5 text-xs text-[#e9dfc9]/70">
        <Link href="/" className="hover:text-[#d8b879]">Home</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href="/shop" className="hover:text-[#d8b879]">Shop</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-semibold text-[#d8b879]">{category.name}</span>
      </nav>

      <div className="rounded-3xl border border-[#d8b879]/30 bg-gradient-to-r from-[#174638] to-[#101c18] p-8 sm:p-12 space-y-3 shadow-xl">
        <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#d8b879]">
          Artisan Dairy Collection
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">{category.name}</h1>
        <p className="max-w-2xl text-sm text-[#e9dfc9]/85">{category.description}</p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/category/${c.slug}`}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                c.slug === category.slug
                  ? 'bg-[#d8b879] text-[#101c18] font-bold'
                  : 'border border-white/15 bg-[#174638]/50 text-[#e9dfc9] hover:border-[#d8b879]'
              }`}
            >
              {c.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 text-xs font-medium text-[#e9dfc9] cursor-pointer">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
              className="accent-[#d8b879]"
            />
            In Stock Only
          </label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="rounded-full border border-white/15 bg-[#101c18] px-4 py-1.5 text-xs font-semibold text-[#e9dfc9] outline-none"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3 pt-2">
        {categoryProducts.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      <section className="grid gap-6 md:grid-cols-2 border-t border-white/10 pt-10">
        <div className="rounded-3xl border border-white/15 bg-[#174638]/45 p-6 space-y-2">
          <h2 className="font-display text-xl font-bold text-white">
            Why Choose Our {category.name}?
          </h2>
          <p className="text-sm text-[#e9dfc9]/80 leading-relaxed">
            Every batch in our {category.name} collection is crafted from single-origin pasture
            milk, lab-verified for zero antibiotics, and shipped in 4°C insulated cold-chain
            liners so it reaches your kitchen peak-fresh.
          </p>
        </div>
        <div className="rounded-3xl border border-white/15 bg-[#174638]/45 p-6 space-y-2">
          <h2 className="font-display text-xl font-bold text-white">Storage &amp; Delivery FAQ</h2>
          <p className="text-sm text-[#e9dfc9]/80 leading-relaxed">
            Refrigerate chilled dairy immediately at 2°C–4°C upon arrival. Dynamic shipping rates
            calculate automatically at checkout based on your postcode and package weight.
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-white">Explore Related Categories</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {relatedCategories.map((rc) => (
            <Link
              key={rc.id}
              href={`/category/${rc.slug}`}
              className="rounded-2xl border border-white/15 bg-[#174638]/40 p-5 hover:bg-[#174638] hover:border-[#d8b879] transition"
            >
              <p className="font-bold text-sm text-white">{rc.name}</p>
              <p className="text-xs text-[#e9dfc9]/75 mt-1 line-clamp-2">{rc.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
