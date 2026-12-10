import Link from "next/link";
import { SITE_DOMAIN } from "@/lib/site";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#e7e0d8] bg-[#faf8f5]/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#9a3412] font-display text-lg font-bold text-white shadow-xs">
            KL
          </span>
          <div className="leading-tight">
            <span className="block font-display text-base font-bold text-[#1c1917]">
              {SITE_DOMAIN}
            </span>
            <span className="block text-[11px] font-medium text-[#57534e]">
              Kiln Firing &amp; Per-Piece Cost Lab
            </span>
          </div>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-6 text-sm font-semibold text-[#44403c] md:flex">
          <Link href="/calculator/" className="transition hover:text-[#9a3412]">
            Cost Calculator
          </Link>
          <Link href="/reviews/" className="transition hover:text-[#9a3412]">
            Kiln Furniture Reviews
          </Link>
          <Link href="/guides/" className="transition hover:text-[#9a3412]">
            Firing &amp; Pricing Guides
          </Link>
          <Link href="/about/" className="transition hover:text-[#9a3412]">
            Methodology
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/calculator/"
            className="rounded-xl bg-[#9a3412] px-3.5 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-[#7c2d12] sm:text-sm"
          >
            Calculate Firing
          </Link>
        </div>
      </div>

      {/* Mobile secondary nav */}
      <div className="flex items-center justify-center gap-5 border-t border-[#e7e0d8]/80 px-4 py-2 text-xs font-semibold text-[#57534e] md:hidden">
        <Link href="/calculator/" className="hover:text-[#9a3412]">Calculator</Link>
        <Link href="/reviews/" className="hover:text-[#9a3412]">Reviews</Link>
        <Link href="/guides/" className="hover:text-[#9a3412]">Guides</Link>
        <Link href="/about/" className="hover:text-[#9a3412]">About</Link>
      </div>
    </header>
  );
}
