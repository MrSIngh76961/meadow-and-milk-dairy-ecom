'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  Heart,
  MapPin,
  Minus,
  Package,
  Plus,
  ShoppingBag,
  Snowflake,
  Star,
  ThermometerSnowflake,
  Truck,
  Zap,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { calculateShippingQuotes, formatCurrency } from '@/lib/shipping';
import { getProductDairyMeta } from '@/lib/dairyMeta';
import { ProductIllustration } from '@/components/ProductIllustration';
import { ProductCard } from '@/components/ProductCard';

export function ProductDetailView() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();
  const {
    products,
    reviews,
    shippingProviders,
    wishlist,
    addToCart,
    toggleWishlist,
    addReview,
    customer,
  } = useApp();

  const product = products.find((p) => p.slug === params.slug);
  const meta = product ? getProductDairyMeta(product) : null;

  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [postcode, setPostcode] = useState('411001');
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>([]);

  const [revTitle, setRevTitle] = useState('');
  const [revComment, setRevComment] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [revSubmitted, setRevSubmitted] = useState(false);

  useEffect(() => {
    if (!product) return;
    try {
      const key = 'meadow_milk_recent_viewed';
      const prev = JSON.parse(localStorage.getItem(key) || '[]') as string[];
      const next = [product.id, ...prev.filter((id) => id !== product.id)].slice(0, 4);
      localStorage.setItem(key, JSON.stringify(next));
      setRecentlyViewedIds(next.filter((id) => id !== product.id));
    } catch {
      // ignore
    }
  }, [product]);

  const activeVariant = meta?.variants[selectedVariantIdx] ?? {
    label: product?.unit || '',
    price: product?.price || 0,
    weightKg: product?.weightKg || 1,
  };

  const productReviews = useMemo(
    () => (product ? reviews.filter((r) => r.productId === product.id) : []),
    [reviews, product]
  );

  const shippingQuotes = useMemo(() => {
    if (!product) return [];
    const variantProduct = {
      ...product,
      price: activeVariant.price,
      weightKg: activeVariant.weightKg,
    };
    return calculateShippingQuotes({
      postcode,
      items: [{ product: variantProduct, quantity: qty }],
      subtotal: activeVariant.price * qty,
      providers: shippingProviders,
    });
  }, [product, activeVariant, postcode, qty, shippingProviders]);

  if (!product || !meta) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center space-y-4">
        <h1 className="font-display text-3xl font-bold text-white">Product not found</h1>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 rounded-full bg-[#d8b879] px-6 py-2.5 text-sm font-bold text-[#101c18]"
        >
          Back to Shop
        </Link>
      </div>
    );
  }

  const isWishlisted = wishlist.includes(product.id);
  const relatedProducts = products
    .filter((p) => p.id !== product.id && p.categoryId === product.categoryId)
    .slice(0, 3);
  const recentlyViewed = products.filter((p) => recentlyViewedIds.includes(p.id));

  const handleBuyNow = () => {
    addToCart(product.id, qty);
    router.push('/checkout');
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revTitle.trim() || !revComment.trim()) return;
    addReview({
      productId: product.id,
      customerName: customer.name,
      rating: revRating,
      title: revTitle.trim(),
      comment: revComment.trim(),
      verified: true,
    });
    setRevTitle('');
    setRevComment('');
    setRevRating(5);
    setRevSubmitted(true);
    setTimeout(() => setRevSubmitted(false), 3000);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 space-y-14">
      <nav className="flex items-center gap-1.5 text-xs text-[#e9dfc9]/70">
        <Link href="/" className="hover:text-[#d8b879]">Home</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href="/shop" className="hover:text-[#d8b879]">Shop</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-semibold text-[#d8b879]">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        {/* Gallery */}
        <div className="space-y-4">
          <div className="rounded-3xl border border-[#d8b879]/30 p-2 bg-[#174638]/40 shadow-2xl">
            <ProductIllustration product={product} className="h-96 sm:h-[440px] w-full rounded-2xl" />
          </div>
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-2xl border border-white/15 bg-[#174638]/55 p-3">
              <p className="text-[11px] text-[#e9dfc9]/70">Selected Weight</p>
              <p className="text-sm font-bold text-white">{activeVariant.weightKg} kg</p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-[#174638]/55 p-3">
              <p className="text-[11px] text-[#e9dfc9]/70">Storage Temp</p>
              <p className="text-sm font-bold text-[#d8b879]">
                {product.coldChainRequired ? '2°C – 4°C' : 'Ambient'}
              </p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-[#174638]/55 p-3">
              <p className="text-[11px] text-[#e9dfc9]/70">Shelf Life</p>
              <p className="text-sm font-bold text-white">{product.shelfLifeDays} Days</p>
            </div>
          </div>
        </div>

        {/* Details & Purchase */}
        <div className="space-y-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-[#d8b879]/40 bg-[#174638] px-3 py-1 text-xs font-semibold text-[#d8b879]">
                {meta.brand} • {product.categoryName}
              </span>
              {product.coldChainRequired && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#101c18] px-3 py-1 text-xs font-semibold text-[#e9dfc9]">
                  <Snowflake className="h-3.5 w-3.5 text-[#d8b879]" /> 4°C Cold-Chain
                </span>
              )}
              <span className="flex items-center gap-1 text-xs font-semibold text-[#d8b879]">
                <Star className="h-4 w-4 fill-[#d8b879] text-[#d8b879]" />
                {product.rating} ({product.reviewCount} reviews)
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">{product.name}</h1>
            <p className="text-xs font-medium text-[#e9dfc9]/75">
              Origin: <span className="text-white">{product.originFarm}</span>
            </p>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-extrabold text-[#d8b879]">
              {formatCurrency(activeVariant.price)}
            </span>
            {product.compareAtPrice && selectedVariantIdx === 0 && (
              <span className="text-base text-white/45 line-through">
                {formatCurrency(product.compareAtPrice)}
              </span>
            )}
            <span className="text-sm text-[#e9dfc9]/80">/ {activeVariant.label}</span>
          </div>

          <p className="text-sm leading-relaxed text-[#e9dfc9]/90">{product.description}</p>

          {/* Variant Selector */}
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-[#d8b879]">
              Select Pack Size / Variant
            </p>
            <div className="flex flex-wrap gap-2">
              {meta.variants.map((v, idx) => (
                <button
                  key={v.label}
                  onClick={() => setSelectedVariantIdx(idx)}
                  className={`rounded-2xl border px-4 py-2 text-xs font-semibold transition ${
                    selectedVariantIdx === idx
                      ? 'border-[#d8b879] bg-[#d8b879] text-[#101c18] font-bold'
                      : 'border-white/15 bg-[#174638]/55 text-[#e9dfc9] hover:border-[#d8b879]/60'
                  }`}
                >
                  {v.label} — {formatCurrency(v.price)}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity + Add to Cart + Buy Now */}
          <div className="space-y-4 rounded-2xl border border-white/15 bg-[#174638]/60 p-5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#e9dfc9]/80">Availability</span>
              {product.stock > 0 ? (
                <span className="inline-flex items-center gap-1 font-semibold text-emerald-300">
                  <CheckCircle2 className="h-4 w-4" /> In Stock ({product.stock} units)
                </span>
              ) : (
                <span className="font-semibold text-red-400">Out of Stock</span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center rounded-full border border-white/20 bg-[#101c18] px-2 py-1 text-white">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="p-2 hover:text-[#d8b879]"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-8 text-center text-sm font-bold">{qty}</span>
                <button
                  onClick={() => setQty((q) => Math.min(product.stock || 1, q + 1))}
                  className="p-2 hover:text-[#d8b879]"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                disabled={product.stock <= 0}
                onClick={() => addToCart(product.id, qty)}
                className="flex-1 flex items-center justify-center gap-2 rounded-full bg-[#d8b879] px-5 py-3 text-sm font-bold text-[#101c18] hover:bg-[#e9dfc9] disabled:bg-neutral-500 transition"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Add to Cart</span>
              </button>

              <button
                disabled={product.stock <= 0}
                onClick={handleBuyNow}
                className="flex items-center justify-center gap-1.5 rounded-full bg-[#b77b43] px-5 py-3 text-sm font-bold text-white hover:bg-[#9c6634] disabled:bg-neutral-500 transition"
              >
                <Zap className="h-4 w-4" />
                <span>Buy Now</span>
              </button>

              <button
                onClick={() => toggleWishlist(product.id)}
                className={`rounded-full border p-3 transition ${
                  isWishlisted
                    ? 'border-rose-500 bg-rose-600 text-white'
                    : 'border-white/20 bg-[#101c18] text-white hover:text-rose-400'
                }`}
                aria-label="Toggle wishlist"
              >
                <Heart className={`h-5 w-5 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>

          {/* Delivery Availability Checker */}
          <div className="rounded-2xl border border-white/15 bg-[#174638]/55 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-bold text-white">
                <Truck className="h-4 w-4 text-[#d8b879]" />
                <span>Delivery Availability &amp; Shipping Checker</span>
              </div>
              <span className="text-[11px] text-[#d8b879]">Live Zone Engine</span>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex flex-1 items-center rounded-xl border border-white/15 bg-[#101c18] px-3 py-2">
                <MapPin className="h-4 w-4 text-[#d8b879] mr-2" />
                <input
                  type="text"
                  maxLength={6}
                  value={postcode}
                  onChange={(e) => setPostcode(e.target.value)}
                  placeholder="Enter 6-digit postcode"
                  className="w-full bg-transparent text-sm text-white outline-none font-mono"
                />
              </div>
              <div className="text-xs text-[#e9dfc9]/80 flex items-center gap-1">
                <Package className="h-3.5 w-3.5 text-[#d8b879]" />
                <span>{(activeVariant.weightKg * qty).toFixed(2)}kg</span>
              </div>
            </div>

            <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
              {shippingQuotes.map((q) => (
                <div
                  key={q.providerId}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-[#101c18]/70 px-3 py-2 text-xs"
                >
                  <div>
                    <p className="font-semibold text-white">{q.providerName}</p>
                    <p className="text-[11px] text-[#e9dfc9]/70">
                      {q.estimatedDays} • {q.zoneLabel}
                    </p>
                  </div>
                  <p className="font-bold text-[#d8b879]">
                    {q.freeShippingApplied ? 'FREE' : formatCurrency(q.totalCost)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Dairy CMS Specs */}
          <div className="rounded-2xl border border-white/15 bg-[#174638]/55 p-5 space-y-3 text-xs">
            <div className="flex items-start gap-2.5">
              <ThermometerSnowflake className="h-4 w-4 text-[#d8b879] shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-white">Storage &amp; Shelf Life</p>
                <p className="text-[#e9dfc9]/85">
                  {meta.storageTemp}. {meta.expiryNotes}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <AlertCircle className="h-4 w-4 text-[#d8b879] shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-white">Ingredients &amp; Allergens</p>
                <p className="text-[#e9dfc9]/85">
                  <strong>Ingredients:</strong> {meta.ingredients}
                </p>
                <p className="text-[#e9dfc9]/85 mt-0.5">
                  <strong>Allergens:</strong> {meta.allergens}
                </p>
              </div>
            </div>
          </div>

          {/* Nutrition Facts */}
          <div className="rounded-2xl border border-white/15 bg-[#174638]/55 p-5">
            <h3 className="font-display text-base font-bold text-white mb-3">
              Nutritional Information
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="rounded-xl bg-[#101c18]/75 p-3">
                <p className="text-[#e9dfc9]/70">Energy</p>
                <p className="font-bold text-white mt-0.5">{product.nutritionFacts.calories}</p>
              </div>
              <div className="rounded-xl bg-[#101c18]/75 p-3">
                <p className="text-[#e9dfc9]/70">Protein</p>
                <p className="font-bold text-white mt-0.5">{product.nutritionFacts.protein}</p>
              </div>
              <div className="rounded-xl bg-[#101c18]/75 p-3">
                <p className="text-[#e9dfc9]/70">Natural Fat</p>
                <p className="font-bold text-white mt-0.5">{product.nutritionFacts.fat}</p>
              </div>
              <div className="rounded-xl bg-[#101c18]/75 p-3">
                <p className="text-[#e9dfc9]/70">Calcium</p>
                <p className="font-bold text-white mt-0.5">{product.nutritionFacts.calcium}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <section className="border-t border-white/10 pt-12 grid gap-10 lg:grid-cols-3">
        <div className="rounded-3xl border border-white/15 bg-[#174638]/55 p-6 space-y-4 h-fit">
          <h2 className="font-display text-xl font-bold text-white">Write a Review</h2>
          <form onSubmit={handleReviewSubmit} className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-[#e9dfc9] mb-1">Rating</label>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button type="button" key={star} onClick={() => setRevRating(star)} className="p-1">
                    <Star
                      className={`h-5 w-5 ${
                        star <= revRating ? 'fill-[#d8b879] text-[#d8b879]' : 'text-white/25'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
            <input
              type="text"
              required
              value={revTitle}
              onChange={(e) => setRevTitle(e.target.value)}
              placeholder="Headline"
              className="w-full rounded-xl border border-white/15 bg-[#101c18] px-3 py-2 text-sm text-white outline-none focus:border-[#d8b879]"
            />
            <textarea
              rows={3}
              required
              value={revComment}
              onChange={(e) => setRevComment(e.target.value)}
              placeholder="Share freshness, packaging, and taste..."
              className="w-full rounded-xl border border-white/15 bg-[#101c18] px-3 py-2 text-sm text-white outline-none focus:border-[#d8b879]"
            />
            <button
              type="submit"
              className="w-full rounded-full bg-[#d8b879] py-2.5 text-sm font-bold text-[#101c18] hover:bg-[#e9dfc9]"
            >
              Submit Review
            </button>
            {revSubmitted && (
              <p className="text-xs font-semibold text-emerald-300">Review published!</p>
            )}
          </form>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <h2 className="font-display text-2xl font-bold text-white">
            Customer Reviews ({productReviews.length})
          </h2>
          {productReviews.length === 0 ? (
            <div className="rounded-2xl border border-white/15 bg-[#174638]/40 p-8 text-center text-sm text-[#e9dfc9]/75">
              No reviews yet for this product.
            </div>
          ) : (
            productReviews.map((rev) => (
              <div
                key={rev.id}
                className="rounded-2xl border border-white/15 bg-[#174638]/55 p-5 space-y-2 hover:bg-[#174638] transition"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-[#d8b879]">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-xs text-[#e9dfc9]/60">{rev.date}</span>
                </div>
                <h4 className="font-bold text-sm text-white">{rev.title}</h4>
                <p className="text-sm text-[#e9dfc9]/85">{rev.comment}</p>
                <p className="text-xs font-semibold text-[#d8b879]">
                  {rev.customerName} • Verified Purchase
                </p>
              </div>
            ))
          )}
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="border-t border-white/10 pt-12">
          <h2 className="font-display text-2xl font-bold text-white mb-6">
            Related {product.categoryName}
          </h2>
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3 pt-2">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {recentlyViewed.length > 0 && (
        <section className="border-t border-white/10 pt-12">
          <h2 className="font-display text-2xl font-bold text-white mb-6">Recently Viewed</h2>
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3 pt-2">
            {recentlyViewed.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
