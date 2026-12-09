'use client';

import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { formatCurrency } from '@/lib/shipping';
import { AdminShell } from '@/components/AdminShell';
import { Product } from '@/types';

export default function AdminProductsPage() {
  const { products, categories, upsertProduct, deleteProduct, upsertCategory } = useApp();
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [newCatName, setNewCatName] = useState('');

  const [form, setForm] = useState({
    name: '',
    categoryId: categories[0]?.id || 'cat-milk',
    price: 180,
    unit: '500g Pack',
    weightKg: 0.55,
    stock: 25,
    coldChainRequired: true,
    shortDescription: 'Fresh farmstead dairy batch.',
  });

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const cat = categories.find((c) => c.id === form.categoryId) || categories[0];
    const slug = form.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    const newProd: Product = {
      id: `prod-${Date.now()}`,
      slug: `${slug}-${Date.now().toString().slice(-3)}`,
      name: form.name,
      categoryId: cat.id,
      categoryName: cat.name,
      price: Number(form.price),
      unit: form.unit,
      weightKg: Number(form.weightKg),
      dimensionsCm: { length: 12, width: 10, height: 10 },
      stock: Number(form.stock),
      lowStockThreshold: 10,
      coldChainRequired: form.coldChainRequired,
      shelfLifeDays: 10,
      originFarm: 'Meadow & Milk Creamery',
      rating: 4.8,
      reviewCount: 0,
      featured: true,
      badge: 'New',
      shortDescription: form.shortDescription,
      description: form.shortDescription,
      nutritionFacts: { calories: '110 kcal', protein: '4g', fat: '5g', calcium: '120mg' },
      palette: { bg: '#EBF4EE', accent: '#1F4E3D', text: '#16382C' },
      isActive: true,
    };

    upsertProduct(newProd);
    setShowAddProduct(false);
    setForm({ ...form, name: '' });
  };

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    upsertCategory({
      id: `cat-${Date.now()}`,
      slug: newCatName.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      name: newCatName.trim(),
      description: 'Custom artisan dairy category.',
      itemCount: 0,
      accentColor: '#EBF4EE',
      iconName: 'Package',
    });
    setNewCatName('');
  };

  return (
    <AdminShell
      title="Products & Categories"
      subtitle="Add, toggle, or remove dairy SKUs and manage storefront categories."
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <form onSubmit={handleAddCategory} className="flex gap-2">
          <input
            value={newCatName}
            onChange={(e) => setNewCatName(e.target.value)}
            placeholder="New category name..."
            className="rounded-xl border border-[#e6e2d8] bg-white px-3.5 py-2 text-xs outline-none"
          />
          <button
            type="submit"
            className="rounded-xl border border-[#1f4e3d] bg-white px-4 py-2 text-xs font-bold text-[#1f4e3d] hover:bg-[#ebf4ee]"
          >
            + Add Category
          </button>
        </form>

        <button
          onClick={() => setShowAddProduct(!showAddProduct)}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#1f4e3d] px-5 py-2.5 text-xs font-bold text-white"
        >
          <Plus className="h-4 w-4" /> Add Dairy Product
        </button>
      </div>

      {showAddProduct && (
        <form
          onSubmit={handleCreateProduct}
          className="rounded-3xl border border-[#e6e2d8] bg-white p-6 grid gap-4 sm:grid-cols-3"
        >
          <input
            required
            placeholder="Product Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="sm:col-span-2 rounded-xl border border-[#e6e2d8] px-3.5 py-2 text-sm"
          />
          <select
            value={form.categoryId}
            onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
            className="rounded-xl border border-[#e6e2d8] px-3.5 py-2 text-sm"
          >
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
          <input
            required
            type="number"
            placeholder="Price (₹)"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
            className="rounded-xl border border-[#e6e2d8] px-3.5 py-2 text-sm"
          />
          <input
            required
            placeholder="Unit (e.g. 500ml Bottle)"
            value={form.unit}
            onChange={(e) => setForm({ ...form, unit: e.target.value })}
            className="rounded-xl border border-[#e6e2d8] px-3.5 py-2 text-sm"
          />
          <input
            required
            type="number"
            step="0.05"
            placeholder="Weight (kg)"
            value={form.weightKg}
            onChange={(e) => setForm({ ...form, weightKg: Number(e.target.value) })}
            className="rounded-xl border border-[#e6e2d8] px-3.5 py-2 text-sm"
          />
          <input
            required
            placeholder="Short description"
            value={form.shortDescription}
            onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
            className="sm:col-span-2 rounded-xl border border-[#e6e2d8] px-3.5 py-2 text-sm"
          />
          <label className="flex items-center gap-2 text-xs font-semibold">
            <input
              type="checkbox"
              checked={form.coldChainRequired}
              onChange={(e) =>
                setForm({ ...form, coldChainRequired: e.target.checked })
              }
              className="accent-[#1f4e3d]"
            />
            4°C Cold-Chain Required
          </label>
          <button
            type="submit"
            className="sm:col-span-3 rounded-full bg-[#1f4e3d] py-2.5 text-sm font-bold text-white"
          >
            Publish Product to Storefront
          </button>
        </form>
      )}

      <div className="overflow-hidden rounded-3xl border border-[#e6e2d8] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#e6e2d8] bg-[#faf8f3] uppercase text-neutral-500">
              <tr>
                <th className="px-5 py-3.5">Product</th>
                <th className="px-5 py-3.5">Category</th>
                <th className="px-5 py-3.5">Price</th>
                <th className="px-5 py-3.5">Weight</th>
                <th className="px-5 py-3.5">Stock</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f3f0e8]">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-[#faf8f3]/50">
                  <td className="px-5 py-3.5">
                    <p className="font-bold text-sm text-[#17211d]">{p.name}</p>
                    <p className="text-neutral-500">{p.unit}</p>
                  </td>
                  <td className="px-5 py-3.5">{p.categoryName}</td>
                  <td className="px-5 py-3.5 font-bold">{formatCurrency(p.price)}</td>
                  <td className="px-5 py-3.5 font-mono">{p.weightKg} kg</td>
                  <td className="px-5 py-3.5 font-semibold">{p.stock}</td>
                  <td className="px-5 py-3.5">
                    <button
                      onClick={() => upsertProduct({ ...p, isActive: !p.isActive })}
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        p.isActive
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-neutral-200 text-neutral-600'
                      }`}
                    >
                      {p.isActive ? 'Active' : 'Hidden'}
                    </button>
                  </td>
                  <td className="px-5 py-3.5">
                    <button
                      onClick={() => deleteProduct(p.id)}
                      className="text-red-600 hover:text-red-800"
                      title="Delete SKU"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
