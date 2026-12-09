'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  BarChart3,
  Boxes,
  CreditCard,
  Image as ImageIcon,
  LayoutDashboard,
  Menu,
  Package,
  Percent,
  RotateCcw,
  ShoppingCart,
  Sparkles,
  Store,
  Tag,
  Truck,
  Users,
  X,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';

const ADMIN_LINKS = [
  { href: '/admin', label: 'Overview', icon: LayoutDashboard },
  { href: '/admin/products', label: 'Products & Categories', icon: Package },
  { href: '/admin/inventory', label: 'Inventory & Stock', icon: Boxes },
  { href: '/admin/orders', label: 'Orders', icon: ShoppingCart },
  { href: '/admin/customers', label: 'Customers', icon: Users },
  { href: '/admin/shipping', label: 'Shipping Config', icon: Truck },
  { href: '/admin/payments', label: 'Payments & Refunds', icon: CreditCard },
  { href: '/admin/coupons', label: 'Coupons & Discounts', icon: Tag },
  { href: '/admin/taxes', label: 'Tax Configuration', icon: Percent },
  { href: '/admin/cms', label: 'CMS & Banners', icon: ImageIcon },
  { href: '/admin/reports', label: 'Reports & Analytics', icon: BarChart3 },
];

export function AdminShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { resetDemoData } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navContent = (
    <div className="flex h-full flex-col justify-between p-4 text-[#e9dfc9]">
      <div className="space-y-6">
        <div className="flex items-center justify-between px-2 pt-1">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#d8b879]/50 bg-[#174638] text-[#d8b879] font-display font-bold shadow-[0_0_18px_rgba(216,184,121,0.28)]">
              M
            </div>
            <div>
              <span className="block font-display text-base font-bold text-white">
                Meadow &amp; Milk
              </span>
              <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-[#d8b879]">
                <Sparkles className="h-2.5 w-2.5" /> Admin Console
              </span>
            </div>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1 text-[#e9dfc9]/70 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="space-y-1">
          {ADMIN_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`group flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-all duration-200 ${
                  active
                    ? 'bg-gradient-to-r from-[#d8b879] to-[#b77b43] text-[#101c18] font-bold shadow-[0_0_20px_rgba(216,184,121,0.3)]'
                    : 'text-[#e9dfc9]/80 hover:bg-[#174638]/80 hover:text-white hover:translate-x-1'
                }`}
              >
                <item.icon
                  className={`h-4 w-4 shrink-0 transition-transform group-hover:scale-110 ${
                    active ? 'text-[#101c18]' : 'text-[#d8b879]'
                  }`}
                />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="space-y-2 border-t border-white/10 pt-4">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-[#d8b879] hover:bg-[#174638] transition"
        >
          <Store className="h-4 w-4" /> View Live Storefront
        </Link>
        <button
          onClick={resetDemoData}
          className="flex w-full items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold text-[#e9dfc9]/60 hover:bg-white/10 hover:text-white transition"
        >
          <RotateCcw className="h-4 w-4" /> Reset Demo Data
        </button>
      </div>
    </div>
  );

  return (
    <div className="relative flex min-h-screen bg-[#0c1a13] text-[#17211d]">
      {/* Subtle Ambient Glows */}
      <div className="pointer-events-none fixed -top-32 right-0 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />
      <div className="pointer-events-none fixed bottom-0 left-64 h-80 w-80 rounded-full bg-[#d8b879]/10 blur-3xl" />

      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-white/10 bg-[#101c18]/95 backdrop-blur-md lg:sticky lg:top-[31px] lg:h-[calc(100vh-31px)] lg:overflow-y-auto z-20">
        {navContent}
      </aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 w-64 bg-[#101c18] h-full shadow-2xl border-r border-white/10">
            {navContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="relative flex-1 min-w-0 flex flex-col">
        <header className="border-b border-white/10 bg-[#102d24]/80 backdrop-blur-md px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden rounded-lg border border-white/15 bg-[#174638] p-2 text-[#d8b879]"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="font-display text-xl sm:text-2xl font-bold text-white">
                {title}
              </h1>
              {subtitle && <p className="text-xs text-[#e9dfc9]/75">{subtitle}</p>}
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-2 rounded-full border border-[#d8b879]/35 bg-[#101c18]/70 px-3.5 py-1.5 text-[11px] font-semibold text-[#d8b879] shadow-[0_0_15px_rgba(216,184,121,0.18)]">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Live Cold-Chain Telemetry</span>
          </div>
        </header>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="p-4 sm:p-6 lg:p-8 space-y-6"
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
}
