'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowUpRight,
  DollarSign,
  Package,
  ShoppingCart,
  Users,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useApp } from '@/context/AppContext';
import { formatCurrency } from '@/lib/shipping';
import { CATEGORY_SALES_DATA, REVENUE_CHART_DATA } from '@/data/mockData';
import { AdminShell } from '@/components/AdminShell';

export default function AdminOverviewPage() {
  const { orders, products, customersList } = useApp();

  const totalRevenue = orders
    .filter((o) => o.status !== 'cancelled')
    .reduce((sum, o) => sum + o.total, 0);
  const lowStockProducts = products.filter((p) => p.stock <= p.lowStockThreshold);

  const kpis = [
    {
      label: 'Live Orders Revenue',
      value: formatCurrency(totalRevenue),
      sub: '+18.4% vs last month',
      subClass: 'text-emerald-300',
      icon: DollarSign,
      glow: 'hover:shadow-[0_0_30px_rgba(52,211,153,0.22)] hover:border-emerald-400/50',
      iconBg:
        'border-emerald-400/50 bg-[#0d241c] text-emerald-300 shadow-[0_0_20px_rgba(52,211,153,0.35)]',
    },
    {
      label: 'Total Orders',
      value: String(orders.length),
      sub: `${orders.filter((o) => o.status === 'confirmed' || o.status === 'pending').length} awaiting dispatch`,
      subClass: 'text-[#e9dfc9]/75',
      icon: ShoppingCart,
      glow: 'hover:shadow-[0_0_30px_rgba(216,184,121,0.22)] hover:border-[#d8b879]/60',
      iconBg:
        'border-[#d8b879]/50 bg-[#101c18] text-[#d8b879] shadow-[0_0_20px_rgba(216,184,121,0.35)]',
    },
    {
      label: 'Active Customers',
      value: String(customersList.length),
      sub: '94% repeat order rate',
      subClass: 'text-emerald-300',
      icon: Users,
      glow: 'hover:shadow-[0_0_30px_rgba(56,189,248,0.22)] hover:border-sky-400/50',
      iconBg:
        'border-sky-400/50 bg-[#0d1f26] text-sky-300 shadow-[0_0_20px_rgba(56,189,248,0.35)]',
    },
    {
      label: 'Low Stock Alerts',
      value: String(lowStockProducts.length),
      sub: 'Restock inventory →',
      href: '/admin/inventory',
      subClass: 'text-[#d8b879]',
      icon: AlertTriangle,
      glow: 'hover:shadow-[0_0_30px_rgba(245,158,11,0.25)] hover:border-amber-400/60',
      iconBg:
        'border-amber-400/50 bg-[#241b0b] text-amber-300 shadow-[0_0_20px_rgba(245,158,11,0.4)]',
    },
  ];

  return (
    <AdminShell
      title="Executive Dashboard"
      subtitle="Real-time dairy sales, revenue, cold-chain orders, and inventory telemetry."
    >
      {/* KPI Cards with centered border-straddling pills & icons */}
      <div className="grid gap-x-4 gap-y-8 pt-5 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi, idx) => (
          <motion.div
            key={kpi.label}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.05 }}
            whileHover={{ y: -4 }}
            className={`relative rounded-3xl border border-white/15 bg-[#102d24]/85 px-5 pt-8 pb-5 text-center backdrop-blur-md transition-all duration-300 ${kpi.glow}`}
          >
            {/* Centered straddling icon + label pill */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex items-center gap-2 whitespace-nowrap rounded-full border border-[#d8b879]/40 bg-[#101c18] pl-1.5 pr-3.5 py-1 shadow-lg">
              <div
                className={`flex h-6 w-6 items-center justify-center rounded-full border ${kpi.iconBg}`}
              >
                <kpi.icon className="h-3.5 w-3.5" />
              </div>
              <span className="text-[11px] font-bold tracking-wide text-[#e9dfc9]">
                {kpi.label}
              </span>
            </div>

            <p className="font-display text-3xl font-extrabold text-white">{kpi.value}</p>
            {kpi.href ? (
              <Link
                href={kpi.href}
                className={`mt-1.5 inline-flex items-center justify-center gap-1 text-xs font-semibold hover:underline ${kpi.subClass}`}
              >
                {kpi.sub} <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            ) : (
              <p className={`mt-1.5 text-xs font-medium ${kpi.subClass}`}>{kpi.sub}</p>
            )}
          </motion.div>
        ))}
      </div>

      {/* Charts with centered border-straddling titles */}
      <div className="grid gap-6 pt-5 lg:grid-cols-3">
        <motion.div
          whileHover={{ y: -2 }}
          className="relative lg:col-span-2 rounded-3xl border border-white/15 bg-[#102d24]/85 px-6 pt-9 pb-6 backdrop-blur-md shadow-xl hover:border-[#d8b879]/50 transition-colors"
        >
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 flex items-center gap-2 whitespace-nowrap rounded-full border border-[#d8b879]/40 bg-[#101c18] px-4 py-1 shadow-md">
            <span className="font-display text-sm font-bold text-white">
              Monthly Revenue Growth (₹)
            </span>
            <span className="rounded-full bg-[#174638] px-2.5 py-0.5 text-[10px] font-bold text-[#d8b879]">
              6-Month
            </span>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={REVENUE_CHART_DATA}>
                <defs>
                  <linearGradient id="revGoldGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#d8b879" stopOpacity={0.45} />
                    <stop offset="95%" stopColor="#d8b879" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                <XAxis dataKey="month" fontSize={12} stroke="#a8beb0" />
                <YAxis fontSize={12} stroke="#a8beb0" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#101c18',
                    border: '1px solid rgba(216,184,121,0.35)',
                    borderRadius: '14px',
                    color: '#ffffff',
                    fontSize: '12px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#d8b879"
                  strokeWidth={3}
                  fill="url(#revGoldGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div
          whileHover={{ y: -2 }}
          className="relative rounded-3xl border border-white/15 bg-[#102d24]/85 px-6 pt-9 pb-6 backdrop-blur-md shadow-xl hover:border-[#d8b879]/50 transition-colors"
        >
          <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#d8b879]/40 bg-[#101c18] px-4 py-1 font-display text-sm font-bold text-white shadow-md">
            Sales Share by Category
          </span>

          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={CATEGORY_SALES_DATA}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={48}
                  outerRadius={78}
                  paddingAngle={4}
                >
                  {CATEGORY_SALES_DATA.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#101c18',
                    border: '1px solid rgba(216,184,121,0.35)',
                    borderRadius: '12px',
                    color: '#ffffff',
                    fontSize: '12px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 text-xs mt-2">
            {CATEGORY_SALES_DATA.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between rounded-xl px-2.5 py-1.5 hover:bg-white/5 transition"
              >
                <span className="flex items-center gap-2 text-[#e9dfc9]">
                  <span
                    className="h-2.5 w-2.5 rounded-full shadow-xs"
                    style={{ backgroundColor: item.color }}
                  />
                  {item.name}
                </span>
                <span className="font-bold text-[#d8b879]">{item.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Recent Orders & Low Stock with centered border-straddling headings */}
      <div className="grid gap-6 pt-5 lg:grid-cols-2">
        <div className="relative rounded-3xl border border-white/15 bg-[#102d24]/85 px-6 pt-9 pb-6 space-y-3 backdrop-blur-md shadow-xl">
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 flex items-center gap-2 whitespace-nowrap rounded-full border border-[#d8b879]/40 bg-[#101c18] px-4 py-1 shadow-md">
            <span className="font-display text-sm font-bold text-white">Recent Orders</span>
            <Link
              href="/admin/orders"
              className="rounded-full bg-[#174638] px-2.5 py-0.5 text-[10px] font-bold text-[#d8b879] hover:bg-[#d8b879] hover:text-[#101c18] transition"
            >
              Manage all →
            </Link>
          </div>

          <div className="space-y-3">
            {orders.slice(0, 4).map((o) => (
              <div
                key={o.id}
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#101c18]/70 px-4 py-3 text-xs hover:bg-[#174638] hover:border-[#d8b879]/50 transition-all duration-200"
              >
                <div>
                  <p className="font-bold text-white">{o.orderNumber}</p>
                  <p className="text-[#e9dfc9]/70">
                    {o.customerName} • {o.shippingQuote.providerName}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-[#d8b879]">{formatCurrency(o.total)}</p>
                  <span className="uppercase text-[10px] font-bold text-emerald-300">
                    {o.status.replace(/_/g, ' ')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative rounded-3xl border border-white/15 bg-[#102d24]/85 px-6 pt-9 pb-6 space-y-3 backdrop-blur-md shadow-xl">
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 flex items-center gap-2 whitespace-nowrap rounded-full border border-amber-400/45 bg-[#101c18] px-4 py-1 shadow-md">
            <span className="font-display text-sm font-bold text-white">
              Low Stock Dairy Items
            </span>
            <Link
              href="/admin/inventory"
              className="rounded-full bg-[#174638] px-2.5 py-0.5 text-[10px] font-bold text-[#d8b879] hover:bg-[#d8b879] hover:text-[#101c18] transition"
            >
              Inventory →
            </Link>
          </div>

          <div className="space-y-3">
            {lowStockProducts.length === 0 ? (
              <p className="text-xs text-[#e9dfc9]/70">All dairy SKUs are well stocked.</p>
            ) : (
              lowStockProducts.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between rounded-2xl border border-amber-400/30 bg-amber-500/10 px-4 py-3 text-xs hover:bg-amber-500/20 hover:border-amber-400/60 transition-all duration-200"
                >
                  <div className="flex items-center gap-2.5">
                    <Package className="h-4 w-4 text-amber-300" />
                    <div>
                      <p className="font-bold text-white">{p.name}</p>
                      <p className="text-[#e9dfc9]/70">{p.unit}</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-amber-400/20 px-2.5 py-0.5 font-bold text-amber-300">
                    {p.stock} left
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
