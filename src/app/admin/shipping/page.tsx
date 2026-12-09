'use client';

import React, { useMemo, useState } from 'react';
import { Truck } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { calculateShippingQuotes, formatCurrency } from '@/lib/shipping';
import { AdminShell } from '@/components/AdminShell';

export default function AdminShippingPage() {
  const { shippingProviders, updateShippingProvider, products } = useApp();
  const [simPostcode, setSimPostcode] = useState('110001');
  const [simQty, setSimQty] = useState(2);

  const simQuotes = useMemo(() => {
    const sampleProd = products[0];
    if (!sampleProd) return [];
    return calculateShippingQuotes({
      postcode: simPostcode,
      items: [{ product: sampleProd, quantity: simQty }],
      subtotal: sampleProd.price * simQty,
      providers: shippingProviders,
    });
  }, [simPostcode, simQty, products, shippingProviders]);

  return (
    <AdminShell
      title="Dynamic Shipping & Carrier Configuration"
      subtitle="Configure Shiprocket, Delhivery, NimbusPost & ColdExpress rates, cold-chain fees, and test live zones."
    >
      {/* Carrier Config Cards */}
      <div className="grid gap-5 md:grid-cols-2">
        {shippingProviders.map((prov) => (
          <div
            key={prov.id}
            className="rounded-3xl border border-[#e6e2d8] bg-white p-6 space-y-4"
          >
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-base font-bold text-[#17211d]">{prov.name}</h2>
                <p className="text-xs text-neutral-500">{prov.tagline}</p>
              </div>
              <button
                onClick={() =>
                  updateShippingProvider({ ...prov, enabled: !prov.enabled })
                }
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  prov.enabled
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-neutral-200 text-neutral-600'
                }`}
              >
                {prov.enabled ? 'Enabled' : 'Disabled'}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block text-neutral-500 mb-1">Base Rate (₹)</label>
                <input
                  type="number"
                  value={prov.baseRate}
                  onChange={(e) =>
                    updateShippingProvider({
                      ...prov,
                      baseRate: Number(e.target.value),
                    })
                  }
                  className="w-full rounded-xl border border-[#e6e2d8] px-3 py-2 font-mono"
                />
              </div>
              <div>
                <label className="block text-neutral-500 mb-1">Per Kg Rate (₹)</label>
                <input
                  type="number"
                  value={prov.perKgRate}
                  onChange={(e) =>
                    updateShippingProvider({
                      ...prov,
                      perKgRate: Number(e.target.value),
                    })
                  }
                  className="w-full rounded-xl border border-[#e6e2d8] px-3 py-2 font-mono"
                />
              </div>
              <div>
                <label className="block text-neutral-500 mb-1">4°C Cold-Box Fee (₹)</label>
                <input
                  type="number"
                  value={prov.coldChainFee}
                  onChange={(e) =>
                    updateShippingProvider({
                      ...prov,
                      coldChainFee: Number(e.target.value),
                    })
                  }
                  className="w-full rounded-xl border border-[#e6e2d8] px-3 py-2 font-mono"
                />
              </div>
              <div>
                <label className="block text-neutral-500 mb-1">
                  Free Shipping Over (₹)
                </label>
                <input
                  type="number"
                  value={prov.freeShippingThreshold}
                  onChange={(e) =>
                    updateShippingProvider({
                      ...prov,
                      freeShippingThreshold: Number(e.target.value),
                    })
                  }
                  className="w-full rounded-xl border border-[#e6e2d8] px-3 py-2 font-mono"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Live Rate Simulator */}
      <div className="rounded-3xl border border-[#e6e2d8] bg-white p-6 space-y-4">
        <div className="flex items-center gap-2 font-bold text-[#17211d]">
          <Truck className="h-5 w-5 text-[#1f4e3d]" />
          <h2>Live Dynamic Rate Simulator</h2>
        </div>

        <div className="flex flex-wrap gap-4 text-xs">
          <div>
            <label className="block text-neutral-500 mb-1">Test Postcode</label>
            <input
              maxLength={6}
              value={simPostcode}
              onChange={(e) => setSimPostcode(e.target.value)}
              className="rounded-xl border border-[#e6e2d8] px-3 py-2 font-mono"
            />
          </div>
          <div>
            <label className="block text-neutral-500 mb-1">Sample Quantity (1.35kg each)</label>
            <input
              type="number"
              min={1}
              max={20}
              value={simQty}
              onChange={(e) => setSimQty(Number(e.target.value) || 1)}
              className="rounded-xl border border-[#e6e2d8] px-3 py-2 font-mono"
            />
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {simQuotes.map((q) => (
            <div
              key={q.providerId}
              className="rounded-2xl border border-[#e6e2d8] bg-[#faf8f3] p-4 text-xs space-y-1"
            >
              <p className="font-bold text-[#17211d]">{q.providerName}</p>
              <p className="text-neutral-500">
                {q.zoneLabel} ({q.distanceKm} km)
              </p>
              <p className="text-lg font-extrabold text-[#1f4e3d] pt-1">
                {q.freeShippingApplied ? 'FREE' : formatCurrency(q.totalCost)}
              </p>
              <p className="text-[11px] text-neutral-400">
                Chg. Wt: {q.chargeableWeightKg} kg • {q.estimatedDays}
              </p>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
