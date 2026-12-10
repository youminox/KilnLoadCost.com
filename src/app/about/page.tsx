import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_EMAIL, LEGAL_LOCATION, LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us & Editorial Testing Methodology",
  description:
    "Learn how KilnLoadCost.com models electric kiln kWh consumption, allocates per-piece shelf costs, and evaluates kiln shelves, posts, stilts, and energy monitors.",
  alternates: { canonical: `${SITE_URL}/about/` },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#57534e]">
        <Link href="/" className="hover:text-[#9a3412]">Home</Link>
        <span className="mx-2">/</span>
        <span className="font-semibold text-[#1c1917]">About &amp; Methodology</span>
      </nav>

      <h1 className="font-display text-3xl font-bold text-[#1c1917] sm:text-4xl">
        About {SITE_DOMAIN} &amp; How We Evaluate Kiln Costs and Furniture
      </h1>

      <div className="prose prose-stone mt-6 max-w-none">
        <p>
          {SITE_DOMAIN} was built for independent ceramicists, home potters, and small community
          studios who want transparent, repeatable numbers for what it costs to fire an electric
          kiln and how to allocate that expense fairly across finished pieces.
        </p>

        <h2>How We Model Kiln Electricity Consumption</h2>
        <p>
          Electric kilns do not draw 100% of their nameplate wattage from start to finish. Relay
          cycling keeps power draw low during water-smoking and candling (often 15–25% duty cycle)
          before climbing to 75–95% duty cycle above 1800°F as the load approaches Cone 6 or Cone
          10. Our calculator and guides combine nameplate wattage (Volts × Amps), realistic cone
          duty cycles, preheat/soak extensions, and local utility tariffs—while encouraging potters
          to log at least one metered baseline firing with a 240V CT clamp or 120V watt meter.
        </p>

        <h2>How We Research &amp; Evaluate Studio Equipment</h2>
        <ul>
          <li>
            <strong>Thermal Mass &amp; Cone Rating:</strong> For cordierite and silicon carbide
            shelves, we evaluate thickness, weight per square inch, maximum safe cone rating, and
            resistance to mid-fire and high-fire warping.
          </li>
          <li>
            <strong>Stacking Flexibility:</strong> For posts, stilts, and tile racks, we measure
            how efficiently hardware reduces dead vertical airspace and lowers cost per fired piece.
          </li>
          <li>
            <strong>Measurement Accuracy:</strong> For energy monitors, thermocouples, and
            pyrometers, we verify voltage/amperage ratings (120V vs. 240V split-phase), probe gauge,
            and repeatability against Orton witness cones.
          </li>
          <li>
            <strong>Editorial Independence:</strong> We never publish fabricated star ratings or
            unverified claims. Product links are monetized transparently through Amazon Associates
            without influencing our engineering criteria.
          </li>
        </ul>

        <h2>Ownership &amp; Contact</h2>
        <p>
          {SITE_DOMAIN} is owned and operated by <strong>{LEGAL_OWNER}</strong>, domiciled in{" "}
          <strong>{LEGAL_LOCATION}</strong>. For editorial corrections, methodology questions, or
          studio partnerships, email{" "}
          <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>.
        </p>
      </div>
    </div>
  );
}
