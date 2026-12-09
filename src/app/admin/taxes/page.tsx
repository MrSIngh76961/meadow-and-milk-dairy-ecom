'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { AdminShell } from '@/components/AdminShell';

export default function AdminTaxesPage() {
  const { taxRules, categories, upsertTaxRule } = useApp();

  return (
    <AdminShell
      title="Tax & GST Configuration"
      subtitle="Configure category-level GST percentages and HSN codes applied dynamically at checkout."
    >
      <div className="overflow-hidden rounded-3xl border border-[#e6e2d8] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#e6e2d8] bg-[#faf8f3] uppercase text-neutral-500">
              <tr>
                <th className="px-5 py-3.5">Rule Name</th>
                <th className="px-5 py-3.5">Category</th>
                <th className="px-5 py-3.5">HSN Code</th>
                <th className="px-5 py-3.5">Rate (%)</th>
                <th className="px-5 py-3.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f3f0e8]">
              {taxRules.map((rule) => {
                const catName =
                  rule.categoryId === 'all'
                    ? 'All Other Categories'
                    : categories.find((c) => c.id === rule.categoryId)?.name ||
                      rule.categoryId;

                return (
                  <tr key={rule.id} className="hover:bg-[#faf8f3]/50">
                    <td className="px-5 py-4 font-bold text-[#17211d]">{rule.name}</td>
                    <td className="px-5 py-4">{catName}</td>
                    <td className="px-5 py-4 font-mono">{rule.hsnCode}</td>
                    <td className="px-5 py-4">
                      <input
                        type="number"
                        min={0}
                        max={28}
                        value={rule.ratePercent}
                        onChange={(e) =>
                          upsertTaxRule({
                            ...rule,
                            ratePercent: Number(e.target.value),
                          })
                        }
                        className="w-20 rounded-lg border border-[#e6e2d8] px-2.5 py-1 font-mono font-bold"
                      />
                    </td>
                    <td className="px-5 py-4">
                      <button
                        onClick={() =>
                          upsertTaxRule({ ...rule, active: !rule.active })
                        }
                        className={`rounded-full px-3 py-0.5 text-[11px] font-bold ${
                          rule.active
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-neutral-200 text-neutral-600'
                        }`}
                      >
                        {rule.active ? 'Active' : 'Disabled'}
                      </button>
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
