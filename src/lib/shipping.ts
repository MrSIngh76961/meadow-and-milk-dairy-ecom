import {
  Product,
  ShippingProviderConfig,
  ShippingQuote,
  ShippingZone,
} from '@/types';

const ZONE_META: Record<
  ShippingZone,
  { label: string; distanceMultiplier: number; surcharge: number }
> = {
  local: {
    label: 'Local Hub Zone (Same Metro)',
    distanceMultiplier: 1,
    surcharge: 0,
  },
  regional: {
    label: 'Regional Cold-Chain Zone',
    distanceMultiplier: 1.15,
    surcharge: 25,
  },
  national: {
    label: 'National Air/Express Zone',
    distanceMultiplier: 1.35,
    surcharge: 55,
  },
  remote: {
    label: 'Extended / Remote Zone',
    distanceMultiplier: 1.6,
    surcharge: 95,
  },
};

export function resolveZoneAndDistance(postcode: string): {
  zone: ShippingZone;
  distanceKm: number;
  cityHint: string;
} {
  const clean = postcode.replace(/\D/g, '');
  if (clean.length < 3) {
    return { zone: 'regional', distanceKm: 320, cityHint: 'Regional Delivery' };
  }

  const prefix2 = parseInt(clean.slice(0, 2), 10);
  const prefix3 = parseInt(clean.slice(0, 3), 10);

  // Origin Hub: Pune / Mumbai West Coast Dairy Belt (400xxx - 414xxx)
  if (prefix3 >= 400 && prefix3 <= 414) {
    return {
      zone: 'local',
      distanceKm: prefix3 === 411 ? 18 : 115,
      cityHint: prefix3 === 411 ? 'Pune Metro' : 'Mumbai / Konkan Belt',
    };
  }
  // West & Central Regional (Maharashtra, Gujarat, Goa, MP)
  if ((prefix2 >= 36 && prefix2 <= 44) || (prefix2 >= 45 && prefix2 <= 48)) {
    return {
      zone: 'regional',
      distanceKm: 380 + (prefix2 % 7) * 35,
      cityHint: 'Western & Central India',
    };
  }
  // South & North Metro Corridors (Delhi NCR, Bengaluru, Hyderabad, Chennai)
  if (
    prefix2 === 11 ||
    prefix2 === 12 ||
    prefix2 === 20 ||
    prefix2 === 50 ||
    prefix2 === 56 ||
    prefix2 === 60
  ) {
    return {
      zone: 'national',
      distanceKm: 840 + (prefix2 % 10) * 60,
      cityHint: 'National Metro Corridor',
    };
  }
  // Remote / North-East / Island / Far North
  if (prefix2 >= 78 || prefix2 === 17 || prefix2 === 18 || prefix2 === 19 || prefix2 === 74) {
    return {
      zone: 'remote',
      distanceKm: 1650 + (prefix2 % 9) * 80,
      cityHint: 'Extended / Hill & Island Zone',
    };
  }

  return {
    zone: 'national',
    distanceKm: 1050,
    cityHint: 'National Express Zone',
  };
}

export interface PackageMetrics {
  itemCount: number;
  actualWeightKg: number;
  volumetricWeightKg: number;
  chargeableWeightKg: number;
  coldChainRequired: boolean;
}

export function calculatePackageMetrics(
  items: { product: Product; quantity: number }[]
): PackageMetrics {
  let itemCount = 0;
  let actualWeightKg = 0;
  let totalVolumeCm3 = 0;
  let coldChainRequired = false;

  for (const { product, quantity } of items) {
    itemCount += quantity;
    actualWeightKg += product.weightKg * quantity;
    const itemVol =
      product.dimensionsCm.length *
      product.dimensionsCm.width *
      product.dimensionsCm.height;
    totalVolumeCm3 += itemVol * quantity;
    if (product.coldChainRequired) {
      coldChainRequired = true;
    }
  }

  // Standard courier volumetric divisor: 5000 cm^3 per kg
  const volumetricWeightKg = Number((totalVolumeCm3 / 5000).toFixed(2));
  const roundedActual = Number(actualWeightKg.toFixed(2));
  const chargeableWeightKg = Math.max(0.5, Number(Math.max(roundedActual, volumetricWeightKg).toFixed(2)));

  return {
    itemCount,
    actualWeightKg: roundedActual,
    volumetricWeightKg,
    chargeableWeightKg,
    coldChainRequired,
  };
}

export function calculateShippingQuotes(params: {
  postcode: string;
  items: { product: Product; quantity: number }[];
  subtotal: number;
  providers: ShippingProviderConfig[];
}): ShippingQuote[] {
  const { postcode, items, subtotal, providers } = params;
  const metrics = calculatePackageMetrics(items);
  const { zone, distanceKm } = resolveZoneAndDistance(postcode);
  const zoneInfo = ZONE_META[zone];

  return providers
    .filter((p) => p.enabled)
    .map((provider) => {
      const baseRate = provider.baseRate;
      // First 0.5kg covered in baseRate; additional weight charged per kg
      const extraWeight = Math.max(0, metrics.chargeableWeightKg - 0.5);
      const weightSurcharge = Math.round(extraWeight * provider.perKgRate);
      const distanceSurcharge = zoneInfo.surcharge;

      // Cold chain insulated box + gel packs scale slightly with item count
      const extraBoxMultiplier = metrics.itemCount > 4 ? 1.4 : 1;
      const coldChainFee = metrics.coldChainRequired
        ? Math.round(provider.coldChainFee * extraBoxMultiplier)
        : 0;

      const rawTotal = baseRate + weightSurcharge + distanceSurcharge + coldChainFee;
      const freeShippingApplied =
        subtotal >= provider.freeShippingThreshold &&
        (zone === 'local' || zone === 'regional');

      const totalCost = freeShippingApplied ? 0 : rawTotal;

      return {
        providerId: provider.id,
        providerName: provider.name,
        serviceLevel: provider.tagline,
        estimatedDays: provider.estimatedDaysByZone[zone],
        zone,
        zoneLabel: zoneInfo.label,
        distanceKm,
        itemCount: metrics.itemCount,
        actualWeightKg: metrics.actualWeightKg,
        volumetricWeightKg: metrics.volumetricWeightKg,
        chargeableWeightKg: metrics.chargeableWeightKg,
        baseRate,
        weightSurcharge,
        distanceSurcharge,
        coldChainFee,
        totalCost,
        freeShippingApplied,
      };
    })
    .sort((a, b) => a.totalCost - b.totalCost);
}

export function formatCurrency(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}
