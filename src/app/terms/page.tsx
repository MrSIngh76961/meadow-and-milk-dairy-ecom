import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'Website usage conditions and dairy cold-chain delivery terms.',
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 space-y-6">
      <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
        Terms &amp; Conditions
      </h1>
      <div className="rounded-3xl border border-white/15 bg-[#174638]/55 p-8 space-y-4 text-sm text-[#e9dfc9]/85 leading-relaxed shadow-xl">
        <p>
          By placing an order on Meadow &amp; Milk, you agree to provide an accurate delivery postcode
          and ensure someone is available to refrigerate perishable dairy items promptly upon
          delivery.
        </p>
        <p>
          Dynamic shipping rates are calculated transparently prior to payment based on package
          weight, dimensions, delivery zone, and carrier selection.
        </p>
      </div>
    </div>
  );
}
