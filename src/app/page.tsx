'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  FlaskConical,
  Leaf,
  Mail,
  Package,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Snowflake,
  Star,
  Truck,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { BLOG_POSTS } from '@/data/mockData';
import { HomeProductCard } from '@/components/HomeProductCard';

const CATEGORY_SHOWCASE = [
  {
    slug: 'milk',
    title: 'Milk & Cream',
    subtitle: 'Fresh A2 Milk, Cream & More',
    image: '/images/dairy-milk.jpg',
  },
  {
    slug: 'cheese',
    title: 'Artisan Cheese',
    subtitle: 'Cheddar, Mozzarella, Gouda',
    image: '/images/dairy-cheese.jpg',
  },
  {
    slug: 'butter',
    title: 'Cultured Butter',
    subtitle: 'Traditional & Unsalted',
    image: '/images/dairy-butter.jpg',
  },
  {
    slug: 'yogurt',
    title: 'Yogurt & Kefir',
    subtitle: 'Probiotic & Gut Friendly',
    image: '/images/dairy-yogurt.jpg',
  },
  {
    slug: 'ghee',
    title: 'Bilona Ghee',
    subtitle: 'Pure & Aromatic',
    image:
      'https://images.unsplash.com/photo-1628088062854-d1870b4553da?auto=format&fit=crop&w=900&q=80',
  },
];

const TESTIMONIALS = [
  {
    quote:
      '"The milk is so fresh and creamy, it feels just like farm milk! Our morning chai and curd taste completely different."',
    author: 'Priya Sharma',
    location: 'Chandigarh',
    initials: 'PS',
  },
  {
    quote:
      '"Excellent quality cheese and cultured butter. Truly premium artisan products delivered chilled right on time."',
    author: 'Amit Verma',
    location: 'Pune',
    initials: 'AV',
  },
  {
    quote:
      '"Fast delivery and great cold-chain packaging. My go-to for pure A2 dairy and Vedic bilona ghee now!"',
    author: 'Neha Kapoor',
    location: 'Mumbai',
    initials: 'NK',
  },
];

const BLOG_IMAGES = [
  '/images/dairy-yogurt.jpg',
  '/images/dairy-cheese.jpg',
  '/images/dairy-milk.jpg',
];

const VIEWPORT_CFG = { once: true, amount: 0.15 } as const;

export default function HomePage() {
  const { products, banners } = useApp();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const heroBanner =
    banners.find((b) => b.position === 'hero' && b.active) ?? banners[0];

  const bestSellers = products.filter((p) => p.isActive && p.featured).slice(0, 4);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <div className="bg-[#102d24] text-white overflow-x-hidden">
      {/* 3. Hero Section — Full-Bleed Home Hero Image */}
      <section className="relative overflow-hidden border-b border-white/10">
        <motion.img
          initial={{ scale: 1.06 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
          src="/images/home%20hero.png"
          alt="Pure, Natural & Farm Fresh Dairy"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#101c18]/92 via-[#102d24]/60 to-transparent" />

        <div className="relative mx-auto max-w-7xl px-4 py-20 md:py-28 lg:py-36">
          <div className="max-w-xl space-y-6">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#d8b879]/45 bg-[#101c18]/65 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.22em] text-[#d8b879] backdrop-blur-xs transition hover:border-[#d8b879] hover:shadow-[0_0_20px_rgba(216,184,121,0.35)]"
            >
              <Snowflake className="h-3.5 w-3.5" />
              {heroBanner?.badge || 'FARM FRESH DAIRY'}
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="font-display text-4xl font-bold leading-[1.08] text-white sm:text-5xl lg:text-6xl transition-colors duration-300 hover:text-[#e9dfc9]"
            >
              Pure, Natural &amp; <br />
              Farm Fresh Dairy
              <Leaf className="ml-2 inline-block h-7 w-7 text-[#d8b879] align-top transition-transform duration-300 hover:rotate-12 hover:scale-110" />
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="max-w-lg text-sm sm:text-base text-[#e9dfc9] leading-relaxed"
            >
              {heroBanner?.subtitle ||
                'A2 milk, handcrafted cheeses, cultured butter and more — delivered fresh to your home.'}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.96 }}>
                <Link
                  href="/shop"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#d8b879] px-7 py-3.5 text-sm font-bold text-[#101c18] hover:bg-[#e9dfc9] transition-all duration-300 shadow-xl hover:shadow-[0_0_28px_rgba(216,184,121,0.5)]"
                >
                  <span>Shop Fresh Dairy</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </motion.div>

              <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.96 }}>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full border border-[#e9dfc9]/35 bg-[#101c18]/60 px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#174638] hover:border-[#d8b879] hover:text-[#d8b879] transition-all duration-300 backdrop-blur-xs hover:shadow-[0_0_22px_rgba(216,184,121,0.25)]"
                >
                  Our Farm Story
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* 4. Trust Indicators Bar */}
        <div className="relative border-t border-white/10 bg-[#101c18]/85 backdrop-blur-md">
          <div className="mx-auto grid max-w-7xl gap-4 px-4 py-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Leaf, title: '100% Natural', sub: 'No Preservatives' },
              { icon: Snowflake, title: 'Cold-Chain Delivery', sub: 'Farm Fresh at Your Doorstep' },
              { icon: ShieldCheck, title: 'Quality Assured', sub: 'Lab Tested & Hygienic' },
              { icon: Truck, title: 'Fast & Reliable', sub: 'On-Time Delivery' },
            ].map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CFG}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                whileHover={{ y: -3, scale: 1.02 }}
                className="group flex items-center gap-3.5 rounded-2xl border border-transparent p-2.5 transition-all duration-300 hover:border-[#d8b879]/35 hover:bg-[#174638]/75 hover:shadow-[0_0_20px_rgba(216,184,121,0.16)]"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#d8b879]/45 bg-[#174638] text-[#d8b879] transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-[#d8b879] group-hover:text-[#101c18] group-hover:shadow-[0_0_16px_rgba(216,184,121,0.45)]">
                  <item.icon className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white transition-colors group-hover:text-[#d8b879]">
                    {item.title}
                  </p>
                  <p className="text-xs text-[#e9dfc9]/75 transition-colors group-hover:text-white">
                    {item.sub}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Shop by Dairy Category */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CFG}
          transition={{ duration: 0.45 }}
          className="flex flex-wrap items-end justify-between gap-4 mb-8"
        >
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#d8b879]">
              Explore Our Range
            </span>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-white transition-colors hover:text-[#d8b879]">
              Shop by Dairy Category
            </h2>
          </div>
          <Link
            href="/shop"
            className="group inline-flex items-center gap-1.5 rounded-full border border-[#d8b879]/30 bg-[#174638]/50 px-4 py-2 text-xs font-semibold text-[#d8b879] hover:bg-[#d8b879] hover:text-[#101c18] transition-all duration-300"
          >
            <span>View All Categories</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {CATEGORY_SHOWCASE.map((cat, idx) => (
            <motion.div
              key={cat.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CFG}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              whileHover={{ y: -8 }}
            >
              <Link
                href={`/category/${cat.slug}`}
                className="group relative block h-56 overflow-hidden rounded-3xl border border-white/15 shadow-xl transition-all duration-300 hover:border-[#d8b879] hover:shadow-[0_0_28px_rgba(216,184,121,0.28)]"
              >
                <img
                  src={cat.image}
                  alt={cat.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101c18] via-[#101c18]/35 to-transparent transition-colors duration-300 group-hover:from-[#174638] group-hover:via-[#174638]/40" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 transition-colors duration-300">
                  <div>
                    <h3 className="font-display text-lg font-bold text-white transition-colors group-hover:text-[#d8b879]">
                      {cat.title}
                    </h3>
                    <p className="text-[11px] text-[#e9dfc9]/85 transition-colors group-hover:text-white">
                      {cat.subtitle}
                    </p>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#d8b879] text-[#101c18] transition-all duration-300 group-hover:scale-110 group-hover:translate-x-1 group-hover:bg-white">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 6. Farmstead Best Sellers */}
      <section className="mx-auto max-w-7xl px-4 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CFG}
          transition={{ duration: 0.45 }}
          className="flex flex-wrap items-end justify-between gap-4 mb-8"
        >
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#d8b879]">
              Our Best Picks
            </span>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-white transition-colors hover:text-[#d8b879]">
              Farmstead Best Sellers
            </h2>
          </div>
          <Link
            href="/best-sellers"
            className="group inline-flex items-center gap-1.5 rounded-full border border-[#d8b879]/30 bg-[#174638]/50 px-4 py-2 text-xs font-semibold text-[#d8b879] hover:bg-[#d8b879] hover:text-[#101c18] transition-all duration-300"
          >
            <span>View All Best Sellers</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {bestSellers.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CFG}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
            >
              <HomeProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* 7. Brand Story Banner — From Our Pastures to Your Table */}
      <section className="relative overflow-hidden border-y border-white/10">
        <motion.img
          initial={{ scale: 1.05 }}
          whileInView={{ scale: 1 }}
          viewport={VIEWPORT_CFG}
          transition={{ duration: 1.2 }}
          src="/images/pasture-cow.jpg"
          alt="Our dairy farm pastures"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-left"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#101c18]/25 via-[#102d24]/90 to-[#101c18]/95" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-20 md:grid-cols-12">
          <div className="hidden md:block md:col-span-4" />

          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_CFG}
            transition={{ duration: 0.55 }}
            className="md:col-span-5 space-y-5"
          >
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#d8b879]">
              Our Farm, Our Promise
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight transition-colors hover:text-[#e9dfc9]">
              From Our Pastures <br /> to Your Table
            </h2>
            <p className="text-xs sm:text-sm text-[#e9dfc9]/90 leading-relaxed">
              We produce milk and dairy with care, using ethical farming, natural feed and
              traditional methods to bring you purity, freshness and authentic taste.
            </p>
            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="inline-block"
            >
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 rounded-full bg-[#d8b879] px-7 py-3 text-xs font-bold text-[#101c18] hover:bg-[#e9dfc9] transition-all duration-300 shadow-lg hover:shadow-[0_0_24px_rgba(216,184,121,0.45)]"
              >
                <span>Read Our Farm Story</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </motion.div>

          <div className="md:col-span-3 space-y-3.5">
            {[
              { icon: Leaf, title: 'Ethical Farming', sub: 'Happy & healthy cows' },
              { icon: FlaskConical, title: 'No Additives', sub: 'Only natural ingredients' },
              { icon: Award, title: 'Premium Quality', sub: 'Hygienic & lab tested' },
            ].map((val, idx) => (
              <motion.div
                key={val.title}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={VIEWPORT_CFG}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                whileHover={{ x: 6, scale: 1.02 }}
                className="group flex items-center gap-3.5 rounded-2xl border border-white/10 bg-[#101c18]/55 p-3 backdrop-blur-xs transition-all duration-300 hover:border-[#d8b879]/60 hover:bg-[#174638]/85 hover:shadow-[0_0_20px_rgba(216,184,121,0.2)]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#d8b879]/50 bg-[#174638] text-[#d8b879] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#d8b879] group-hover:text-[#101c18]">
                  <val.icon className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white transition-colors group-hover:text-[#d8b879]">
                    {val.title}
                  </p>
                  <p className="text-xs text-[#e9dfc9]/75 transition-colors group-hover:text-white">
                    {val.sub}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. How Ordering Works */}
      <section className="mx-auto max-w-7xl px-4 py-16 border-b border-white/10">
        <div className="grid gap-8 lg:grid-cols-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_CFG}
            transition={{ duration: 0.45 }}
            className="lg:col-span-3"
          >
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#d8b879]">
              Simple &amp; Convenient
            </span>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white transition-colors hover:text-[#d8b879]">
              How Ordering Works
            </h2>
          </motion.div>

          <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            {[
              { icon: ShoppingCart, title: 'Browse', sub: 'Explore fresh dairy products' },
              { icon: ShoppingBag, title: 'Order', sub: 'Add to cart & checkout' },
              { icon: Package, title: 'Packed', sub: 'Hygienic & temperature-safe' },
              { icon: Truck, title: 'Delivered', sub: 'Fresh to your doorstep' },
            ].map((step, idx) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CFG}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                whileHover={{ y: -6, scale: 1.03 }}
                className="group flex flex-col items-center space-y-2.5 rounded-3xl border border-white/10 bg-[#174638]/35 p-5 transition-all duration-300 hover:border-[#d8b879]/60 hover:bg-[#174638] hover:shadow-[0_0_24px_rgba(216,184,121,0.22)]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#d8b879]/40 bg-[#101c18] text-[#d8b879] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#d8b879] group-hover:text-[#101c18] group-hover:shadow-[0_0_20px_rgba(216,184,121,0.45)]">
                  <step.icon className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-bold text-white transition-colors group-hover:text-[#d8b879]">
                  {step.title}
                </h3>
                <p className="text-[11px] text-[#e9dfc9]/75 transition-colors group-hover:text-white">
                  {step.sub}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Customer Testimonials */}
      <section className="relative overflow-hidden border-b border-white/10">
        <img
          src="/images/dairy-milk.jpg"
          alt="Fresh dairy background"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#101c18]/80 via-[#102d24]/30 to-transparent" />

        <div className="relative mx-auto max-w-7xl px-4 py-16 grid gap-8 lg:grid-cols-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_CFG}
            transition={{ duration: 0.45 }}
            className="lg:col-span-3 space-y-3"
          >
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#d8b879]">
              Loved By Our Customers
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              What Our Customers Say
            </h2>
            <div className="flex gap-2 pt-1">
              <motion.button
                whileHover={{ scale: 1.12 }}
                whileTap={{ scale: 0.92 }}
                onClick={() =>
                  setActiveTestimonial((i) => (i === 0 ? TESTIMONIALS.length - 1 : i - 1))
                }
                aria-label="Previous review"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-[#101c18]/70 text-white hover:border-[#d8b879] hover:text-[#d8b879] transition"
              >
                <ArrowLeft className="h-4 w-4" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.12 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => setActiveTestimonial((i) => (i + 1) % TESTIMONIALS.length)}
                aria-label="Next review"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#d8b879] text-[#101c18] hover:bg-[#e9dfc9] transition shadow-md"
              >
                <ArrowRight className="h-4 w-4" />
              </motion.button>
            </div>
          </motion.div>

          <div className="lg:col-span-9 grid gap-4 md:grid-cols-3">
            {TESTIMONIALS.map((t, idx) => (
              <motion.div
                key={t.author}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CFG}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className={`group rounded-2xl border p-5 space-y-3 backdrop-blur-md shadow-xl transition-all duration-300 hover:bg-[#174638] hover:border-[#d8b879] hover:shadow-[0_0_26px_rgba(216,184,121,0.28)] ${
                  idx === activeTestimonial
                    ? 'border-[#d8b879]/80 bg-[#102d24]/85'
                    : 'border-white/15 bg-[#101c18]/75'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#d8b879] text-xs font-bold text-[#101c18] transition-transform duration-300 group-hover:scale-110 group-hover:bg-white">
                    {t.initials}
                  </div>
                  <p className="text-xs text-[#e9dfc9] leading-relaxed transition-colors group-hover:text-white">
                    {t.quote}
                  </p>
                </div>
                <div className="pl-13">
                  <p className="text-xs font-semibold text-white transition-colors group-hover:text-[#d8b879]">
                    — {t.author} <span className="font-normal opacity-75">({t.location})</span>
                  </p>
                  <div className="mt-1 flex gap-0.5 text-[#d8b879]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3 w-3 fill-current" />
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Dairy Journal — Recipes, Tips & More */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CFG}
          transition={{ duration: 0.45 }}
          className="flex flex-wrap items-end justify-between gap-4 mb-8"
        >
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#d8b879]">
              Dairy Journal
            </span>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-white transition-colors hover:text-[#d8b879]">
              Recipes, Tips &amp; More
            </h2>
          </div>
          <Link
            href="/blog"
            className="group inline-flex items-center gap-1.5 rounded-full border border-[#d8b879]/30 bg-[#174638]/50 px-4 py-2 text-xs font-semibold text-[#d8b879] hover:bg-[#d8b879] hover:text-[#101c18] transition-all duration-300"
          >
            <span>View All Articles</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-3">
          {BLOG_POSTS.map((post, idx) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CFG}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              whileHover={{ y: -6 }}
            >
              <Link
                href={`/blog/${post.slug}`}
                className="group flex overflow-hidden rounded-2xl border border-white/15 bg-[#174638]/55 hover:bg-[#101c18] hover:border-[#d8b879] transition-all duration-300 shadow-lg hover:shadow-[0_0_26px_rgba(216,184,121,0.22)]"
              >
                <div className="h-36 w-28 sm:w-32 shrink-0 overflow-hidden">
                  <img
                    src={BLOG_IMAGES[idx] || '/images/dairy-milk.jpg'}
                    alt={post.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="flex flex-col justify-between p-4">
                  <div className="space-y-1.5">
                    <span className="inline-block rounded-full bg-[#101c18]/75 px-2.5 py-0.5 text-[10px] font-semibold text-[#d8b879] transition-colors group-hover:bg-[#d8b879] group-hover:text-[#101c18]">
                      {post.category.split(' ')[0]}
                    </span>
                    <h3 className="font-display text-sm font-bold text-white group-hover:text-[#d8b879] transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                  </div>
                  <p className="text-[10px] text-[#e9dfc9]/70 transition-colors group-hover:text-white">
                    {post.publishedAt} • {post.readTime}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 11. Newsletter Floating Card */}
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CFG}
          transition={{ duration: 0.5 }}
          whileHover={{ scale: 1.01 }}
          className="group relative overflow-hidden rounded-3xl border border-white/15 p-6 sm:p-10 shadow-2xl transition-all duration-300 hover:border-[#d8b879]/60 hover:shadow-[0_0_32px_rgba(216,184,121,0.22)]"
        >
          <img
            src="/images/dairy-butter.jpg"
            alt="Sunlit farmstead butter background"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#101c18]/88 via-[#102d24]/50 to-transparent" />

          <div className="relative flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#d8b879]/50 bg-[#101c18]/80 text-[#d8b879] backdrop-blur-xs transition-all duration-300 group-hover:scale-110 group-hover:bg-[#d8b879] group-hover:text-[#101c18]">
                <Mail className="h-6 w-6" />
              </div>
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-white transition-colors group-hover:text-[#d8b879]">
                  Get Fresh Updates &amp; Exclusive Offers
                </h2>
                <p className="text-xs text-[#e9dfc9] mt-0.5">
                  Be the first to know about new products, seasonal offers and healthy dairy tips.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubscribe} className="flex w-full lg:w-auto max-w-md gap-2">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 rounded-xl bg-white px-4 py-3 text-xs text-[#101c18] outline-none placeholder:text-neutral-400 shadow-sm focus:ring-2 focus:ring-[#d8b879]"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#d8b879] px-6 py-3 text-xs font-bold text-[#101c18] hover:bg-[#e9dfc9] transition-all shadow-sm hover:shadow-[0_0_20px_rgba(216,184,121,0.45)] shrink-0"
              >
                <span>Subscribe</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </motion.button>
            </form>
          </div>
        </motion.div>
        {subscribed && (
          <p className="mt-3 flex items-center justify-center gap-1.5 text-xs font-semibold text-emerald-300">
            <CheckCircle2 className="h-4 w-4" /> Subscribed! Use code FRESH15 for 15% off.
          </p>
        )}
      </section>
    </div>
  );
}
