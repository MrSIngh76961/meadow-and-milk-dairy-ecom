'use client';

import React from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, ShoppingBag, Trash2, Truck, X } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { calculatePackageMetrics, formatCurrency } from '@/lib/shipping';
import { ProductIllustration } from './ProductIllustration';

export function CartDrawer() {
  const {
    cart,
    products,
    isCartDrawerOpen,
    setCartDrawerOpen,
    updateCartQty,
    removeFromCart,
  } = useApp();

  const cartItems = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      return product ? { product, quantity: item.quantity } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const metrics = calculatePackageMetrics(cartItems);
  const freeShippingThreshold = 999;
  const remainingForFree = Math.max(0, freeShippingThreshold - subtotal);

  return (
    <AnimatePresence>
      {isCartDrawerOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartDrawerOpen(false)}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-[#faf8f3] shadow-2xl border-l border-[#e6e2d8]"
          >
            <div className="flex items-center justify-between border-b border-[#e6e2d8] bg-white px-6 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#1f4e3d]" />
                <h2 className="text-lg font-semibold text-[#17211d]">
                  Chilled Basket ({metrics.itemCount})
                </h2>
              </div>
              <button
                onClick={() => setCartDrawerOpen(false)}
                className="rounded-full p-1.5 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900"
                aria-label="Close cart"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {cartItems.length > 0 && (
              <div className="border-b border-[#e6e2d8] bg-[#ebf4ee] px-6 py-2.5 text-xs text-[#1f4e3d]">
                <div className="flex items-center gap-2 font-medium">
                  <Truck className="h-4 w-4 shrink-0" />
                  {remainingForFree > 0 ? (
                    <span>
                      Add <strong>{formatCurrency(remainingForFree)}</strong> more for free
                      local/regional cold-chain delivery!
                    </span>
                  ) : (
                    <span>Unlocked! Free local/regional cold-chain delivery applied.</span>
                  )}
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {cartItems.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#ebf4ee] text-[#1f4e3d]">
                    <ShoppingBag className="h-8 w-8" />
                  </div>
                  <p className="text-base font-semibold text-[#17211d]">
                    Your chilled basket is empty
                  </p>
                  <p className="mt-1 text-sm text-neutral-500 max-w-xs">
                    Explore single-origin A2 milk, bilona ghee, and artisan cheeses.
                  </p>
                  <Link
                    href="/shop"
                    onClick={() => setCartDrawerOpen(false)}
                    className="mt-5 rounded-full bg-[#1f4e3d] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#15372b]"
                  >
                    Browse Dairy Shop
                  </Link>
                </div>
              ) : (
                cartItems.map(({ product, quantity }) => (
                  <div
                    key={product.id}
                    className="flex gap-4 rounded-2xl border border-[#e6e2d8] bg-white p-3.5 shadow-xs"
                  >
                    <ProductIllustration
                      product={product}
                      className="h-20 w-20 shrink-0 rounded-xl"
                    />
                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <Link
                            href={`/products/${product.slug}`}
                            onClick={() => setCartDrawerOpen(false)}
                            className="text-sm font-semibold text-[#17211d] hover:text-[#1f4e3d] line-clamp-1"
                          >
                            {product.name}
                          </Link>
                          <p className="text-xs text-neutral-500">
                            {product.unit} • {product.weightKg}kg
                          </p>
                        </div>
                        <button
                          onClick={() => removeFromCart(product.id)}
                          className="text-neutral-400 hover:text-red-600"
                          aria-label="Remove item"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="mt-2 flex items-center justify-between">
                        <div className="flex items-center rounded-full border border-[#e6e2d8] bg-[#faf8f3]">
                          <button
                            onClick={() => updateCartQty(product.id, quantity - 1)}
                            className="p-1.5 text-neutral-600 hover:text-[#1f4e3d]"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="px-2.5 text-xs font-semibold">{quantity}</span>
                          <button
                            onClick={() => updateCartQty(product.id, quantity + 1)}
                            className="p-1.5 text-neutral-600 hover:text-[#1f4e3d]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <span className="text-sm font-bold text-[#17211d]">
                          {formatCurrency(product.price * quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="border-t border-[#e6e2d8] bg-white p-6 space-y-3">
                <div className="flex justify-between text-xs text-neutral-500">
                  <span>Package Weight (Actual / Volumetric)</span>
                  <span className="font-mono">
                    {metrics.actualWeightKg} kg / {metrics.volumetricWeightKg} kg
                  </span>
                </div>
                <div className="flex justify-between text-base font-bold text-[#17211d]">
                  <span>Subtotal</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <Link
                    href="/cart"
                    onClick={() => setCartDrawerOpen(false)}
                    className="flex items-center justify-center rounded-full border border-[#1f4e3d] py-2.5 text-sm font-semibold text-[#1f4e3d] hover:bg-[#ebf4ee]"
                  >
                    View Basket
                  </Link>
                  <Link
                    href="/checkout"
                    onClick={() => setCartDrawerOpen(false)}
                    className="flex items-center justify-center rounded-full bg-[#1f4e3d] py-2.5 text-sm font-semibold text-white hover:bg-[#15372b]"
                  >
                    Checkout
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
