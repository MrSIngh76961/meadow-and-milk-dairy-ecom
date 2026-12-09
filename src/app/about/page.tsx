import type { Metadata } from 'next';
import Link from 'next/link';
import { Award, Droplets, ShieldCheck, Snowflake } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Our Farms & Creamery',
  description:
    'Learn how Meadow & Milk partners with ethical Gir cow pastures and operates a 4°C farm-to-door dairy cold-chain.',
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 space-y-12">
      <div className="space-y-4 border-b border-white/10 pb-8">
        <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#d8b879]">
          Our Story &amp; Heritage
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-white">
          Pure Pasture Dairy, Honoring Traditional Craft.
        </h1>
        <p className="text-base text-[#e9dfc9]/85 leading-relaxed max-w-3xl">
          Meadow &amp; Milk began with a simple promise: dairy should taste the way it did before
          industrial homogenization. We partner directly with free-grazing Gir cow and Murrah
          buffalo collectives across the Sahyadri foothills, chilling milk to 4°C within 30
          minutes of milking.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {[
          {
            icon: Droplets,
            title: '24-Point Lab Purity Testing',
            body: 'Every morning batch is tested for A2 beta-casein protein, butterfat density, and zero antibiotic or aflatoxin residue.',
          },
          {
            icon: Snowflake,
            title: 'Unbroken 4°C Cold-Chain',
            body: 'From stainless steel chilling vats to gel-pack insulated courier boxes, your dairy never crosses 4°C in transit.',
          },
          {
            icon: Award,
            title: 'Vedic Bilona & Cedar-Aged Craft',
            body: 'Our ghee is curd-churned in small pots, and our farmhouse cheddar matures on cedar planks for 12 months.',
          },
          {
            icon: ShieldCheck,
            title: 'Returnable Glass & Eco Liners',
            body: '90% of our milk and kefir bottles are sanitized and reused, reducing single-use plastic across metro routes.',
          },
        ].map((card) => (
          <div
            key={card.title}
            className="rounded-3xl border border-white/15 bg-[#174638]/55 p-6 space-y-2.5 hover:bg-[#174638] transition"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#d8b879]/40 bg-[#102d24] text-[#d8b879]">
              <card.icon className="h-5 w-5" />
            </div>
            <h2 className="font-display text-lg font-bold text-white">{card.title}</h2>
            <p className="text-sm text-[#e9dfc9]/80 leading-relaxed">{card.body}</p>
          </div>
        ))}
      </div>

      <div className="rounded-3xl border border-[#d8b879]/35 bg-gradient-to-r from-[#174638] to-[#101c18] p-8 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
        <div>
          <h3 className="font-display text-xl font-bold">Ready to taste farm-fresh dairy?</h3>
          <p className="text-sm text-[#e9dfc9]/80 mt-1">
            Browse our morning-harvested milk, cultured butter, and artisan cheeses.
          </p>
        </div>
        <Link
          href="/shop"
          className="rounded-full bg-[#d8b879] px-6 py-3 text-sm font-bold text-[#101c18] hover:bg-[#e9dfc9]"
        >
          Shop Now
        </Link>
      </div>
    </div>
  );
}
