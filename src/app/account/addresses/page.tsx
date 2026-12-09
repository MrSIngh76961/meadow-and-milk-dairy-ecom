'use client';

import React, { useState } from 'react';
import { CheckCircle2, MapPin, Plus, Trash2 } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { AccountShell } from '@/components/AccountShell';

export default function AccountAddressesPage() {
  const { customer, addAddress, deleteAddress, setDefaultAddress } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    label: 'Home',
    fullName: customer.name,
    phone: customer.phone,
    street: '',
    city: '',
    state: 'Maharashtra',
    postcode: '',
    country: 'India',
    isDefault: false,
  });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    addAddress(form);
    setShowForm(false);
    setForm({ ...form, street: '', city: '', postcode: '' });
  };

  return (
    <AccountShell
      title="Saved Shipping Addresses"
      subtitle="Manage multiple cold-chain delivery locations and postcodes."
    >
      <div className="flex justify-end">
        <button
          onClick={() => setShowForm(!showForm)}
          className="inline-flex items-center gap-2 rounded-full bg-[#1f4e3d] px-5 py-2.5 text-xs font-bold text-white"
        >
          <Plus className="h-4 w-4" /> Add New Address
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleAdd}
          className="rounded-3xl border border-[#e6e2d8] bg-white p-6 grid gap-4 sm:grid-cols-2"
        >
          <input
            required
            placeholder="Label (Home, Office, Studio)"
            value={form.label}
            onChange={(e) => setForm({ ...form, label: e.target.value })}
            className="rounded-xl border border-[#e6e2d8] px-3.5 py-2.5 text-sm"
          />
          <input
            required
            placeholder="6-Digit Postcode"
            maxLength={6}
            value={form.postcode}
            onChange={(e) => setForm({ ...form, postcode: e.target.value })}
            className="rounded-xl border border-[#e6e2d8] px-3.5 py-2.5 text-sm font-mono"
          />
          <input
            required
            placeholder="Full Name"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            className="rounded-xl border border-[#e6e2d8] px-3.5 py-2.5 text-sm"
          />
          <input
            required
            placeholder="Phone"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="rounded-xl border border-[#e6e2d8] px-3.5 py-2.5 text-sm"
          />
          <input
            required
            placeholder="Street Address & Landmark"
            value={form.street}
            onChange={(e) => setForm({ ...form, street: e.target.value })}
            className="sm:col-span-2 rounded-xl border border-[#e6e2d8] px-3.5 py-2.5 text-sm"
          />
          <input
            required
            placeholder="City"
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
            className="rounded-xl border border-[#e6e2d8] px-3.5 py-2.5 text-sm"
          />
          <input
            required
            placeholder="State"
            value={form.state}
            onChange={(e) => setForm({ ...form, state: e.target.value })}
            className="rounded-xl border border-[#e6e2d8] px-3.5 py-2.5 text-sm"
          />
          <label className="sm:col-span-2 flex items-center gap-2 text-xs font-medium">
            <input
              type="checkbox"
              checked={form.isDefault}
              onChange={(e) => setForm({ ...form, isDefault: e.target.checked })}
              className="accent-[#1f4e3d]"
            />
            Set as default delivery address
          </label>
          <button
            type="submit"
            className="sm:col-span-2 rounded-full bg-[#1f4e3d] py-2.5 text-sm font-bold text-white"
          >
            Save Address
          </button>
        </form>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {customer.addresses.map((addr) => (
          <div
            key={addr.id}
            className={`rounded-3xl border bg-white p-6 space-y-3 ${
              addr.isDefault ? 'border-[#1f4e3d] ring-1 ring-[#1f4e3d]' : 'border-[#e6e2d8]'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#1f4e3d]" />
                <span className="font-bold text-sm text-[#17211d]">{addr.label}</span>
              </div>
              {addr.isDefault && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#ebf4ee] px-2.5 py-0.5 text-[11px] font-bold text-[#1f4e3d]">
                  <CheckCircle2 className="h-3 w-3" /> Default
                </span>
              )}
            </div>

            <div className="text-xs text-neutral-600 space-y-1">
              <p className="font-semibold text-[#17211d]">{addr.fullName}</p>
              <p>{addr.street}</p>
              <p>
                {addr.city}, {addr.state} — <span className="font-mono">{addr.postcode}</span>
              </p>
              <p>{addr.phone}</p>
            </div>

            <div className="flex items-center gap-3 pt-2 border-t border-[#f3f0e8] text-xs">
              {!addr.isDefault && (
                <button
                  onClick={() => setDefaultAddress(addr.id)}
                  className="font-semibold text-[#1f4e3d] hover:underline"
                >
                  Set as Default
                </button>
              )}
              {customer.addresses.length > 1 && (
                <button
                  onClick={() => deleteAddress(addr.id)}
                  className="inline-flex items-center gap-1 text-red-600 hover:underline ml-auto"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Remove
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </AccountShell>
  );
}
