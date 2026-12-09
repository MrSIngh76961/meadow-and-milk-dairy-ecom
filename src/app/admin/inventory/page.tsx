'use client';

import React from 'react';
import { Minus, Plus } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { AdminShell } from '@/components/AdminShell';

export default function AdminInventoryPage() {
  const { products, updateProductStock } = useApp();

  return (
    <AdminShell
      title="Inventory & Cold-Room Stock"
      subtitle="Adjust batch stock levels and monitor low-stock thresholds across SKUs."
    >
      <div className="overflow-hidden rounded-3xl border border-[#e6e2d8] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#e6e2d8] bg-[#faf8f3] uppercase text-neutral-500">
              <tr>
                <th className="px-5 py-3.5">SKU / Product</th>
                <th className="px-5 py-3.5">Dimensions (cm)</th>
                <th className="px-5 py-3.5">Shelf Life</th>
                <th className="px-5 py-3.5">Threshold</th>
                <th className="px-5 py-3.5">Current Stock</th>
                <th className="px-5 py-3.5">Quick Adjust</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f3f0e8]">
              {products.map((p) => {
                const isLow = p.stock <= p.lowStockThreshold;
                return (
                  <tr key={p.id} className="hover:bg-[#faf8f3]/50">
                    <td className="px-5 py-3.5">
                      <p className="font-bold text-sm text-[#17211d]">{p.name}</p>
                      <p className="text-neutral-500">{p.unit}</p>
                    </td>
                    <td className="px-5 py-3.5 font-mono">
                      {p.dimensionsCm.length}×{p.dimensionsCm.width}×{p.dimensionsCm.height}
                    </td>
                    <td className="px-5 py-3.5">{p.shelfLifeDays} days</td>
                    <td className="px-5 py-3.5">{p.lowStockThreshold} units</td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-bold ${
                          p.stock === 0
                            ? 'bg-red-100 text-red-700'
                            : isLow
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {p.stock} units
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateProductStock(p.id, p.stock - 5)}
                          className="rounded-lg border border-[#e6e2d8] p-1.5 hover:bg-[#faf8f3]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => updateProductStock(p.id, p.stock + 10)}
                          className="rounded-lg bg-[#1f4e3d] p-1.5 text-white hover:bg-[#15372b]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
