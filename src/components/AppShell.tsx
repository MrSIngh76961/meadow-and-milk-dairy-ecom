'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Heart,
  LayoutDashboard,
  Leaf,
  MapPin,
  Menu,
  Search,
  ShoppingCart,
  Snowflake,
  Store,
  Truck,
  User,
  X,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { CartDrawer } from './CartDrawer';

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { cart, wishlist, setCartDrawerOpen, isAuthenticated } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [deliveryCity, setDeliveryCity] = useState('Chandigarh');
  const [footerEmail, setFooterEmail] = useState('');
  const [newsletterSaved, setNewsletterSaved] = useState(false);

  const isAdminRoute = pathname.startsWith('/admin');
  const isAccountRoute = pathname.startsWith('/account');

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchTerm.trim())}`);
      setSearchOpen(false);
      setMobileMenuOpen(false);
    }
  };

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!footerEmail.trim()) return;
    setNewsletterSaved(true);
    setFooterEmail('');
    setTimeout(() => setNewsletterSaved(false), 3500);
  };

  return (
    <div className="flex min-h-screen flex-col">
      {/* 1. Top Announcement Bar + Interface Switcher */}
      <div className="sticky top-0 z-40 border-b border-white/10 bg-[#0d1b14] text-[#dce7df]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-[11px]">
          <div className="hidden lg:flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <Truck className="h-3.5 w-3.5 text-[#e6c27a]" />
              Free Delivery on Orders Above ₹799
            </span>
            <span className="flex items-center gap-1.5">
              <Snowflake className="h-3.5 w-3.5 text-[#e6c27a]" />
              Cold-Chain Delivery for Freshness
            </span>
            <span className="flex items-center gap-1.5">
              <Leaf className="h-3.5 w-3.5 text-[#e6c27a]" />
              100% Natural &amp; Farm Fresh
            </span>
          </div>

          <div className="flex items-center gap-3 ml-auto">
            <label className="hidden sm:flex items-center gap-1 text-[#dce7df]">
              <MapPin className="h-3.5 w-3.5 text-[#e6c27a]" />
              <span>Deliver to:</span>
              <select
                value={deliveryCity}
                onChange={(e) => setDeliveryCity(e.target.value)}
                className="bg-transparent font-semibold text-white outline-none cursor-pointer"
              >
                <option value="Chandigarh" className="text-[#17211d]">Chandigarh</option>
                <option value="Pune" className="text-[#17211d]">Pune</option>
                <option value="Mumbai" className="text-[#17211d]">Mumbai</option>
                <option value="Delhi NCR" className="text-[#17211d]">Delhi NCR</option>
                <option value="Bengaluru" className="text-[#17211d]">Bengaluru</option>
              </select>
            </label>

            <div className="flex items-center gap-1 rounded-full bg-white/10 p-0.5">
              <Link
                href="/"
                className={`flex items-center gap-1 rounded-full px-2.5 py-0.5 font-medium transition ${
                  !isAdminRoute && !isAccountRoute
                    ? 'bg-[#e6c27a] text-[#11241b]'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                <Store className="h-3 w-3" />
                <span>Storefront</span>
              </Link>
              <Link
                href="/account"
                className={`flex items-center gap-1 rounded-full px-2.5 py-0.5 font-medium transition ${
                  isAccountRoute
                    ? 'bg-[#e6c27a] text-[#11241b]'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                <User className="h-3 w-3" />
                <span>Account</span>
              </Link>
              <Link
                href="/admin"
                className={`flex items-center gap-1 rounded-full px-2.5 py-0.5 font-medium transition ${
                  isAdminRoute
                    ? 'bg-[#e6c27a] text-[#11241b]'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                <LayoutDashboard className="h-3 w-3" />
                <span>Admin</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Storefront Navbar */}
      {!isAdminRoute && !isAccountRoute && (
        <header className="sticky top-[31px] z-30 border-b border-white/10 bg-[#11241b]/95 text-white backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e6c27a]/60 bg-[#1b3629] text-[#e6c27a] font-display font-bold text-lg">
                M
              </div>
              <div className="leading-tight">
                <span className="block font-display text-lg font-bold tracking-tight text-white">
                  Meadow &amp; Milk
                </span>
                <span className="block text-[9px] font-semibold uppercase tracking-[0.2em] text-[#e6c27a]">
                  Farm Fresh Dairy
                </span>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-6 text-[13px] font-medium text-[#e4ebe6]">
              <Link href="/" className="hover:text-[#e6c27a] transition">Home</Link>
              <div className="relative group py-2">
                <Link href="/shop" className="flex items-center gap-1 hover:text-[#e6c27a] transition">
                  <span>Shop</span>
                  <ChevronDown className="h-3.5 w-3.5 opacity-70 transition-transform group-hover:rotate-180" />
                </Link>
                <div className="pointer-events-none invisible opacity-0 group-hover:pointer-events-auto group-hover:visible group-hover:opacity-100 absolute left-0 top-full w-56 rounded-2xl border border-white/10 bg-[#102d24] p-2 shadow-2xl transition-all duration-200">
                  <Link href="/shop" className="block rounded-xl px-3.5 py-2 text-xs text-white hover:bg-[#174638] hover:text-[#e6c27a]">
                    All Dairy Products
                  </Link>
                  <Link href="/best-sellers" className="block rounded-xl px-3.5 py-2 text-xs text-white hover:bg-[#174638] hover:text-[#e6c27a]">
                    Farmstead Best Sellers
                  </Link>
                  <Link href="/new-arrivals" className="block rounded-xl px-3.5 py-2 text-xs text-white hover:bg-[#174638] hover:text-[#e6c27a]">
                    New Harvest Arrivals
                  </Link>
                  <div className="my-1 border-t border-white/10" />
                  <Link href="/category/milk" className="block rounded-xl px-3.5 py-1.5 text-[11px] text-[#e9dfc9]/80 hover:bg-[#174638] hover:text-[#e6c27a]">
                    Milk &amp; Cream
                  </Link>
                  <Link href="/category/cheese" className="block rounded-xl px-3.5 py-1.5 text-[11px] text-[#e9dfc9]/80 hover:bg-[#174638] hover:text-[#e6c27a]">
                    Artisan Cheese
                  </Link>
                  <Link href="/category/butter" className="block rounded-xl px-3.5 py-1.5 text-[11px] text-[#e9dfc9]/80 hover:bg-[#174638] hover:text-[#e6c27a]">
                    Cultured Butter
                  </Link>
                  <Link href="/category/yogurt" className="block rounded-xl px-3.5 py-1.5 text-[11px] text-[#e9dfc9]/80 hover:bg-[#174638] hover:text-[#e6c27a]">
                    Yogurt &amp; Kefir
                  </Link>
                  <Link href="/category/ghee" className="block rounded-xl px-3.5 py-1.5 text-[11px] text-[#e9dfc9]/80 hover:bg-[#174638] hover:text-[#e6c27a]">
                    Bilona A2 Ghee
                  </Link>
                </div>
              </div>
              <Link href="/offers" className="flex items-center gap-1.5 hover:text-[#e6c27a] transition">
                <span>Offers</span>
                <span className="rounded-full bg-[#e6c27a] px-1.5 py-0.2 text-[10px] font-bold text-[#11241b]">
                  24
                </span>
              </Link>
              <Link href="/track-order" className="hover:text-[#e6c27a] transition">Track Order</Link>
              <Link href="/about" className="hover:text-[#e6c27a] transition">Our Story</Link>
              <Link href="/blog" className="hover:text-[#e6c27a] transition">Recipes</Link>
              <Link href="/contact" className="hover:text-[#e6c27a] transition">Contact</Link>
            </nav>

            <div className="flex items-center gap-3">
              {searchOpen ? (
                <form
                  onSubmit={handleSearch}
                  className="hidden sm:flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1"
                >
                  <input
                    autoFocus
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search dairy..."
                    className="w-36 bg-transparent text-xs text-white outline-none placeholder:text-white/50"
                  />
                  <button
                    type="button"
                    onClick={() => setSearchOpen(false)}
                    className="text-white/60 hover:text-white"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </form>
              ) : (
                <button
                  onClick={() => setSearchOpen(true)}
                  className="rounded-full p-2 text-white/85 hover:bg-white/10 hover:text-[#e6c27a] transition"
                  aria-label="Search"
                >
                  <Search className="h-4 w-4" />
                </button>
              )}

              <Link
                href={isAuthenticated ? '/account' : '/login'}
                className="rounded-full p-2 text-white/85 hover:bg-white/10 hover:text-[#e6c27a] transition"
                aria-label="Account"
              >
                <User className="h-4 w-4" />
              </Link>

              <Link
                href="/wishlist"
                className="relative rounded-full p-2 text-white/85 hover:bg-white/10 hover:text-[#e6c27a] transition"
                aria-label="Wishlist"
              >
                <Heart className="h-4 w-4" />
                {wishlist.length > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#e6c27a] text-[10px] font-bold text-[#11241b]">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              <button
                onClick={() => setCartDrawerOpen(true)}
                className="relative rounded-full p-2 text-white/85 hover:bg-white/10 hover:text-[#e6c27a] transition"
                aria-label="Cart"
              >
                <ShoppingCart className="h-4 w-4" />
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#e6c27a] px-1 text-[10px] font-bold text-[#11241b]">
                  {cartCount}
                </span>
              </button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden rounded-full p-2 text-white/85 hover:bg-white/10"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="border-t border-white/10 bg-[#0d1b14] px-4 py-4 lg:hidden space-y-3">
              <form
                onSubmit={handleSearch}
                className="flex items-center rounded-full border border-white/15 bg-white/10 px-3.5 py-2"
              >
                <Search className="h-4 w-4 text-white/60 mr-2" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search dairy products..."
                  className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/50"
                />
              </form>
              <div className="grid grid-cols-2 gap-2 text-sm font-medium text-white/90">
                <Link href="/shop" onClick={() => setMobileMenuOpen(false)} className="rounded-lg p-2 hover:bg-white/10">Shop All</Link>
                <Link href="/category/milk" onClick={() => setMobileMenuOpen(false)} className="rounded-lg p-2 hover:bg-white/10">Categories</Link>
                <Link href="/offers" onClick={() => setMobileMenuOpen(false)} className="rounded-lg p-2 hover:bg-white/10">Offers</Link>
                <Link href="/best-sellers" onClick={() => setMobileMenuOpen(false)} className="rounded-lg p-2 hover:bg-white/10">Best Sellers</Link>
                <Link href="/blog" onClick={() => setMobileMenuOpen(false)} className="rounded-lg p-2 hover:bg-white/10">Recipes</Link>
                <Link href="/track-order" onClick={() => setMobileMenuOpen(false)} className="rounded-lg p-2 hover:bg-white/10">Track Order</Link>
                <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="rounded-lg p-2 hover:bg-white/10">Our Story</Link>
                <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="rounded-lg p-2 hover:bg-white/10">Contact</Link>
              </div>
            </div>
          )}
        </header>
      )}

      <main className="flex-1">{children}</main>

      {/* Footer matching reference */}
      {!isAdminRoute && !isAccountRoute && (
        <footer className="border-t border-white/10 bg-[#0b1610] text-neutral-300">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-5">
            <div className="space-y-4">
              <div className="flex items-center gap-2.5 text-white">
                <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#e6c27a]/60 bg-[#1b3629] text-[#e6c27a] font-display font-bold">
                  M
                </div>
                <div>
                  <span className="block font-display text-base font-bold">Meadow &amp; Milk</span>
                  <span className="block text-[9px] uppercase tracking-widest text-[#e6c27a]">
                    Farm Fresh Dairy
                  </span>
                </div>
              </div>
              <p className="text-xs leading-relaxed text-neutral-400">
                Farm fresh, natural and high-quality dairy products, delivered with care from our
                pastures to your home.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white">Shop</h3>
              <ul className="mt-3 space-y-2 text-xs text-neutral-400">
                <li><Link href="/shop" className="hover:text-[#e6c27a]">All Products</Link></li>
                <li><Link href="/category/milk" className="hover:text-[#e6c27a]">Milk &amp; Cream</Link></li>
                <li><Link href="/category/cheese" className="hover:text-[#e6c27a]">Cheese</Link></li>
                <li><Link href="/category/butter" className="hover:text-[#e6c27a]">Butter</Link></li>
                <li><Link href="/category/yogurt" className="hover:text-[#e6c27a]">Yogurt &amp; Kefir</Link></li>
                <li><Link href="/category/ghee" className="hover:text-[#e6c27a]">Ghee</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white">Company</h3>
              <ul className="mt-3 space-y-2 text-xs text-neutral-400">
                <li><Link href="/about" className="hover:text-[#e6c27a]">Our Story</Link></li>
                <li><Link href="/about" className="hover:text-[#e6c27a]">Our Farm</Link></li>
                <li><Link href="/shipping-policy" className="hover:text-[#e6c27a]">Quality &amp; Safety</Link></li>
                <li><Link href="/blog" className="hover:text-[#e6c27a]">Recipes &amp; Journal</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white">Customer Care</h3>
              <ul className="mt-3 space-y-2 text-xs text-neutral-400">
                <li><Link href="/track-order" className="hover:text-[#e6c27a]">Track Your Order</Link></li>
                <li><Link href="/returns-refunds" className="hover:text-[#e6c27a]">Returns &amp; Refunds</Link></li>
                <li><Link href="/shipping-policy" className="hover:text-[#e6c27a]">Shipping Policy</Link></li>
                <li><Link href="/faq" className="hover:text-[#e6c27a]">FAQ</Link></li>
                <li><Link href="/contact" className="hover:text-[#e6c27a]">Contact Us</Link></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-white">Stay Connected</h3>
              <form onSubmit={handleNewsletter} className="flex gap-1.5">
                <input
                  type="email"
                  required
                  value={footerEmail}
                  onChange={(e) => setFooterEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-xs text-white placeholder:text-neutral-400 outline-none focus:border-[#e6c27a]"
                />
                <button
                  type="submit"
                  className="rounded-lg bg-[#e6c27a] px-3 py-2 text-[#11241b] hover:bg-[#d9b266]"
                  aria-label="Subscribe"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
              {newsletterSaved && (
                <p className="flex items-center gap-1 text-[11px] text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Subscribed!
                </p>
              )}
              <div className="flex flex-wrap gap-1.5 pt-1 text-[10px] font-bold">
                <span className="rounded bg-white px-2 py-0.5 text-[#17211d]">VISA</span>
                <span className="rounded bg-white px-2 py-0.5 text-[#17211d]">Mastercard</span>
                <span className="rounded bg-white px-2 py-0.5 text-[#17211d]">UPI</span>
                <span className="rounded bg-white px-2 py-0.5 text-[#17211d]">Paytm</span>
                <span className="rounded bg-white px-2 py-0.5 text-[#17211d]">COD</span>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 py-4 px-4">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 text-[11px] text-neutral-500">
              <span>© 2026 Meadow &amp; Milk. All rights reserved.</span>
              <div className="flex gap-4">
                <Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
                <Link href="/terms" className="hover:text-white">Terms &amp; Conditions</Link>
                <Link href="/returns-refunds" className="hover:text-white">Refund Policy</Link>
              </div>
            </div>
          </div>
        </footer>
      )}

      <CartDrawer />
    </div>
  );
}
