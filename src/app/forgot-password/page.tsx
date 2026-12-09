'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, KeyRound, Mail } from 'lucide-react';

export default function ForgotPasswordPage() {
  const [step, setStep] = useState<'email' | 'otp' | 'done'>('email');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPass, setNewPass] = useState('');

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <div className="rounded-3xl border border-white/15 bg-[#174638]/65 p-8 shadow-2xl space-y-6 backdrop-blur-md">
        <div className="text-center space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#d8b879]">
            Account Recovery
          </span>
          <h1 className="font-display text-3xl font-bold text-white">Reset Password</h1>
        </div>

        {step === 'email' && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setStep('otp');
            }}
            className="space-y-4"
          >
            <div className="flex items-center rounded-xl border border-white/15 bg-[#101c18] px-3 py-2.5">
              <Mail className="h-4 w-4 text-[#d8b879] mr-2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Registered email or phone"
                className="w-full bg-transparent text-sm text-white outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-full bg-[#d8b879] py-3 text-sm font-bold text-[#101c18]"
            >
              Send Reset OTP
            </button>
          </form>
        )}

        {step === 'otp' && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setStep('done');
            }}
            className="space-y-4"
          >
            <p className="text-xs text-[#e9dfc9]/75">
              Enter the 6-digit OTP sent to <strong className="text-white">{email}</strong> (any 6 digits work in demo).
            </p>
            <input
              required
              placeholder="6-digit OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-[#101c18] px-3 py-2.5 text-sm text-white font-mono outline-none"
            />
            <div className="flex items-center rounded-xl border border-white/15 bg-[#101c18] px-3 py-2.5">
              <KeyRound className="h-4 w-4 text-[#d8b879] mr-2" />
              <input
                type="password"
                required
                value={newPass}
                onChange={(e) => setNewPass(e.target.value)}
                placeholder="New password"
                className="w-full bg-transparent text-sm text-white outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-full bg-[#d8b879] py-3 text-sm font-bold text-[#101c18]"
            >
              Create New Password
            </button>
          </form>
        )}

        {step === 'done' && (
          <div className="text-center space-y-4">
            <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-300" />
            <p className="text-sm font-semibold text-white">
              Password updated successfully!
            </p>
            <Link
              href="/login"
              className="inline-block rounded-full bg-[#d8b879] px-6 py-2.5 text-sm font-bold text-[#101c18]"
            >
              Back to Login
            </Link>
          </div>
        )}

        <p className="text-center text-xs text-[#e9dfc9]/75">
          <Link href="/login" className="font-semibold text-[#d8b879] hover:underline">
            Return to Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
