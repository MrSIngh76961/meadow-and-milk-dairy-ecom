'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { AdminShell } from '@/components/AdminShell';

export default function AdminCmsPage() {
  const { banners, upsertBanner } = useApp();

  return (
    <AdminShell
      title="Homepage Banners & CMS"
      subtitle="Edit storefront hero and promotional banners in real time."
    >
      <div className="space-y-6">
        {banners.map((banner) => (
          <div
            key={banner.id}
            className="rounded-3xl border border-[#e6e2d8] bg-white p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-[#ebf4ee] px-3 py-1 text-xs font-bold uppercase text-[#1f4e3d]">
                {banner.position} Banner
              </span>
              <button
                onClick={() => upsertBanner({ ...banner, active: !banner.active })}
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  banner.active
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-neutral-200 text-neutral-600'
                }`}
              >
                {banner.active ? 'Visible on Storefront' : 'Hidden'}
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 text-xs">
              <div className="sm:col-span-2">
                <label className="block font-semibold text-neutral-500 mb-1">
                  Headline
                </label>
                <input
                  value={banner.title}
                  onChange={(e) => upsertBanner({ ...banner, title: e.target.value })}
                  className="w-full rounded-xl border border-[#e6e2d8] px-3.5 py-2.5 text-sm font-semibold"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-semibold text-neutral-500 mb-1">
                  Subtitle
                </label>
                <textarea
                  rows={2}
                  value={banner.subtitle}
                  onChange={(e) =>
                    upsertBanner({ ...banner, subtitle: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#e6e2d8] px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block font-semibold text-neutral-500 mb-1">
                  Badge Label
                </label>
                <input
                  value={banner.badge}
                  onChange={(e) => upsertBanner({ ...banner, badge: e.target.value })}
                  className="w-full rounded-xl border border-[#e6e2d8] px-3.5 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block font-semibold text-neutral-500 mb-1">
                  CTA Button Text
                </label>
                <input
                  value={banner.ctaText}
                  onChange={(e) =>
                    upsertBanner({ ...banner, ctaText: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#e6e2d8] px-3.5 py-2 text-sm"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </AdminShell>
  );
}
