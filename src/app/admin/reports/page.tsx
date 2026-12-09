'use client';

import React from 'react';
import { Download } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useApp } from '@/context/AppContext';
import { REVENUE_CHART_DATA } from '@/data/mockData';
import { AdminShell } from '@/components/AdminShell';

export default function AdminReportsPage() {
  const { orders } = useApp();

  const handleExportCsv = () => {
    const header = 'OrderNumber,Customer,Status,PaymentMethod,PaymentStatus,Carrier,Total\n';
    const rows = orders
      .map(
        (o) =>
          `${o.orderNumber},"${o.customerName}",${o.status},${o.paymentMethod},${o.paymentStatus},"${o.shippingQuote.providerName}",${o.total}`
      )
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'meadow-milk-orders-report.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AdminShell
      title="Reports & Analytics"
      subtitle="Order volume trends, carrier performance, and CSV accounting exports."
    >
      <div className="flex justify-end">
        <button
          onClick={handleExportCsv}
          className="inline-flex items-center gap-2 rounded-full bg-[#1f4e3d] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#15372b]"
        >
          <Download className="h-4 w-4" /> Export Orders CSV
        </button>
      </div>

      <div className="rounded-3xl border border-[#e6e2d8] bg-white p-6">
        <h2 className="text-base font-bold text-[#17211d] mb-4">
          Monthly Order Volume (6-Month Trend)
        </h2>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={REVENUE_CHART_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0ede4" />
              <XAxis dataKey="month" fontSize={12} stroke="#737373" />
              <YAxis fontSize={12} stroke="#737373" />
              <Tooltip />
              <Bar dataKey="orders" fill="#d97706" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </AdminShell>
  );
}
