'use client';

import React, { useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 space-y-10">
      <div className="border-b border-white/10 pb-5">
        <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#d8b879]">
          Customer Care &amp; Farm Tours
        </span>
        <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-white">
          Contact Meadow &amp; Milk
        </h1>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-4">
          <div className="rounded-2xl border border-white/15 bg-[#174638]/55 p-5 flex items-start gap-3.5">
            <Phone className="h-5 w-5 text-[#d8b879] mt-0.5" />
            <div>
              <h2 className="font-bold text-sm text-white">Cold-Chain Support Desk</h2>
              <p className="text-sm text-[#e9dfc9]/80">+91 20 4852 9900 (6 AM – 9 PM IST)</p>
            </div>
          </div>
          <div className="rounded-2xl border border-white/15 bg-[#174638]/55 p-5 flex items-start gap-3.5">
            <Mail className="h-5 w-5 text-[#d8b879] mt-0.5" />
            <div>
              <h2 className="font-bold text-sm text-white">Email</h2>
              <p className="text-sm text-[#e9dfc9]/80">care@meadowandmilk.in</p>
            </div>
          </div>
          <div className="rounded-2xl border border-white/15 bg-[#174638]/55 p-5 flex items-start gap-3.5">
            <MapPin className="h-5 w-5 text-[#d8b879] mt-0.5" />
            <div>
              <h2 className="font-bold text-sm text-white">Central Creamery Hub</h2>
              <p className="text-sm text-[#e9dfc9]/80">
                Plot 14, Sahyadri Agri Park, Mulshi Road, Pune 411001, Maharashtra
              </p>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-white/15 bg-[#174638]/55 p-6 space-y-4 shadow-xl"
        >
          <h2 className="font-display text-xl font-bold text-white">Send a Message</h2>
          <input
            required
            placeholder="Your Full Name"
            className="w-full rounded-xl border border-white/15 bg-[#101c18] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#d8b879]"
          />
          <input
            required
            type="email"
            placeholder="Email Address"
            className="w-full rounded-xl border border-white/15 bg-[#101c18] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#d8b879]"
          />
          <textarea
            required
            rows={4}
            placeholder="How can we help with your order or wholesale inquiry?"
            className="w-full rounded-xl border border-white/15 bg-[#101c18] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#d8b879]"
          />
          <button
            type="submit"
            className="w-full rounded-full bg-[#d8b879] py-3 text-sm font-bold text-[#101c18] hover:bg-[#e9dfc9]"
          >
            Send Message
          </button>
          {sent && (
            <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
              <CheckCircle2 className="h-4 w-4" /> Message received! Our team will reply within 2 hours.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
