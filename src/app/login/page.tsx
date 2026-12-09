'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Lock, Mail } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function LoginPage() {
  const router = useRouter();
  const { loginCustomer, customer } = useApp();
  const [email, setEmail] = useState(customer.email);
  const [password, setPassword] = useState('••••••••');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginCustomer(email);
    router.push('/account');
  };

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <div className="rounded-3xl border border-white/15 bg-[#174638]/65 p-8 shadow-2xl space-y-6 backdrop-blur-md">
        <div className="text-center">
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#d8b879]">
            Customer Panel
          </span>
          <h1 className="mt-1 font-display text-3xl font-bold text-white">Welcome Back</h1>
          <p className="mt-1 text-xs text-[#e9dfc9]/75">
            Sign in to manage orders, addresses, and cold-chain deliveries.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#e9dfc9] mb-1">
              Email Address
            </label>
            <div className="flex items-center rounded-xl border border-white/15 bg-[#101c18] px-3 py-2.5">
              <Mail className="h-4 w-4 text-[#d8b879] mr-2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent text-sm text-white outline-none"
              />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold text-[#e9dfc9]">Password</label>
              <Link href="/forgot-password" className="text-[11px] text-[#d8b879] hover:underline">
                Forgot password?
              </Link>
            </div>
            <div className="flex items-center rounded-xl border border-white/15 bg-[#101c18] px-3 py-2.5">
              <Lock className="h-4 w-4 text-[#d8b879] mr-2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent text-sm text-white outline-none"
              />
            </div>
          </div>
          <button
            type="submit"
            className="w-full rounded-full bg-[#d8b879] py-3 text-sm font-bold text-[#101c18] hover:bg-[#e9dfc9]"
          >
            Sign In to Account
          </button>
        </form>

        <p className="text-center text-xs text-[#e9dfc9]/75">
          New to Meadow &amp; Milk?{' '}
          <Link href="/register" className="font-bold text-[#d8b879] hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
