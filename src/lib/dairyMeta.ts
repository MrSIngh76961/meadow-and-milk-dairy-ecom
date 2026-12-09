import { Product, ProductVariant } from '@/types';

export function getProductDairyMeta(product: Product) {
  const variants: ProductVariant[] = product.variants ?? [
    { label: product.unit, price: product.price, weightKg: product.weightKg },
    {
      label: product.categoryId === 'cat-milk' ? '2 × 1L Twin Pack' : '500g Family Pack',
      price: Math.round(product.price * 1.85),
      weightKg: Number((product.weightKg * 1.9).toFixed(2)),
    },
    {
      label: product.categoryId === 'cat-milk' ? '4 × 1L Weekly Box' : '1kg Chef Bulk',
      price: Math.round(product.price * 3.5),
      weightKg: Number((product.weightKg * 3.6).toFixed(2)),
    },
  ];

  const storageTemp =
    product.storageTemp ??
    (product.coldChainRequired ? 'Keep refrigerated at 2°C – 4°C' : 'Cool dry pantry (18°C – 24°C)');

  const ingredients =
    product.ingredients ??
    (product.categoryId === 'cat-butter'
      ? 'Pasteurized A2 Cultured Cream, Sea Salt, Live Lactic Cultures'
      : product.categoryId === 'cat-cheese'
        ? 'Pasture-Raised Milk, Vegetarian Microbial Rennet, Sea Salt, Heirloom Cultures'
        : product.categoryId === 'cat-ghee'
          ? '100% Clarified A2 Gir Cow Milk Fat (Bilona Churned)'
          : '100% Single-Origin Pasture Milk, Live Probiotic Cultures (where applicable)');

  const allergens = product.allergens ?? 'Contains Milk & Dairy Protein (Lactose). Processed in a nut-free creamery.';

  const expiryNotes =
    product.expiryNotes ??
    `Best within ${product.shelfLifeDays} days from morning harvest when stored at ${
      product.coldChainRequired ? '4°C' : 'ambient temperature'
    }.`;

  return {
    brand: product.brand ?? 'Meadow & Milk',
    variants,
    storageTemp,
    ingredients,
    allergens,
    expiryNotes,
  };
}
