import type { Metadata } from "next";
import Link from "next/link";
import KilnCalculator from "@/components/KilnCalculator";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import { CATALOG } from "@/lib/amazon";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kiln Firing Electricity Cost & Per-Piece Load Calculator",
  description:
    "Calculate exact pottery kiln firing electricity costs from measured kWh or rated amps, apply local utility tariffs, and split costs per mug, bowl, or commission.",
  alternates: { canonical: `${SITE_URL}/calculator/` },
};

export default function CalculatorPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#57534e]">
        <Link href="/" className="hover:text-[#9a3412]">Home</Link>
        <span className="mx-2">/</span>
        <span className="font-semibold text-[#1c1917]">Kiln Load Cost Calculator</span>
      </nav>

      <h1 className="font-display text-3xl font-bold text-[#1c1917] sm:text-4xl">
        Pottery Kiln Firing &amp; Per-Piece Load Cost Calculator
      </h1>
      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#57534e] sm:text-base">
        Use measured kWh from a 240V/120V energy monitor or estimate consumption from your kiln&apos;s
        kW rating and cone schedule. Compare Time-of-Use off-peak savings, element wear reserves,
        and per-piece firing cost between full and half loads.
      </p>

      <div className="mt-8">
        <KilnCalculator />
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-[#e7e0d8] bg-white p-6">
          <h2 className="font-display text-xl font-bold text-[#1c1917]">
            How the Per-Piece Allocation Formula Works
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#57534e]">
            Charging every item the same flat firing fee underprices wide dinner plates and tall
            vases while overcharging small espresso cups. Weighted shelf-footprint allocation assigns
            relative space units (1.0× for mugs, 1.6× for bowls, 2.2× for plates, 3.2× for tall
            vessels) so every piece carries its true share of the kiln&apos;s electricity bill and
            element wear.
          </p>
        </div>
        <div className="rounded-2xl border border-[#e7e0d8] bg-white p-6">
          <h2 className="font-display text-xl font-bold text-[#1c1917]">
            Why Measuring One Real Firing Beats Guessing
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#57534e]">
            Electric kilns cycle relays aggressively during low-temperature ramps and hold near
            85–100% duty cycle above 1800°F. Logging a single Cone 04 bisque and Cone 6 glaze firing
            with a 240V CT clamp monitor gives you an exact kWh baseline you can reuse all year.
          </p>
        </div>
      </div>

      <AmazonAffiliateBox
        product={CATALOG.SUBPANEL_240V_MONITOR}
        articleSlug="calculator"
        articleTitle="240V CT Clamp Kiln Energy Monitor"
        category="calculator"
      />
    </div>
  );
}
