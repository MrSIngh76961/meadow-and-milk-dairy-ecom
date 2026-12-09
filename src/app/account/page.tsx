'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, CreditCard, Heart, MapPin, Package } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { formatCurrency } from '@/lib/shipping';
import { AccountShell } from '@/components/AccountShell';

export default function AccountProfilePage() {
  const { customer, orders, wishlist, updateCustomerProfile } = useApp();
  const [name, setName] = useState(customer.name);
  const [email, setEmail] = useState(customer.email);
  const [phone, setPhone] = useState(customer.phone);
  const [saved, setSaved] = useState(false);

  const myOrders = orders.filter((o) => o.customerId === customer.id);
  const totalSpent = myOrders
    .filter((o) => o.status !== 'cancelled')
    .reduce((sum, o) => sum + o.total, 0);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateCustomerProfile({ name, email, phone });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <AccountShell
      title={`Welcome, ${customer.name.split(' ')[0]}`}
      subtitle="Manage your profile, cold-chain addresses, and dairy orders."
    >
      <div className="grid gap-4 sm:grid-cols-4">
        <Link
          href="/account/orders"
          className="rounded-2xl border border-[#e6e2d8] bg-white p-4 hover:border-[#1f4e3d]"
        >
          <Package className="h-5 w-5 text-[#1f4e3d]" />
          <p className="mt-2 text-2xl font-bold text-[#17211d]">{myOrders.length}</p>
          <p className="text-xs text-neutral-500">Total Orders</p>
        </Link>
        <Link
          href="/account/payments"
          className="rounded-2xl border border-[#e6e2d8] bg-white p-4 hover:border-[#1f4e3d]"
        >
          <CreditCard className="h-5 w-5 text-[#1f4e3d]" />
          <p className="mt-2 text-2xl font-bold text-[#17211d]">
            {formatCurrency(totalSpent)}
          </p>
          <p className="text-xs text-neutral-500">Total Spent</p>
        </Link>
        <Link
          href="/account/addresses"
          className="rounded-2xl border border-[#e6e2d8] bg-white p-4 hover:border-[#1f4e3d]"
        >
          <MapPin className="h-5 w-5 text-[#1f4e3d]" />
          <p className="mt-2 text-2xl font-bold text-[#17211d]">
            {customer.addresses.length}
          </p>
          <p className="text-xs text-neutral-500">Saved Addresses</p>
        </Link>
        <Link
          href="/account/wishlist"
          className="rounded-2xl border border-[#e6e2d8] bg-white p-4 hover:border-[#1f4e3d]"
        >
          <Heart className="h-5 w-5 text-rose-500" />
          <p className="mt-2 text-2xl font-bold text-[#17211d]">{wishlist.length}</p>
          <p className="text-xs text-neutral-500">Wishlist Items</p>
        </Link>
      </div>

      <form
        onSubmit={handleSave}
        className="rounded-3xl border border-[#e6e2d8] bg-white p-6 space-y-4"
      >
        <h2 className="text-lg font-bold text-[#17211d]">Profile Details</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-neutral-600 mb-1">
              Full Name
            </label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-[#e6e2d8] px-3.5 py-2.5 text-sm outline-none focus:border-[#1f4e3d]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-neutral-600 mb-1">
              Email Address
            </label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-[#e6e2d8] px-3.5 py-2.5 text-sm outline-none focus:border-[#1f4e3d]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-neutral-600 mb-1">
              Phone Number
            </label>
            <input
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded-xl border border-[#e6e2d8] px-3.5 py-2.5 text-sm outline-none focus:border-[#1f4e3d]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-neutral-600 mb-1">
              Member Since
            </label>
            <input
              disabled
              value={customer.joinedAt}
              className="w-full rounded-xl border border-[#e6e2d8] bg-[#faf8f3] px-3.5 py-2.5 text-sm text-neutral-500"
            />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="submit"
            className="rounded-full bg-[#1f4e3d] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#15372b]"
          >
            Save Profile
          </button>
          {saved && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="h-4 w-4" /> Profile updated!
            </span>
          )}
        </div>
      </form>
    </AccountShell>
  );
}
