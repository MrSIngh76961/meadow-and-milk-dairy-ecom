import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Cold-Chain Shipping Policy',
  description: 'Shipping zones, volumetric weight calculation, carrier partners, and delivery timelines.',
};

export default function ShippingPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 space-y-6">
      <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
        Cold-Chain Shipping Policy
      </h1>
      <div className="rounded-3xl border border-white/15 bg-[#174638]/55 p-8 space-y-4 text-sm text-[#e9dfc9]/85 leading-relaxed shadow-xl">
        <p>
          <strong className="text-white">Dispatch Schedule:</strong> Fresh milk and paneer orders placed before 8:00 PM
          are harvested at 5:00 AM and dispatched in morning cold-chain runs.
        </p>
        <p>
          <strong className="text-white">Carrier Partners:</strong> We integrate dynamically with Shiprocket Cold-Chain,
          Delhivery Express, NimbusPost Priority, and ColdExpress Refrigerated Vans.
        </p>
        <p>
          <strong className="text-white">Chargeable Weight Formula:</strong> Shipping rates use the higher of actual
          package weight (kg) or volumetric weight (L × W × H cm ÷ 5000), plus zone distance and
          insulated thermal box fees for chilled products.
        </p>
        <p>
          <strong className="text-white">Free Shipping:</strong> Local &amp; Regional orders exceeding ₹999 qualify for free
          standard cold-chain shipping via eligible carriers.
        </p>
      </div>
    </div>
  );
}
