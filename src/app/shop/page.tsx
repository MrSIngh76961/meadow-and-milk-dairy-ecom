'use client';

import React, { Suspense, useMemo, useState, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ChevronRight, Filter, Search, SlidersHorizontal, X } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { ProductCard } from '@/components/ProductCard';

function ShopContent() {
  const searchParams = useSearchParams();
  const { products, categories } = useApp();

  const initialCat = searchParams.get('category') || 'all';
  const initialQ = searchParams.get('q') || '';

  const [selectedCategory, setSelectedCategory] = useState(initialCat);
  const [searchQuery, setSearchQuery] = useState(initialQ);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [coldChainOnly, setColdChainOnly] = useState(false);
  const [maxPrice, setMaxPrice] = useState(1200);

  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || 'all');
    setSearchQuery(searchParams.get('q') || '');
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => p.isActive)
      .filter((p) => {
        if (selectedCategory !== 'all') {
          const catObj = categories.find((c) => c.slug === selectedCategory);
          if (catObj && p.categoryId !== catObj.id) return false;
        }
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          if (
            !p.name.toLowerCase().includes(q) &&
            !p.shortDescription.toLowerCase().includes(q) &&
            !p.categoryName.toLowerCase().includes(q)
          ) {
            return false;
          }
        }
        if (inStockOnly && p.stock <= 0) return false;
        if (coldChainOnly && !p.coldChainRequired) return false;
        if (p.price > maxPrice) return false;
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        return Number(b.featured) - Number(a.featured);
      });
  }, [
    products,
    categories,
    selectedCategory,
    searchQuery,
    inStockOnly,
    coldChainOnly,
    maxPrice,
    sortBy,
  ]);

  const resetFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setSortBy('featured');
    setInStockOnly(false);
    setColdChainOnly(false);
    setMaxPrice(1200);
  };

  return (
    <div className="min-h-screen bg-[#102d24] text-white">
      <div className="mx-auto max-w-7xl px-4 py-10 space-y-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-[#e9dfc9]/70">
          <Link href="/" className="hover:text-[#d8b879]">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-semibold text-[#d8b879]">Shop All Dairy</span>
        </nav>

        {/* Header & Search/Sort */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-white/10 pb-6">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#d8b879]">
              Meadow &amp; Milk Catalog
            </span>
            <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-white">
              Shop All Dairy Products
            </h1>
            <p className="mt-1 text-sm text-[#e9dfc9]/75">
              Showing {filteredProducts.length} farm-fresh products
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-full border border-white/15 bg-[#101c18]/70 px-4 py-2 focus-within:border-[#d8b879]">
              <Search className="h-4 w-4 text-[#d8b879] mr-2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by keyword..."
                className="w-44 bg-transparent text-sm text-white outline-none placeholder:text-white/45"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="text-white/50 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="rounded-full border border-white/15 bg-[#101c18] px-4 py-2 text-sm font-medium text-[#e9dfc9] outline-none focus:border-[#d8b879]"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-4 items-start">
          {/* Sticky Sidebar Filters */}
          <aside className="lg:sticky lg:top-28 lg:self-start space-y-6 rounded-3xl border border-white/15 bg-[#174638]/55 p-6 backdrop-blur-md shadow-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-bold text-white">
                <SlidersHorizontal className="h-4 w-4 text-[#d8b879]" />
                <span>Filters</span>
              </div>
              <button
                onClick={resetFilters}
                className="text-xs font-semibold text-[#d8b879] hover:underline"
              >
                Reset
              </button>
            </div>

            <div className="space-y-2">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#d8b879]">
                Categories
              </h3>
              <div className="space-y-1">
                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`w-full rounded-xl px-3.5 py-2 text-left text-sm font-medium transition ${
                    selectedCategory === 'all'
                      ? 'bg-[#d8b879] text-[#101c18] font-bold'
                      : 'text-[#e9dfc9] hover:bg-white/10'
                  }`}
                >
                  All Dairy Products
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.slug)}
                    className={`w-full rounded-xl px-3.5 py-2 text-left text-sm font-medium transition ${
                      selectedCategory === cat.slug
                        ? 'bg-[#d8b879] text-[#101c18] font-bold'
                        : 'text-[#e9dfc9] hover:bg-white/10'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 border-t border-white/10 pt-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold uppercase tracking-wider text-[#d8b879]">
                  Max Price
                </span>
                <span className="font-bold text-white">₹{maxPrice}</span>
              </div>
              <input
                type="range"
                min={100}
                max={1200}
                step={50}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#d8b879]"
              />
            </div>

            <div className="space-y-2.5 border-t border-white/10 pt-4 text-sm text-[#e9dfc9]">
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                  className="h-4 w-4 accent-[#d8b879]"
                />
                <span>In Stock Only</span>
              </label>
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={coldChainOnly}
                  onChange={(e) => setColdChainOnly(e.target.checked)}
                  className="h-4 w-4 accent-[#d8b879]"
                />
                <span>4°C Cold-Chain Chilled</span>
              </label>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-3">
            {filteredProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/20 bg-[#174638]/30 p-14 text-center">
                <Filter className="h-10 w-10 text-[#d8b879]/60 mb-3" />
                <p className="text-base font-bold text-white">
                  No matching dairy products found
                </p>
                <p className="text-sm text-[#e9dfc9]/75 mt-1">
                  Try clearing your filters or searching for another item.
                </p>
                <button
                  onClick={resetFilters}
                  className="mt-4 rounded-full bg-[#d8b879] px-6 py-2 text-sm font-bold text-[#101c18]"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid gap-7 sm:grid-cols-2 xl:grid-cols-3 pt-2">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#102d24] px-4 py-16 text-center text-sm text-[#e9dfc9]">
          Loading farmstead catalog...
        </div>
      }
    >
      <ShopContent />
    </Suspense>
  );
}
