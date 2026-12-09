import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Meadow & Milk collects, protects, and uses customer data.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 space-y-6">
      <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">Privacy Policy</h1>
      <div className="rounded-3xl border border-white/15 bg-[#174638]/55 p-8 space-y-4 text-sm text-[#e9dfc9]/85 leading-relaxed shadow-xl">
        <p>
          Meadow &amp; Milk values your privacy. We collect only the contact, delivery address, and
          order details required to fulfill 4°C cold-chain dairy deliveries and send order
          notifications.
        </p>
        <p>
          Payment card and UPI wallet details are tokenized through PCI-DSS compliant payment
          gateways; we never store raw CVV or full card numbers.
        </p>
      </div>
    </div>
  );
}
