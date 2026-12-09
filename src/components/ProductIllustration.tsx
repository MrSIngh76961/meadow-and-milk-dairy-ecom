'use client';

import React from 'react';
import { Product } from '@/types';

interface Props {
  product: Pick<Product, 'categoryId' | 'palette' | 'name'>;
  className?: string;
}

const CATEGORY_PHOTO_MAP: Record<string, string> = {
  'cat-milk': '/images/dairy-milk.jpg',
  'cat-cheese': '/images/dairy-cheese.jpg',
  'cat-butter': '/images/dairy-butter.jpg',
  'cat-yogurt': '/images/dairy-yogurt.jpg',
  'cat-ghee': '/images/dairy-butter.jpg',
  'cat-paneer': '/images/dairy-cheese.jpg',
};

export function ProductIllustration({ product, className = 'w-full h-48' }: Props) {
  const photo = CATEGORY_PHOTO_MAP[product.categoryId];

  if (photo) {
    return (
      <div
        className={`relative overflow-hidden rounded-2xl bg-[#f3efe6] ${className}`}
      >
        <img
          src={photo}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.categoryId === 'cat-ghee' && (
          <div className="pointer-events-none absolute inset-0 bg-amber-500/15 mix-blend-multiply" />
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden rounded-2xl ${className}`}
      style={{ backgroundColor: product.palette.bg }}
    />
  );
}
