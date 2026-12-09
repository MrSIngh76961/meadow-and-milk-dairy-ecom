'use client';

import React from 'react';
import { Mail } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { AccountShell } from '@/components/AccountShell';

export default function AccountNotificationsPage() {
  const { customer, emailLogs, updateEmailPreferences } = useApp();
  const prefs = customer.emailPreferences;

  const toggle = (key: keyof typeof prefs) => {
    updateEmailPreferences({ ...prefs, [key]: !prefs[key] });
  };

  return (
    <AccountShell
      title="Email Notifications"
      subtitle="Control automated order email alerts and inspect recent email dispatches."
    >
      <div className="rounded-3xl border border-[#e6e2d8] bg-white p-6 space-y-4">
        <h2 className="text-lg font-bold text-[#17211d]">
          Notification Preferences ({customer.email})
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            { key: 'orderConfirmed' as const, label: 'Order Confirmation & Receipt Emails' },
            { key: 'shipped' as const, label: 'Cold-Chain Dispatch & AWB Tracking Emails' },
            { key: 'delivered' as const, label: 'Doorstep Delivery & Temperature Report' },
            { key: 'promotions' as const, label: 'Seasonal Harvest & Coupon Offers' },
          ].map((item) => (
            <label
              key={item.key}
              className="flex items-center justify-between rounded-2xl border border-[#e6e2d8] bg-[#faf8f3] p-4 cursor-pointer"
            >
              <span className="text-sm font-medium text-[#17211d]">{item.label}</span>
              <input
                type="checkbox"
                checked={prefs[item.key]}
                onChange={() => toggle(item.key)}
                className="h-4 w-4 accent-[#1f4e3d]"
              />
            </label>
          ))}
        </div>
      </div>

      <div className="rounded-3xl border border-[#e6e2d8] bg-white p-6 space-y-4">
        <h2 className="text-lg font-bold text-[#17211d]">Recent Order Email Log</h2>
        <div className="space-y-3">
          {emailLogs.map((log) => (
            <div
              key={log.id}
              className="flex items-start justify-between gap-4 rounded-2xl border border-[#f0ede4] bg-[#faf8f3] p-4 text-xs"
            >
              <div className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-[#1f4e3d] mt-0.5 shrink-0" />
                <div>
                  <p className="font-bold text-[#17211d]">{log.subject}</p>
                  <p className="text-neutral-500 mt-0.5">
                    To: {log.to} • Order: {log.orderNumber}
                  </p>
                </div>
              </div>
              <span className="text-neutral-400 shrink-0">
                {new Date(log.sentAt).toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </AccountShell>
  );
}
