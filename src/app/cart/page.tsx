'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { calculatePackageMetrics, formatCurrency } from '@/lib/shipping';
import { ProductIllustration } from '@/components/ProductIllustration';

export default function CartPage() {
  const { cart, products, updateCartQty, removeFromCart } = useApp();

  const cartItems = cart
    .map((ci) => {
      const product = products.find((p) => p.id === ci.productId);
      return product ? { product, quantity: ci.quantity } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const metrics = calculatePackageMetrics(cartItems);

  if (cartItems.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center space-y-4">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#d8b879]/40 bg-[#174638] text-[#d8b879]">
          <ShoppingBag className="h-8 w-8" />
        </div>
        <h1 className="font-display text-3xl font-bold text-white">Your basket is empty</h1>
        <p className="text-sm text-[#e9dfc9]/75">
          Add fresh A2 milk, artisan butter, or bilona ghee to begin.
        </p>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 rounded-full bg-[#d8b879] px-7 py-3 text-sm font-bold text-[#101c18]"
        >
          Explore Catalog <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="mb-8 border-b border-white/10 pb-5">
        <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#d8b879]">
          Chilled Cold-Chain Basket
        </span>
        <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-white">
          Shopping Basket
        </h1>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map(({ product, quantity }) => (
            <div
              key={product.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl border border-[#d8b879]/25 bg-[#f7f2e7] p-4 text-[#101c18] shadow-lg"
            >
              <div className="flex items-center gap-4">
                <ProductIllustration product={product} className="h-24 w-24 shrink-0" />
                <div>
                  <Link
                    href={`/product/${product.slug}`}
                    className="font-display text-lg font-bold text-[#101c18] hover:text-[#174638]"
                  >
                    {product.name}
                  </Link>
                  <p className="text-xs text-neutral-600">
                    {product.unit} • {product.weightKg}kg each
                  </p>
                  <p className="text-sm font-bold text-[#174638] mt-1">
                    {formatCurrency(product.price)}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-4">
                <div className="flex items-center rounded-full border border-[#102d24]/20 bg-white">
                  <button
                    onClick={() => updateCartQty(product.id, quantity - 1)}
                    className="p-2 text-[#102d24]"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="px-3 text-sm font-bold">{quantity}</span>
                  <button
                    onClick={() => updateCartQty(product.id, quantity + 1)}
                    className="p-2 text-[#102d24]"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <span className="w-20 text-right font-extrabold text-[#101c18]">
                  {formatCurrency(product.price * quantity)}
                </span>

                <button
                  onClick={() => removeFromCart(product.id)}
                  className="text-neutral-500 hover:text-red-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-3xl border border-white/15 bg-[#174638]/65 p-6 space-y-4 h-fit backdrop-blur-md shadow-xl">
          <h2 className="font-display text-xl font-bold text-white">Package &amp; Order Summary</h2>
          <div className="space-y-2 text-sm border-b border-white/10 pb-4 text-[#e9dfc9]/85">
            <div className="flex justify-between">
              <span>Total Items</span>
              <span className="font-semibold text-white">{metrics.itemCount}</span>
            </div>
            <div className="flex justify-between">
              <span>Actual Weight</span>
              <span className="font-mono text-white">{metrics.actualWeightKg} kg</span>
            </div>
            <div className="flex justify-between">
              <span>Volumetric Weight</span>
              <span className="font-mono text-white">{metrics.volumetricWeightKg} kg</span>
            </div>
            <div className="flex justify-between">
              <span>Chargeable Weight</span>
              <span className="font-mono font-semibold text-[#d8b879]">
                {metrics.chargeableWeightKg} kg
              </span>
            </div>
          </div>

          <div className="flex justify-between text-lg font-extrabold text-white">
            <span>Subtotal</span>
            <span className="text-[#d8b879]">{formatCurrency(subtotal)}</span>
          </div>
          <p className="text-xs text-[#e9dfc9]/75">
            Dynamic shipping charges &amp; GST are calculated at checkout based on your delivery
            postcode and preferred courier.
          </p>

          <Link
            href="/checkout"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#d8b879] py-3 text-sm font-bold text-[#101c18] hover:bg-[#e9dfc9] transition"
          >
            <span>Proceed to Checkout</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
