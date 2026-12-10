import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
      <p className="text-xs font-bold uppercase tracking-wider text-[#9a3412]">404 · Page Not Found</p>
      <h1 className="mt-2 font-display text-3xl font-bold text-[#1c1917] sm:text-4xl">
        We couldn&apos;t find that firing guide.
      </h1>
      <p className="mt-3 text-sm text-[#57534e]">
        Try our interactive kiln firing electricity calculator or browse our studio equipment reviews.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-xl bg-[#9a3412] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#7c2d12]"
        >
          Back to Home
        </Link>
        <Link
          href="/calculator/"
          className="rounded-xl border border-[#e7e0d8] bg-white px-5 py-2.5 text-sm font-bold text-[#1c1917] hover:bg-[#faf8f5]"
        >
          Open Calculator
        </Link>
      </div>
    </div>
  );
}
