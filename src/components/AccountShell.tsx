'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Bell,
  CreditCard,
  Heart,
  LayoutDashboard,
  Lock,
  LogOut,
  MapPin,
  Package,
  Store,
  User,
  Wallet,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';

const NAV_ITEMS = [
  { href: '/account', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/account/profile', label: 'My Profile', icon: User },
  { href: '/account/orders', label: 'My Orders', icon: Package },
  { href: '/account/addresses', label: 'My Addresses', icon: MapPin },
  { href: '/account/wishlist', label: 'Wishlist', icon: Heart },
  { href: '/account/payment-methods', label: 'Payment Methods', icon: Wallet },
  { href: '/account/payments', label: 'Payment History', icon: CreditCard },
  { href: '/account/notifications', label: 'Notifications', icon: Bell },
  { href: '/account/security', label: 'Change Password', icon: Lock },
];

export function AccountShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { customer, isAuthenticated, logoutCustomer } = useApp();

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#faf8f3] text-[#17211d]">
        <div className="mx-auto max-w-lg px-4 py-20 text-center space-y-4">
          <h1 className="text-2xl font-bold text-[#17211d]">Customer Panel</h1>
          <p className="text-sm text-neutral-500">
            Please sign in to access your orders, addresses, and payment history.
          </p>
          <div className="flex justify-center gap-3">
            <Link
              href="/login"
              className="rounded-full bg-[#1f4e3d] px-6 py-2.5 text-sm font-semibold text-white"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="rounded-full border border-[#e6e2d8] bg-white px-6 py-2.5 text-sm font-semibold text-[#17211d]"
            >
              Register
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf8f3] text-[#17211d]">
      <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="grid gap-8 lg:grid-cols-4">
        {/* Sidebar */}
        <aside className="rounded-3xl border border-[#e6e2d8] bg-white p-5 space-y-6 h-fit">
          <div className="flex items-center gap-3 border-b border-[#f3f0e8] pb-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1f4e3d] text-white font-bold">
              {customer.name
                .split(' ')
                .map((n) => n[0])
                .join('')
                .slice(0, 2)}
            </div>
            <div className="min-w-0">
              <p className="font-bold text-sm text-[#17211d] truncate">{customer.name}</p>
              <p className="text-xs text-neutral-500 truncate">{customer.email}</p>
            </div>
          </div>

          <nav className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                    active
                      ? 'bg-[#1f4e3d] text-white'
                      : 'text-neutral-700 hover:bg-[#faf8f3]'
                  }`}
                >
                  <item.icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="border-t border-[#f3f0e8] pt-4 space-y-1">
            <Link
              href="/shop"
              className="flex items-center gap-2.5 rounded-xl px-3.5 py-2 text-sm font-medium text-[#1f4e3d] hover:bg-[#ebf4ee]"
            >
              <Store className="h-4 w-4" /> Back to Storefront
            </Link>
            <button
              onClick={() => {
                logoutCustomer();
                router.push('/login');
              }}
              className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
            >
              <LogOut className="h-4 w-4" /> Sign Out
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#17211d]">{title}</h1>
            {subtitle && <p className="mt-1 text-sm text-neutral-500">{subtitle}</p>}
          </div>
          {children}
        </div>
      </div>
      </div>
    </div>
  );
}
