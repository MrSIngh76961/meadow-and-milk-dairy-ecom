'use client';

import React, { useState } from 'react';
import { CreditCard, Plus, Trash2 } from 'lucide-react';
import { AccountShell } from '@/components/AccountShell';

interface SavedMethod {
  id: string;
  brand: string;
  label: string;
  expiry: string;
  isDefault: boolean;
}

export default function AccountPaymentMethodsPage() {
  const [methods, setMethods] = useState<SavedMethod[]>([
    { id: 'pm-1', brand: 'Visa', label: '•••• •••• •••• 4242', expiry: '09/29', isDefault: true },
    { id: 'pm-2', brand: 'UPI', label: 'aarav.sharma@okicici', expiry: 'Verified', isDefault: false },
  ]);
  const [newLabel, setNewLabel] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLabel.trim()) return;
    setMethods([
      ...methods,
      {
        id: `pm-${Date.now()}`,
        brand: newLabel.includes('@') ? 'UPI' : 'Card',
        label: newLabel.trim(),
        expiry: newLabel.includes('@') ? 'Verified' : '12/28',
        isDefault: false,
      },
    ]);
    setNewLabel('');
  };

  return (
    <AccountShell
      title="Saved Payment Methods"
      subtitle="Manage tokenized cards and verified UPI handles for faster dairy checkout."
    >
      <form
        onSubmit={handleAdd}
        className="rounded-3xl border border-[#e6e2d8] bg-white p-5 flex flex-wrap gap-3"
      >
        <input
          required
          value={newLabel}
          onChange={(e) => setNewLabel(e.target.value)}
          placeholder="Add UPI ID (e.g. name@okaxis) or Card Last 4"
          className="flex-1 rounded-xl border border-[#e6e2d8] px-3.5 py-2 text-sm outline-none"
        />
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#1f4e3d] px-5 py-2 text-xs font-bold text-white"
        >
          <Plus className="h-4 w-4" /> Save Method
        </button>
      </form>

      <div className="grid gap-4 sm:grid-cols-2">
        {methods.map((m) => (
          <div
            key={m.id}
            className="rounded-3xl border border-[#e6e2d8] bg-white p-5 flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ebf4ee] text-[#1f4e3d]">
                <CreditCard className="h-5 w-5" />
              </div>
              <div>
                <p className="font-bold text-sm text-[#17211d]">
                  {m.brand} • {m.label}
                </p>
                <p className="text-xs text-neutral-500">
                  {m.expiry} {m.isDefault ? '• Default' : ''}
                </p>
              </div>
            </div>
            <button
              onClick={() => setMethods(methods.filter((x) => x.id !== m.id))}
              className="text-neutral-400 hover:text-red-600"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </AccountShell>
  );
}
