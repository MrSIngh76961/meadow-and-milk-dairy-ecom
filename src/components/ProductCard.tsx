'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Eye, Heart, ShoppingCart, Snowflake, Star, X } from 'lucide-react';
import { Product } from '@/types';
import { useApp } from '@/context/AppContext';
import { formatCurrency } from '@/lib/shipping';
import { ProductIllustration } from './ProductIllustration';

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, wishlist } = useApp();
  const [quickViewOpen, setQuickViewOpen] = useState(false);

  const isWishlisted = wishlist.includes(product.id);
  const isOutOfStock = product.stock <= 0;
  const isLowStock = product.stock > 0 && product.stock <= product.lowStockThreshold;
  const discountPct =
    product.compareAtPrice && product.compareAtPrice > product.price
      ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
      : 0;

  return (
    <>
      <motion.div
        whileHover={{ y: -5 }}
        transition={{ duration: 0.22 }}
        className="group flex flex-col justify-between rounded-3xl border border-[#d8b879]/30 bg-[#f7f2e7] p-4 pt-5 shadow-xl transition-colors duration-300 text-[#101c18] hover:bg-[#174638] hover:border-[#d8b879] hover:text-white"
      >
        <div>
          {/* Image wrapper without overflow-hidden so badges & buttons sit half-in / half-out on the border */}
          <div className="relative">
            <Link href={`/product/${product.slug}`} className="block">
              <ProductIllustration product={product} className="h-48 w-full rounded-2xl" />
            </Link>

            {/* Top-left badge straddling top border */}
            <div className="absolute -top-3 left-3 z-10 flex flex-wrap gap-1.5">
              {product.badge && (
                <span className="rounded-full border border-[#d8b879]/50 bg-[#101c18] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#d8b879] shadow-md">
                  {product.badge}
                </span>
              )}
              {discountPct > 0 && (
                <span className="rounded-full bg-[#b77b43] px-2.5 py-1 text-[10px] font-bold text-white shadow-md">
                  -{discountPct}%
                </span>
              )}
            </div>

            {/* Top-right Wishlist + Quick View straddling top-right border */}
            <div className="absolute -top-3 right-3 z-10 flex items-center gap-1.5">
              <button
                onClick={() => setQuickViewOpen(true)}
                aria-label="Quick view"
                className="rounded-full border border-[#d8b879]/40 bg-[#f7f2e7] p-2 text-[#102d24] shadow-md hover:bg-[#102d24] hover:text-[#d8b879] transition"
              >
                <Eye className="h-3.5 w-3.5" />
              </button>
              <button
                onClick={() => toggleWishlist(product.id)}
                aria-label="Toggle wishlist"
                className={`rounded-full border p-2 shadow-md transition ${
                  isWishlisted
                    ? 'border-rose-500 bg-rose-600 text-white'
                    : 'border-[#d8b879]/40 bg-[#f7f2e7] text-[#102d24] hover:bg-rose-600 hover:text-white hover:border-rose-500'
                }`}
              >
                <Heart className={`h-3.5 w-3.5 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* Bottom-left 4°C Chilled pill straddling bottom border */}
            {product.coldChainRequired && (
              <span
                title="4°C Cold-Chain Required"
                className="absolute -bottom-3 left-3 z-10 flex items-center gap-1 rounded-full border border-[#d8b879]/40 bg-[#102d24] px-3 py-1 text-[10px] font-semibold text-[#e9dfc9] shadow-md"
              >
                <Snowflake className="h-3 w-3 text-[#d8b879]" />
                4°C Chilled
              </span>
            )}
          </div>

          <div className="mt-5 space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold uppercase tracking-wider text-[#174638] group-hover:text-[#d8b879] transition-colors">
                {product.categoryName}
              </span>
              <span className="flex items-center gap-1 font-bold text-[#b77b43] group-hover:text-[#d8b879] transition-colors">
                <Star className="h-3.5 w-3.5 fill-[#d8b879] text-[#d8b879]" />
                {product.rating} ({product.reviewCount})
              </span>
            </div>

            <Link
              href={`/product/${product.slug}`}
              className="block font-display text-lg font-bold text-[#101c18] group-hover:text-white transition-colors line-clamp-1"
            >
              {product.name}
            </Link>

            <p className="text-xs text-neutral-600 group-hover:text-[#e9dfc9]/85 transition-colors line-clamp-2 leading-relaxed">
              {product.shortDescription}
            </p>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-[#e9dfc9] group-hover:border-white/15 flex items-center justify-between gap-2 transition-colors">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-extrabold text-[#101c18] group-hover:text-white transition-colors">
                {formatCurrency(product.price)}
              </span>
              {product.compareAtPrice && (
                <span className="text-xs text-neutral-400 group-hover:text-white/50 line-through transition-colors">
                  {formatCurrency(product.compareAtPrice)}
                </span>
              )}
            </div>
            <p className="text-[11px] text-neutral-500 group-hover:text-[#e9dfc9]/75 transition-colors">
              {product.unit} •{' '}
              {isOutOfStock ? (
                <span className="text-red-600 group-hover:text-red-300 font-semibold">Out of Stock</span>
              ) : isLowStock ? (
                <span className="text-[#b77b43] group-hover:text-[#d8b879] font-semibold">Only {product.stock} left</span>
              ) : (
                <span className="text-[#174638] group-hover:text-emerald-300 font-semibold">In Stock</span>
              )}
            </p>
          </div>

          <button
            disabled={isOutOfStock}
            onClick={() => addToCart(product.id, 1)}
            className="flex items-center gap-1.5 rounded-full bg-[#102d24] px-4 py-2.5 text-xs font-bold text-[#e9dfc9] group-hover:bg-[#d8b879] group-hover:text-[#101c18] disabled:bg-neutral-300 disabled:cursor-not-allowed transition-colors shadow-sm"
          >
            <ShoppingCart className="h-3.5 w-3.5 text-[#d8b879] group-hover:text-[#101c18] transition-colors" />
            <span>Add</span>
          </button>
        </div>
      </motion.div>

      {/* Quick View Modal */}
      {quickViewOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          onClick={() => setQuickViewOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl rounded-3xl border border-[#d8b879]/30 bg-[#f7f2e7] p-6 shadow-2xl grid gap-6 sm:grid-cols-2 text-[#101c18]"
          >
            <button
              onClick={() => setQuickViewOpen(false)}
              className="absolute right-4 top-4 rounded-full p-1.5 text-neutral-500 hover:bg-[#e9dfc9]"
            >
              <X className="h-4 w-4" />
            </button>
            <ProductIllustration product={product} className="h-56 w-full" />
            <div className="flex flex-col justify-between space-y-3">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#174638]">
                  {product.categoryName}
                </span>
                <h3 className="mt-1 font-display text-xl font-bold text-[#101c18]">
                  {product.name}
                </h3>
                <p className="text-xs text-neutral-600 mt-1">{product.shortDescription}</p>
                <p className="mt-3 text-xl font-extrabold text-[#101c18]">
                  {formatCurrency(product.price)}{' '}
                  <span className="text-xs font-normal text-neutral-500">/ {product.unit}</span>
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <button
                  disabled={isOutOfStock}
                  onClick={() => {
                    addToCart(product.id, 1);
                    setQuickViewOpen(false);
                  }}
                  className="w-full rounded-full bg-[#102d24] py-2.5 text-xs font-bold text-[#e9dfc9] hover:bg-[#174638]"
                >
                  Add to Basket
                </button>
                <Link
                  href={`/product/${product.slug}`}
                  onClick={() => setQuickViewOpen(false)}
                  className="w-full rounded-full border border-[#102d24]/25 py-2.5 text-center text-xs font-semibold text-[#102d24] hover:bg-[#e9dfc9]"
                >
                  View Full Details
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
