export type InterfaceMode = 'storefront' | 'customer' | 'admin';

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  itemCount: number;
  accentColor: string;
  iconName: string;
}

export interface ProductDimensions {
  length: number; // cm
  width: number;  // cm
  height: number; // cm
}

export interface ProductVariant {
  label: string;
  price: number;
  weightKg: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand?: string;
  imageUrl?: string;
  categoryId: string;
  categoryName: string;
  price: number;
  compareAtPrice?: number;
  unit: string;
  weightKg: number;
  dimensionsCm: ProductDimensions;
  variants?: ProductVariant[];
  stock: number;
  lowStockThreshold: number;
  coldChainRequired: boolean;
  storageTemp?: string;
  shelfLifeDays: number;
  expiryNotes?: string;
  ingredients?: string;
  allergens?: string;
  originFarm: string;
  rating: number;
  reviewCount: number;
  featured: boolean;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  badge?: string;
  shortDescription: string;
  description: string;
  nutritionFacts: {
    calories: string;
    protein: string;
    fat: string;
    calcium: string;
  };
  palette: {
    bg: string;
    accent: string;
    text: string;
  };
  isActive: boolean;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: string;
  readTime: string;
  publishedAt: string;
  author: string;
  excerpt: string;
  content: string[];
  accentBg: string;
}

export interface Review {
  id: string;
  productId: string;
  customerName: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  verified: boolean;
}

export interface Address {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  postcode: string;
  country: string;
  isDefault: boolean;
}

export interface EmailNotificationPrefs {
  orderConfirmed: boolean;
  shipped: boolean;
  delivered: boolean;
  promotions: boolean;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  joinedAt: string;
  addresses: Address[];
  emailPreferences: EmailNotificationPrefs;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export type ShippingProviderId = 'shiprocket' | 'delhivery' | 'nimbuspost' | 'coldexpress';

export type ShippingZone = 'local' | 'regional' | 'national' | 'remote';

export interface ShippingProviderConfig {
  id: ShippingProviderId;
  name: string;
  tagline: string;
  enabled: boolean;
  baseRate: number;
  perKgRate: number;
  coldChainFee: number;
  freeShippingThreshold: number;
  estimatedDaysByZone: Record<ShippingZone, string>;
}

export interface ShippingQuote {
  providerId: ShippingProviderId;
  providerName: string;
  serviceLevel: string;
  estimatedDays: string;
  zone: ShippingZone;
  zoneLabel: string;
  distanceKm: number;
  itemCount: number;
  actualWeightKg: number;
  volumetricWeightKg: number;
  chargeableWeightKg: number;
  baseRate: number;
  weightSurcharge: number;
  distanceSurcharge: number;
  coldChainFee: number;
  totalCost: number;
  freeShippingApplied: boolean;
}

export type PaymentMethod = 'card' | 'wallet' | 'cod';
export type PaymentStatus =
  | 'paid'
  | 'cod_pending'
  | 'pending'
  | 'refunded'
  | 'partially_refunded'
  | 'failed';

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'packed'
  | 'shipped'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled';

export interface OrderItem {
  productId: string;
  productName: string;
  unit: string;
  price: number;
  quantity: number;
  weightKg: number;
}

export interface OrderTimelineEvent {
  status: OrderStatus;
  label: string;
  timestamp: string;
  note?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  items: OrderItem[];
  shippingAddress: Address;
  shippingQuote: ShippingQuote;
  paymentMethod: PaymentMethod;
  paymentDetailLabel: string;
  paymentStatus: PaymentStatus;
  paymentReference: string;
  subtotal: number;
  discountAmount: number;
  couponCode?: string;
  taxAmount: number;
  shippingCost: number;
  total: number;
  status: OrderStatus;
  trackingNumber: string;
  createdAt: string;
  updatedAt: string;
  timeline: OrderTimelineEvent[];
  cancellationReason?: string;
  refundAmount?: number;
}

export interface Coupon {
  id: string;
  code: string;
  description: string;
  type: 'percentage' | 'fixed';
  value: number;
  minOrderAmount: number;
  maxDiscount?: number;
  active: boolean;
  expiresAt: string;
  usageCount: number;
}

export interface TaxRule {
  id: string;
  name: string;
  categoryId: string; // 'all' or specific category id
  ratePercent: number;
  hsnCode: string;
  active: boolean;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  badge: string;
  position: 'hero' | 'promo';
  active: boolean;
}

export interface EmailNotificationLog {
  id: string;
  to: string;
  subject: string;
  type: 'order_confirmed' | 'shipped' | 'delivered' | 'cancelled' | 'refund';
  orderNumber: string;
  sentAt: string;
}
