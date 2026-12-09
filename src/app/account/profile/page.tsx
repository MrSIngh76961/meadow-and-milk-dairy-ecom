'use client';

import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { AccountShell } from '@/components/AccountShell';

export default function AccountProfileEditPage() {
  const { customer, updateCustomerProfile } = useApp();
  const [name, setName] = useState(customer.name);
  const [email, setEmail] = useState(customer.email);
  const [phone, setPhone] = useState(customer.phone);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateCustomerProfile({ name, email, phone });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <AccountShell
      title="My Profile"
      subtitle="Update your name, email address, and phone number for cold-chain delivery alerts."
    >
      <form
        onSubmit={handleSave}
        className="rounded-3xl border border-[#e6e2d8] bg-white p-6 space-y-4"
      >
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
            Save Changes
          </button>
          {saved && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="h-4 w-4" /> Saved!
            </span>
          )}
        </div>
      </form>
    </AccountShell>
  );
}
