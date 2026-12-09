import Link from 'next/link';

export default function NotFoundPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center space-y-5">
      <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#d8b879]">
        404 • Page Not Found
      </span>
      <h1 className="font-display text-4xl font-bold text-white">
        Looks like this milk bottle wandered off the pasture.
      </h1>
      <p className="text-sm text-[#e9dfc9]/75">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <div className="flex justify-center gap-3 pt-2">
        <Link
          href="/"
          className="rounded-full bg-[#d8b879] px-7 py-3 text-sm font-bold text-[#101c18]"
        >
          Go Home
        </Link>
        <Link
          href="/shop"
          className="rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
        >
          Browse Dairy Shop
        </Link>
      </div>
    </div>
  );
}
