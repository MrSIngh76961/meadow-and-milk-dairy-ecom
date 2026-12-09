'use client';

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { BLOG_POSTS } from '@/data/mockData';

export default function BlogDetailPage() {
  const params = useParams<{ slug: string }>();
  const post = BLOG_POSTS.find((b) => b.slug === params.slug);

  if (!post) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center space-y-4">
        <h1 className="font-display text-2xl font-bold text-white">Article not found</h1>
        <Link href="/blog" className="text-sm font-semibold text-[#d8b879] hover:underline">
          Back to Journal
        </Link>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 space-y-8">
      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#d8b879] hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Journal
      </Link>

      <div className="space-y-3">
        <span className="inline-block rounded-full border border-[#d8b879]/40 bg-[#174638] px-3 py-1 text-xs font-bold text-[#d8b879]">
          {post.category} • {post.readTime}
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
          {post.title}
        </h1>
        <p className="text-xs text-[#e9dfc9]/70">
          By {post.author} • {post.publishedAt}
        </p>
      </div>

      <div className="rounded-3xl border border-white/15 bg-[#174638]/55 p-8 space-y-5 text-base text-[#e9dfc9]/90 leading-relaxed shadow-xl">
        {post.content.map((para, idx) => (
          <p key={idx}>{para}</p>
        ))}
      </div>
    </article>
  );
}
