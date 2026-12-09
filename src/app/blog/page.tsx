import type { Metadata } from 'next';
import Link from 'next/link';
import { BLOG_POSTS } from '@/data/mockData';

export const metadata: Metadata = {
  title: 'Dairy Journal & Recipes',
  description: 'A2 dairy nutrition articles, Vedic bilona ghee craft, and artisan cheese pairing recipes.',
};

const BLOG_IMAGES = [
  '/images/dairy-yogurt.jpg',
  '/images/dairy-cheese.jpg',
  '/images/dairy-milk.jpg',
];

export default function BlogListingPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 space-y-10">
      <div className="border-b border-white/10 pb-5">
        <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#d8b879]">
          Meadow &amp; Milk Journal
        </span>
        <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-white">
          Dairy Recipes, Nutrition &amp; Farm Craft
        </h1>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {BLOG_POSTS.map((post, idx) => (
          <Link
            key={post.id}
            href={`/blog/${post.slug}`}
            className="group overflow-hidden rounded-3xl border border-white/15 bg-[#174638]/55 hover:bg-[#174638] hover:border-[#d8b879] transition shadow-xl flex flex-col justify-between"
          >
            <div>
              <div className="h-44 overflow-hidden">
                <img
                  src={BLOG_IMAGES[idx] || '/images/dairy-milk.jpg'}
                  alt={post.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6 space-y-2.5">
                <div className="flex items-center justify-between text-[11px] font-semibold text-[#d8b879]">
                  <span>{post.category}</span>
                  <span className="text-[#e9dfc9]/65">{post.readTime}</span>
                </div>
                <h2 className="font-display text-lg font-bold text-white group-hover:text-[#d8b879] transition">
                  {post.title}
                </h2>
                <p className="text-xs text-[#e9dfc9]/80 leading-relaxed">{post.excerpt}</p>
              </div>
            </div>
            <p className="px-6 pb-5 text-[11px] text-[#e9dfc9]/60">By {post.author}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
