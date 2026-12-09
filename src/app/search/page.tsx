'use client';

import React, { Suspense, useMemo, useState, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Search } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { ProductCard } from '@/components/ProductCard';

function SearchContent() {
  const searchParams = useSearchParams();
  const initialQ = searchParams.get('q') || '';
  const { products, categories } = useApp();

  const [query, setQuery] = useState(initialQ);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  useEffect(() => {
    setQuery(searchParams.get('q') || '');
  }, [searchParams]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products
      .filter((p) => p.isActive)
      .filter((p) =>
        !q
          ? true
          : p.name.toLowerCase().includes(q) ||
            p.categoryName.toLowerCase().includes(q) ||
            p.shortDescription.toLowerCase().includes(q)
      )
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        return Number(b.featured) - Number(a.featured);
      });
  }, [products, query, sortBy]);

  const recommended = products.filter((p) => p.featured).slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 space-y-8">
      <div className="rounded-3xl border border-white/15 bg-[#174638]/55 p-6 sm:p-8 space-y-4 shadow-xl">
        <h1 className="font-display text-3xl font-bold text-white">Search Dairy Catalog</h1>
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex flex-1 items-center rounded-full border border-white/15 bg-[#101c18]/80 px-4 py-2.5 focus-within:border-[#d8b879]">
            <Search className="h-4 w-4 text-[#d8b879] mr-2" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search A2 milk, cheddar, bilona ghee, yogurt..."
              className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/45"
            />
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="rounded-full border border-white/15 bg-[#101c18] px-4 py-2.5 text-sm font-medium text-[#e9dfc9] outline-none"
          >
            <option value="featured">Sort: Relevance</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-[#e9dfc9]/70">Suggested categories:</span>
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/category/${c.slug}`}
              className="rounded-full border border-[#d8b879]/35 bg-[#102d24] px-3 py-1 font-semibold text-[#d8b879] hover:bg-[#d8b879] hover:text-[#101c18] transition"
            >
              {c.name}
            </Link>
          ))}
        </div>
      </div>

      <p className="text-sm text-[#e9dfc9]/80">
        Found <strong className="text-white">{results.length}</strong> results{query ? ` for "${query}"` : ''}.
      </p>

      {results.length === 0 ? (
        <div className="space-y-8">
          <div className="rounded-3xl border border-dashed border-white/20 bg-[#174638]/30 p-12 text-center space-y-2">
            <p className="text-lg font-bold text-white">No matching dairy items found</p>
            <p className="text-sm text-[#e9dfc9]/75">
              Try searching for &ldquo;milk&rdquo;, &ldquo;ghee&rdquo;, &ldquo;cheese&rdquo;, or &ldquo;butter&rdquo;.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-white mb-6">Recommended Products</h2>
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3 pt-2">
              {recommended.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3 pt-2">
          {results.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-sm text-[#e9dfc9]">Searching...</div>}>
      <SearchContent />
    </Suspense>
  );
}
