'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  Address,
  Banner,
  CartItem,
  Category,
  Coupon,
  Customer,
  EmailNotificationLog,
  EmailNotificationPrefs,
  Order,
  OrderStatus,
  PaymentMethod,
  PaymentStatus,
  Product,
  Review,
  ShippingProviderConfig,
  ShippingQuote,
  TaxRule,
} from '@/types';
import {
  INITIAL_BANNERS,
  INITIAL_CATEGORIES,
  INITIAL_COUPONS,
  INITIAL_CUSTOMER,
  INITIAL_EMAIL_LOGS,
  INITIAL_ORDERS,
  INITIAL_PRODUCTS,
  INITIAL_REVIEWS,
  INITIAL_SHIPPING_PROVIDERS,
  INITIAL_TAX_RULES,
} from '@/data/mockData';

interface AppState {
  products: Product[];
  categories: Category[];
  reviews: Review[];
  cart: CartItem[];
  wishlist: string[];
  isAuthenticated: boolean;
  customer: Customer;
  customersList: Customer[];
  orders: Order[];
  shippingProviders: ShippingProviderConfig[];
  coupons: Coupon[];
  taxRules: TaxRule[];
  banners: Banner[];
  emailLogs: EmailNotificationLog[];
  isCartDrawerOpen: boolean;
}

interface PlaceOrderPayload {
  shippingAddress: Address;
  shippingQuote: ShippingQuote;
  paymentMethod: PaymentMethod;
  paymentDetailLabel: string;
  couponCode?: string;
  discountAmount: number;
  taxAmount: number;
  subtotal: number;
  total: number;
}

interface AppContextValue extends AppState {
  setCartDrawerOpen: (open: boolean) => void;
  addToCart: (productId: string, quantity?: number) => void;
  updateCartQty: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  addReview: (review: Omit<Review, 'id' | 'date'>) => void;

  // Customer Auth & Profile
  loginCustomer: (email: string, name?: string) => void;
  logoutCustomer: () => void;
  updateCustomerProfile: (patch: Partial<Pick<Customer, 'name' | 'email' | 'phone'>>) => void;
  updateEmailPreferences: (prefs: EmailNotificationPrefs) => void;
  addAddress: (addr: Omit<Address, 'id'>) => void;
  updateAddress: (addr: Address) => void;
  deleteAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;

  // Orders & Checkout
  placeOrder: (payload: PlaceOrderPayload) => Order;
  cancelOrder: (orderId: string, reason: string) => void;

  // Admin Mutations
  upsertProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  updateProductStock: (productId: string, stock: number) => void;
  upsertCategory: (category: Category) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus, note?: string) => void;
  processOrderRefund: (orderId: string, refundAmount: number) => void;
  updateShippingProvider: (provider: ShippingProviderConfig) => void;
  upsertCoupon: (coupon: Coupon) => void;
  deleteCoupon: (id: string) => void;
  upsertTaxRule: (rule: TaxRule) => void;
  upsertBanner: (banner: Banner) => void;
  resetDemoData: () => void;
}

const STORAGE_KEY = 'meadow_milk_dairy_ecom_v1';

const defaultCustomersList: Customer[] = [
  INITIAL_CUSTOMER,
  {
    id: 'cust-2',
    name: 'Meera Nair',
    email: 'meera.nair@example.com',
    phone: '+91 98450 11223',
    joinedAt: '2026-06-18',
    addresses: [
      {
        id: 'addr-c2',
        label: 'Home',
        fullName: 'Meera Nair',
        phone: '+91 98450 11223',
        street: '18 Indiranagar 100ft Rd',
        city: 'Bengaluru',
        state: 'Karnataka',
        postcode: '560038',
        country: 'India',
        isDefault: true,
      },
    ],
    emailPreferences: {
      orderConfirmed: true,
      shipped: true,
      delivered: true,
      promotions: true,
    },
  },
  {
    id: 'cust-3',
    name: 'Rohan Kulkarni',
    email: 'rohan.k@example.com',
    phone: '+91 97654 88990',
    joinedAt: '2026-08-05',
    addresses: [
      {
        id: 'addr-c3',
        label: 'Home',
        fullName: 'Rohan Kulkarni',
        phone: '+91 97654 88990',
        street: '72 Prabhat Road, Deccan',
        city: 'Pune',
        state: 'Maharashtra',
        postcode: '411004',
        country: 'India',
        isDefault: true,
      },
    ],
    emailPreferences: {
      orderConfirmed: true,
      shipped: true,
      delivered: false,
      promotions: false,
    },
  },
];

const INITIAL_STATE: AppState = {
  products: INITIAL_PRODUCTS,
  categories: INITIAL_CATEGORIES,
  reviews: INITIAL_REVIEWS,
  cart: [
    { productId: 'prod-1', quantity: 2 },
    { productId: 'prod-2', quantity: 1 },
  ],
  wishlist: ['prod-3', 'prod-4'],
  isAuthenticated: true,
  customer: INITIAL_CUSTOMER,
  customersList: defaultCustomersList,
  orders: INITIAL_ORDERS,
  shippingProviders: INITIAL_SHIPPING_PROVIDERS,
  coupons: INITIAL_COUPONS,
  taxRules: INITIAL_TAX_RULES,
  banners: INITIAL_BANNERS,
  emailLogs: INITIAL_EMAIL_LOGS,
  isCartDrawerOpen: false,
};

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(INITIAL_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<AppState>;
        const mergedProducts = parsed.products
          ? parsed.products.map((p) => {
              const def = INITIAL_PRODUCTS.find((ip) => ip.id === p.id);
              return def && !p.imageUrl ? { ...p, imageUrl: def.imageUrl } : p;
            })
          : INITIAL_PRODUCTS;
        setState((prev) => ({
          ...prev,
          ...parsed,
          products: mergedProducts,
          isCartDrawerOpen: false,
        }));
      }
    } catch {
      // fallback to initial state
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      const { isCartDrawerOpen: _ignored, ...persistable } = state;
      void _ignored;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(persistable));
    } catch {
      // ignore storage quota errors
    }
  }, [state, hydrated]);

  const setCartDrawerOpen = (open: boolean) => {
    setState((prev) => ({ ...prev, isCartDrawerOpen: open }));
  };

  const addToCart = (productId: string, quantity = 1) => {
    setState((prev) => {
      const product = prev.products.find((p) => p.id === productId);
      if (!product || product.stock <= 0) return prev;
      const existing = prev.cart.find((item) => item.productId === productId);
      const nextCart = existing
        ? prev.cart.map((item) =>
            item.productId === productId
              ? { ...item, quantity: Math.min(product.stock, item.quantity + quantity) }
              : item
          )
        : [...prev.cart, { productId, quantity: Math.min(product.stock, quantity) }];
      return { ...prev, cart: nextCart, isCartDrawerOpen: true };
    });
  };

  const updateCartQty = (productId: string, quantity: number) => {
    setState((prev) => {
      if (quantity <= 0) {
        return {
          ...prev,
          cart: prev.cart.filter((item) => item.productId !== productId),
        };
      }
      const product = prev.products.find((p) => p.id === productId);
      const maxQty = product ? product.stock : quantity;
      return {
        ...prev,
        cart: prev.cart.map((item) =>
          item.productId === productId
            ? { ...item, quantity: Math.min(maxQty, quantity) }
            : item
        ),
      };
    });
  };

  const removeFromCart = (productId: string) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart.filter((item) => item.productId !== productId),
    }));
  };

  const clearCart = () => {
    setState((prev) => ({ ...prev, cart: [] }));
  };

  const toggleWishlist = (productId: string) => {
    setState((prev) => {
      const exists = prev.wishlist.includes(productId);
      return {
        ...prev,
        wishlist: exists
          ? prev.wishlist.filter((id) => id !== productId)
          : [...prev.wishlist, productId],
      };
    });
  };

  const addReview = (review: Omit<Review, 'id' | 'date'>) => {
    const newReview: Review = {
      ...review,
      id: `rev-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
    };
    setState((prev) => {
      const nextReviews = [newReview, ...prev.reviews];
      const productReviews = nextReviews.filter((r) => r.productId === review.productId);
      const avg =
        productReviews.reduce((sum, r) => sum + r.rating, 0) /
        Math.max(1, productReviews.length);
      return {
        ...prev,
        reviews: nextReviews,
        products: prev.products.map((p) =>
          p.id === review.productId
            ? {
                ...p,
                rating: Number(avg.toFixed(1)),
                reviewCount: p.reviewCount + 1,
              }
            : p
        ),
      };
    });
  };

  const loginCustomer = (email: string, name?: string) => {
    setState((prev) => ({
      ...prev,
      isAuthenticated: true,
      customer: {
        ...prev.customer,
        email,
        name: name || prev.customer.name,
      },
    }));
  };

  const logoutCustomer = () => {
    setState((prev) => ({ ...prev, isAuthenticated: false }));
  };

  const updateCustomerProfile = (
    patch: Partial<Pick<Customer, 'name' | 'email' | 'phone'>>
  ) => {
    setState((prev) => ({
      ...prev,
      customer: { ...prev.customer, ...patch },
    }));
  };

  const updateEmailPreferences = (prefs: EmailNotificationPrefs) => {
    setState((prev) => ({
      ...prev,
      customer: { ...prev.customer, emailPreferences: prefs },
    }));
  };

  const addAddress = (addr: Omit<Address, 'id'>) => {
    const newAddr: Address = { ...addr, id: `addr-${Date.now()}` };
    setState((prev) => {
      const existing = addr.isDefault
        ? prev.customer.addresses.map((a) => ({ ...a, isDefault: false }))
        : prev.customer.addresses;
      return {
        ...prev,
        customer: {
          ...prev.customer,
          addresses: [...existing, newAddr],
        },
      };
    });
  };

  const updateAddress = (addr: Address) => {
    setState((prev) => ({
      ...prev,
      customer: {
        ...prev.customer,
        addresses: prev.customer.addresses.map((a) =>
          a.id === addr.id
            ? addr
            : addr.isDefault
              ? { ...a, isDefault: false }
              : a
        ),
      },
    }));
  };

  const deleteAddress = (id: string) => {
    setState((prev) => ({
      ...prev,
      customer: {
        ...prev.customer,
        addresses: prev.customer.addresses.filter((a) => a.id !== id),
      },
    }));
  };

  const setDefaultAddress = (id: string) => {
    setState((prev) => ({
      ...prev,
      customer: {
        ...prev.customer,
        addresses: prev.customer.addresses.map((a) => ({
          ...a,
          isDefault: a.id === id,
        })),
      },
    }));
  };

  const placeOrder = (payload: PlaceOrderPayload): Order => {
    const now = new Date().toISOString();
    const rand = Math.floor(8600 + Math.random() * 1300);
    const orderNumber = `MM-2026-${rand}`;
    const trackingNumber = `${payload.shippingQuote.providerId.slice(0, 3).toUpperCase()}-${payload.shippingAddress.postcode}-${rand}`;
    const paymentStatus: PaymentStatus =
      payload.paymentMethod === 'cod' ? 'cod_pending' : 'paid';

    const orderItems = state.cart
      .map((ci) => {
        const prod = state.products.find((p) => p.id === ci.productId);
        if (!prod) return null;
        return {
          productId: prod.id,
          productName: prod.name,
          unit: prod.unit,
          price: prod.price,
          quantity: ci.quantity,
          weightKg: prod.weightKg,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderNumber,
      customerId: state.customer.id,
      customerName: state.customer.name,
      customerEmail: state.customer.email,
      items: orderItems,
      shippingAddress: payload.shippingAddress,
      shippingQuote: payload.shippingQuote,
      paymentMethod: payload.paymentMethod,
      paymentDetailLabel: payload.paymentDetailLabel,
      paymentStatus,
      paymentReference:
        payload.paymentMethod === 'cod'
          ? `COD_${rand}`
          : `PAY_${payload.paymentMethod.toUpperCase()}_${Date.now().toString().slice(-6)}`,
      subtotal: payload.subtotal,
      discountAmount: payload.discountAmount,
      couponCode: payload.couponCode,
      taxAmount: payload.taxAmount,
      shippingCost: payload.shippingQuote.totalCost,
      total: payload.total,
      status: 'confirmed',
      trackingNumber,
      createdAt: now,
      updatedAt: now,
      timeline: [
        { status: 'pending', label: 'Order Placed', timestamp: now },
        {
          status: 'confirmed',
          label:
            payload.paymentMethod === 'cod'
              ? 'Confirmed (Cash on Delivery)'
              : 'Payment Verified & Confirmed',
          timestamp: now,
        },
      ],
    };

    const emailLog: EmailNotificationLog = {
      id: `em-${Date.now()}`,
      to: state.customer.email,
      subject: `Order ${orderNumber} Confirmed — Preparing Chilled Dispatch`,
      type: 'order_confirmed',
      orderNumber,
      sentAt: now,
    };

    setState((prev) => ({
      ...prev,
      orders: [newOrder, ...prev.orders],
      cart: [],
      products: prev.products.map((p) => {
        const ordered = orderItems.find((oi) => oi.productId === p.id);
        return ordered
          ? { ...p, stock: Math.max(0, p.stock - ordered.quantity) }
          : p;
      }),
      coupons: payload.couponCode
        ? prev.coupons.map((c) =>
            c.code === payload.couponCode
              ? { ...c, usageCount: c.usageCount + 1 }
              : c
          )
        : prev.coupons,
      emailLogs: prev.customer.emailPreferences.orderConfirmed
        ? [emailLog, ...prev.emailLogs]
        : prev.emailLogs,
    }));

    return newOrder;
  };

  const cancelOrder = (orderId: string, reason: string) => {
    const now = new Date().toISOString();
    setState((prev) => {
      const target = prev.orders.find((o) => o.id === orderId);
      if (!target) return prev;
      if (!['pending', 'confirmed', 'packed'].includes(target.status)) return prev;

      const wasPaidOnline = target.paymentStatus === 'paid';
      const emailLog: EmailNotificationLog = {
        id: `em-${Date.now()}`,
        to: target.customerEmail,
        subject: `Order ${target.orderNumber} Cancelled${wasPaidOnline ? ' & Refund Initiated' : ''}`,
        type: 'cancelled',
        orderNumber: target.orderNumber,
        sentAt: now,
      };

      return {
        ...prev,
        orders: prev.orders.map((o) =>
          o.id === orderId
            ? {
                ...o,
                status: 'cancelled',
                cancellationReason: reason,
                paymentStatus: wasPaidOnline ? 'refunded' : o.paymentStatus,
                refundAmount: wasPaidOnline ? o.total : undefined,
                updatedAt: now,
                timeline: [
                  ...o.timeline,
                  {
                    status: 'cancelled',
                    label: `Order Cancelled (${reason})`,
                    timestamp: now,
                  },
                ],
              }
            : o
        ),
        products: prev.products.map((p) => {
          const item = target.items.find((i) => i.productId === p.id);
          return item ? { ...p, stock: p.stock + item.quantity } : p;
        }),
        emailLogs: [emailLog, ...prev.emailLogs],
      };
    });
  };

  const upsertProduct = (product: Product) => {
    setState((prev) => {
      const exists = prev.products.some((p) => p.id === product.id);
      return {
        ...prev,
        products: exists
          ? prev.products.map((p) => (p.id === product.id ? product : p))
          : [product, ...prev.products],
      };
    });
  };

  const deleteProduct = (productId: string) => {
    setState((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p.id !== productId),
    }));
  };

  const updateProductStock = (productId: string, stock: number) => {
    setState((prev) => ({
      ...prev,
      products: prev.products.map((p) =>
        p.id === productId ? { ...p, stock: Math.max(0, stock) } : p
      ),
    }));
  };

  const upsertCategory = (category: Category) => {
    setState((prev) => {
      const exists = prev.categories.some((c) => c.id === category.id);
      return {
        ...prev,
        categories: exists
          ? prev.categories.map((c) => (c.id === category.id ? category : c))
          : [...prev.categories, category],
      };
    });
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus, note?: string) => {
    const now = new Date().toISOString();
    const labelMap: Record<OrderStatus, string> = {
      pending: 'Order Pending',
      confirmed: 'Order Confirmed',
      packed: 'Packed in Insulated Cold-Box',
      shipped: 'Dispatched with Carrier',
      out_for_delivery: 'Out for Delivery',
      delivered: 'Delivered Successfully',
      cancelled: 'Order Cancelled',
    };

    setState((prev) => {
      const target = prev.orders.find((o) => o.id === orderId);
      const nextEmailLogs = [...prev.emailLogs];
      if (target && (status === 'shipped' || status === 'delivered')) {
        nextEmailLogs.unshift({
          id: `em-${Date.now()}`,
          to: target.customerEmail,
          subject:
            status === 'shipped'
              ? `Your Order ${target.orderNumber} has shipped (${target.trackingNumber})`
              : `Delivered! Order ${target.orderNumber} arrived safely`,
          type: status,
          orderNumber: target.orderNumber,
          sentAt: now,
        });
      }

      return {
        ...prev,
        orders: prev.orders.map((o) =>
          o.id === orderId
            ? {
                ...o,
                status,
                paymentStatus:
                  status === 'delivered' && o.paymentMethod === 'cod'
                    ? 'paid'
                    : o.paymentStatus,
                updatedAt: now,
                timeline: [
                  ...o.timeline,
                  {
                    status,
                    label: labelMap[status],
                    timestamp: now,
                    note,
                  },
                ],
              }
            : o
        ),
        emailLogs: nextEmailLogs,
      };
    });
  };

  const processOrderRefund = (orderId: string, refundAmount: number) => {
    const now = new Date().toISOString();
    setState((prev) => {
      const target = prev.orders.find((o) => o.id === orderId);
      if (!target) return prev;
      const isFull = refundAmount >= target.total;
      const emailLog: EmailNotificationLog = {
        id: `em-${Date.now()}`,
        to: target.customerEmail,
        subject: `Refund of ₹${refundAmount} processed for Order ${target.orderNumber}`,
        type: 'refund',
        orderNumber: target.orderNumber,
        sentAt: now,
      };
      return {
        ...prev,
        orders: prev.orders.map((o) =>
          o.id === orderId
            ? {
                ...o,
                paymentStatus: isFull ? 'refunded' : 'partially_refunded',
                refundAmount,
                updatedAt: now,
              }
            : o
        ),
        emailLogs: [emailLog, ...prev.emailLogs],
      };
    });
  };

  const updateShippingProvider = (provider: ShippingProviderConfig) => {
    setState((prev) => ({
      ...prev,
      shippingProviders: prev.shippingProviders.map((p) =>
        p.id === provider.id ? provider : p
      ),
    }));
  };

  const upsertCoupon = (coupon: Coupon) => {
    setState((prev) => {
      const exists = prev.coupons.some((c) => c.id === coupon.id);
      return {
        ...prev,
        coupons: exists
          ? prev.coupons.map((c) => (c.id === coupon.id ? coupon : c))
          : [coupon, ...prev.coupons],
      };
    });
  };

  const deleteCoupon = (id: string) => {
    setState((prev) => ({
      ...prev,
      coupons: prev.coupons.filter((c) => c.id !== id),
    }));
  };

  const upsertTaxRule = (rule: TaxRule) => {
    setState((prev) => {
      const exists = prev.taxRules.some((t) => t.id === rule.id);
      return {
        ...prev,
        taxRules: exists
          ? prev.taxRules.map((t) => (t.id === rule.id ? rule : t))
          : [...prev.taxRules, rule],
      };
    });
  };

  const upsertBanner = (banner: Banner) => {
    setState((prev) => {
      const exists = prev.banners.some((b) => b.id === banner.id);
      return {
        ...prev,
        banners: exists
          ? prev.banners.map((b) => (b.id === banner.id ? banner : b))
          : [...prev.banners, banner],
      };
    });
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(INITIAL_STATE);
  };

  return (
    <AppContext.Provider
      value={{
        ...state,
        setCartDrawerOpen,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        toggleWishlist,
        addReview,
        loginCustomer,
        logoutCustomer,
        updateCustomerProfile,
        updateEmailPreferences,
        addAddress,
        updateAddress,
        deleteAddress,
        setDefaultAddress,
        placeOrder,
        cancelOrder,
        upsertProduct,
        deleteProduct,
        updateProductStock,
        upsertCategory,
        updateOrderStatus,
        processOrderRefund,
        updateShippingProvider,
        upsertCoupon,
        deleteCoupon,
        upsertTaxRule,
        upsertBanner,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
