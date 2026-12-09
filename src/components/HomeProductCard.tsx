'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Heart, ShoppingCart, Snowflake, Star } from 'lucide-react';
import { Product } from '@/types';
import { useApp } from '@/context/AppContext';
import { formatCurrency } from '@/lib/shipping';

export function HomeProductCard({ product }: { product: Product }) {
  const { wishlist, addToCart, toggleWishlist } = useApp();
  const isWishlisted = wishlist.includes(product.id);
  const isOutOfStock = product.stock <= 0;

  const discountPct =
    product.compareAtPrice && product.compareAtPrice > product.price
      ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
      : 0;

  const imgSrc = product.imageUrl || '/images/dairy-milk.jpg';

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#d8b879]/30 bg-[#f7f2e7] text-[#101c18] shadow-xl transition-colors duration-300 hover:bg-[#174638] hover:border-[#d8b879] hover:text-white"
    >
      <div>
        <div className="relative aspect-[4/3] overflow-hidden bg-[#102d24]">
          <Link href={`/product/${product.slug}`} className="block h-full w-full">
            <img
              src={imgSrc}
              alt={product.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </Link>

          <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
            {product.badge && (
              <span className="rounded-full bg-[#101c18]/85 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#d8b879] backdrop-blur-xs">
                {product.badge}
              </span>
            )}
            {discountPct > 0 && (
              <span className="rounded-full bg-[#b77b43] px-2.5 py-1 text-[10px] font-bold text-white">
                -{discountPct}%
              </span>
            )}
          </div>

          <button
            onClick={() => toggleWishlist(product.id)}
            aria-label={`Save ${product.name} to wishlist`}
            className={`absolute right-3 top-3 rounded-full p-2 backdrop-blur-xs transition ${
              isWishlisted
                ? 'bg-rose-600 text-white'
                : 'bg-[#101c18]/65 text-white hover:bg-rose-600'
            }`}
          >
            <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>

          {product.coldChainRequired && (
            <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-[#102d24]/85 px-2.5 py-0.5 text-[10px] font-medium text-[#e9dfc9] backdrop-blur-xs">
              <Snowflake className="h-3 w-3 text-[#d8b879]" />
              4°C Chilled
            </span>
          )}
        </div>

        <div className="p-5 space-y-2">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-semibold uppercase tracking-wider text-[#174638] group-hover:text-[#d8b879] transition-colors">
              {product.categoryName}
            </span>
            <span className="flex items-center gap-1 font-bold text-[#b77b43] group-hover:text-[#d8b879] transition-colors">
              <Star className="h-3.5 w-3.5 fill-[#d8b879] text-[#d8b879]" />
              {product.rating}
              <span className="text-neutral-500 group-hover:text-[#e9dfc9]/75 font-normal">
                ({product.reviewCount})
              </span>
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

      <div className="flex items-center justify-between gap-3 border-t border-[#e9dfc9] group-hover:border-white/15 px-5 py-4 transition-colors">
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
            {product.unit}
          </p>
        </div>

        <button
          disabled={isOutOfStock}
          onClick={() => addToCart(product.id, 1)}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#102d24] px-4 py-2.5 text-xs font-bold text-[#e9dfc9] group-hover:bg-[#d8b879] group-hover:text-[#101c18] disabled:bg-neutral-300 transition-colors shadow-sm"
        >
          <ShoppingCart className="h-3.5 w-3.5 text-[#d8b879] group-hover:text-[#101c18] transition-colors" />
          <span>{isOutOfStock ? 'Sold Out' : 'Add to Cart'}</span>
        </button>
      </div>
    </motion.article>
  );
}
