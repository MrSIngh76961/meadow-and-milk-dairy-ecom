'use client';

import React, { useState } from 'react';
import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { AccountShell } from '@/components/AccountShell';

export default function AccountSecurityPage() {
  const [currentPass, setCurrentPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [updated, setUpdated] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPass || newPass !== confirmPass) return;
    setUpdated(true);
    setCurrentPass('');
    setNewPass('');
    setConfirmPass('');
    setTimeout(() => setUpdated(false), 3000);
  };

  return (
    <AccountShell
      title="Account Security"
      subtitle="Update your password and review session security settings."
    >
      <form
        onSubmit={handleSubmit}
        className="rounded-3xl border border-[#e6e2d8] bg-white p-6 space-y-4 max-w-xl"
      >
        <div className="flex items-center gap-2 text-sm font-bold text-[#17211d]">
          <ShieldCheck className="h-5 w-5 text-[#1f4e3d]" />
          <span>Change Password</span>
        </div>

        <input
          type="password"
          required
          value={currentPass}
          onChange={(e) => setCurrentPass(e.target.value)}
          placeholder="Current Password"
          className="w-full rounded-xl border border-[#e6e2d8] px-3.5 py-2.5 text-sm outline-none focus:border-[#1f4e3d]"
        />
        <input
          type="password"
          required
          value={newPass}
          onChange={(e) => setNewPass(e.target.value)}
          placeholder="New Password"
          className="w-full rounded-xl border border-[#e6e2d8] px-3.5 py-2.5 text-sm outline-none focus:border-[#1f4e3d]"
        />
        <input
          type="password"
          required
          value={confirmPass}
          onChange={(e) => setConfirmPass(e.target.value)}
          placeholder="Confirm New Password"
          className="w-full rounded-xl border border-[#e6e2d8] px-3.5 py-2.5 text-sm outline-none focus:border-[#1f4e3d]"
        />

        <button
          type="submit"
          className="rounded-full bg-[#1f4e3d] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#15372b]"
        >
          Update Password
        </button>

        {updated && (
          <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
            <CheckCircle2 className="h-4 w-4" /> Password updated successfully!
          </p>
        )}
      </form>
    </AccountShell>
  );
}
