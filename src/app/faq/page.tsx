import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description: 'Answers about A2 milk purity, 4°C cold-chain shipping, dynamic rates, and returns.',
};

const FAQS = [
  {
    q: 'How is shipping calculated dynamically?',
    a: 'Our shipping engine calculates real-time charges based on your delivery postcode zone, distance from our Pune cold-chain hub, total package weight (actual vs volumetric weight), number of items, and cold-chain thermal packaging across Shiprocket, Delhivery, NimbusPost, and ColdExpress.',
  },
  {
    q: 'How do you keep milk and cheese fresh during transit?',
    a: 'All perishable orders are packed in food-grade EPS thermal liners with phase-change gel packs that hold 2°C–4°C for up to 48 hours.',
  },
  {
    q: 'Can I cancel my order after placing it?',
    a: 'Yes! Orders in Pending, Confirmed, or Packed status can be cancelled directly from your Customer Account Dashboard with instant online refund initiation.',
  },
  {
    q: 'Are your Gir cows 100% A2 certified?',
    a: 'Yes. Every herd is DNA-tested for A2A2 beta-casein genetics, and milk is never mixed with A1 or crossbred milk.',
  },
];

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 space-y-8">
      <div className="border-b border-white/10 pb-5">
        <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#d8b879]">
          Help Center
        </span>
        <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-white">
          Frequently Asked Questions
        </h1>
      </div>

      <div className="space-y-4">
        {FAQS.map((item) => (
          <div
            key={item.q}
            className="rounded-2xl border border-white/15 bg-[#174638]/55 p-6 space-y-2 hover:bg-[#174638] transition"
          >
            <h2 className="font-display text-lg font-bold text-white">{item.q}</h2>
            <p className="text-sm text-[#e9dfc9]/85 leading-relaxed">{item.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
