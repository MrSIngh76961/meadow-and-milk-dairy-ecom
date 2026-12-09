import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Returns & Refund Policy',
  description: 'Freshness guarantee, instant cancellation rules, and refund timelines.',
};

export default function ReturnPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 space-y-6">
      <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
        Returns &amp; Refund Policy
      </h1>
      <div className="rounded-3xl border border-white/15 bg-[#174638]/55 p-8 space-y-4 text-sm text-[#e9dfc9]/85 leading-relaxed shadow-xl">
        <p>
          <strong className="text-white">100% Freshness Guarantee:</strong> Because dairy is perishable, if any item
          arrives damaged, warm (above 8°C), or soured, report it within 12 hours of delivery for
          a full instant replacement or refund.
        </p>
        <p>
          <strong className="text-white">Order Cancellation:</strong> Orders in <em>Pending</em>, <em>Confirmed</em>, or{' '}
          <em>Packed</em> status can be cancelled with one click from your Customer Panel.
        </p>
        <p>
          <strong className="text-white">Refund Processing:</strong> Prepaid card and UPI/wallet refunds are initiated
          immediately upon cancellation or admin approval and reflect within 2–5 business days.
        </p>
      </div>
    </div>
  );
}
