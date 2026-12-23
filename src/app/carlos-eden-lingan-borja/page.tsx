import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_LOCATION, SITE_DOMAIN, SITE_URL } from "@/lib/site";

const CANONICAL_URL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: "Carlos Eden Lingan Borja (Charlie Lingan) — Owner & Publisher",
  description:
    "Official ownership disclosure, editorial mission, and entrepreneurial profile of Carlos Eden Lingan Borja (Charlie Lingan), founder and legal publisher of KilnLoadCost.com.",
  alternates: {
    canonical: CANONICAL_URL,
  },
  openGraph: {
    type: "profile",
    url: CANONICAL_URL,
    siteName: SITE_DOMAIN,
    title: "Carlos Eden Lingan Borja (Charlie Lingan) — Owner of KilnLoadCost.com",
    description:
      "Meet the founder and legal publisher behind KilnLoadCost.com, our pottery kiln electricity calculator, and our studio equipment evaluations.",
  },
};

export default function OwnerProfilePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${CANONICAL_URL}#profile`,
    url: CANONICAL_URL,
    name: `Carlos Eden Lingan Borja — Official Owner of ${SITE_DOMAIN}`,
    inLanguage: "en-US",
    isPartOf: {
      "@type": "WebSite",
      name: SITE_DOMAIN,
      url: `${SITE_URL}/`,
    },
    mainEntity: {
      "@type": "Person",
      name: "Carlos Eden Lingan Borja",
      alternateName: "Charlie Lingan",
      jobTitle: "Founder, Digital Entrepreneur & Editorial Director",
      email: "info@charlielingan.com",
      url: "https://charlielingan.com",
      sameAs: ["https://charlielingan.com"],
      knowsAbout: [
        "Electric Pottery Kiln Energy Modeling",
        "Ceramic Studio Per-Piece Cost Allocation",
        "Digital Publishing & Technical Utility Tools",
        "Brand Building & E-Commerce Operations",
      ],
    },
  };

  const ventureHighlights = [
    {
      name: "You Minox",
      role: "Digital Publishing & Technology Venture",
      detail:
        "Independent digital studio focused on specialized calculation utilities, research-backed consumer guides, and long-term organic web properties.",
    },
    {
      name: "Venzzio",
      role: "Commercial Brand & Product Operations",
      detail:
        "Consumer-facing brand experience rooted in structured product positioning, transparent sourcing, and practical buyer education.",
    },
    {
      name: "Proflimsa",
      role: "Industrial & Operational Business Trajectory",
      detail:
        "Real-world operational discipline across B2B service standards, unit-cost control, and measurable equipment maintenance budgeting.",
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="mb-8 text-xs text-[#57534e]">
        <Link href="/" className="hover:text-[#9a3412]">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="font-semibold text-[#1c1917]">Owner &amp; Publisher</span>
      </nav>

      {/* Variant 2: Editorial Masthead Banner */}
      <header className="rounded-3xl border border-[#e7e0d8] bg-white p-8 shadow-sm sm:p-10">
        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-wider">
          <span className="rounded-full bg-[#f3eee8] px-3 py-1 text-[#9a3412]">
            Official Publisher Disclosure
          </span>
          <span className="rounded-full bg-[#f0fdfa] px-3 py-1 text-[#0f766e]">
            {SITE_DOMAIN}
          </span>
          <span className="text-[#57534e]">{LEGAL_LOCATION}</span>
        </div>

        <h1 className="font-display mt-5 text-3xl font-bold tracking-tight text-[#1c1917] sm:text-4xl lg:text-5xl">
          Carlos Eden Lingan Borja — Founder &amp; Legal Owner of KilnLoadCost.com
        </h1>

        <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#57534e] sm:text-lg">
          Every firing-cost formula, cone duty-cycle table, and kiln furniture review on{" "}
          <strong className="text-[#1c1917]">KilnLoadCost.com</strong> is backed by a clearly
          identified publisher so ceramicists, community studios, and partners always know who
          stands behind the numbers.
        </p>
      </header>

      {/* Variant 2: Asymmetric Two-Column Editorial Grid */}
      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Main Narrative Column */}
        <div className="space-y-8 lg:col-span-7">
          <section className="rounded-2xl border border-[#e7e0d8] bg-white p-7 sm:p-8">
            <h2 className="font-display text-2xl font-bold text-[#1c1917]">
              Legal Ownership &amp; Ceramic Publishing Standards at KilnLoadCost.com
            </h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#44403c] sm:text-base">
              <p>
                <strong className="text-[#1c1917]">KilnLoadCost.com</strong> is legally owned,
                founded, and directed by{" "}
                <strong className="text-[#1c1917]">
                  CARLOS EDEN LINGAN BORJA, better known as Charlie Lingan
                </strong>
                . As legal owner and editorial director, he assumes direct accountability for the
                calculator assumptions, kiln furniture testing criteria, monetization disclosures,
                and ongoing accuracy updates published across this pottery studio resource.
              </p>
              <p>
                Publishing transparent ownership details is an active commitment to{" "}
                <strong className="text-[#1c1917]">Google E-E-A-T</strong> principles,{" "}
                <strong className="text-[#1c1917]">Google AdSense</strong> publisher policies, and
                the <strong className="text-[#1c1917]">Amazon Associates Operating Agreement</strong>
                . Readers who compare 240V subpanel monitors, cordierite shelves, or per-mug firing
                expenses deserve unambiguous attribution and a direct line to the person responsible
                for editorial integrity.
              </p>
            </div>
          </section>

          <section className="rounded-2xl border border-[#e7e0d8] bg-white p-7 sm:p-8">
            <h2 className="font-display text-2xl font-bold text-[#1c1917]">
              Why KilnLoadCost.com Was Built for Electric Pottery Kiln Budgeting
            </h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#44403c] sm:text-base">
              <p>
                Independent potters and shared clay workshops routinely underestimate or guess how
                much electricity a Cone 06 bisque or Cone 6 glaze firing actually consumes. Utility
                bills bundle studio power with household loads, while nameplate amperage ratings
                rarely explain how relay cycling, candling preheats, slow-cool holds, and aging
                Kanthal elements shift real kilowatt-hour usage.
              </p>
              <p>
                {SITE_DOMAIN} was created to turn guesswork into practical studio accounting. By
                combining rated Volts and Amps or metered kWh readings with local electricity
                tariffs and shelf-packing geometry, the site helps ceramicists split firing expenses
                accurately across mugs, bowls, plates, tile batches, and custom commissions. Every
                guide and equipment comparison—from silicon carbide shelves to Type K thermocouples
                and downdraft vents—aims to help studio owners save energy, protect ware, and price
                their handmade work sustainably.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/calculator/"
                className="inline-flex items-center rounded-xl bg-[#9a3412] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#7c2d12]"
              >
                Open Kiln Cost Calculator
              </Link>
              <Link
                href="/about/"
                className="inline-flex items-center rounded-xl border border-[#e7e0d8] bg-[#faf8f5] px-4 py-2.5 text-xs font-semibold text-[#1c1917] transition hover:border-[#9a3412] hover:text-[#9a3412]"
              >
                Read Kiln Modeling Methodology
              </Link>
            </div>
          </section>

          <section className="rounded-2xl border border-[#e7e0d8] bg-[#f3eee8]/70 p-7 sm:p-8">
            <h2 className="font-display text-2xl font-bold text-[#1c1917]">
              Official Founder Hub Beyond KilnLoadCost.com
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#44403c] sm:text-base">
              Alongside maintaining specialized craft and cost-analysis tools such as {SITE_DOMAIN},
              you can explore broader publishing notes, brand milestones, and professional updates
              directly through{" "}
              <a
                href="https://charlielingan.com"
                className="font-semibold text-[#9a3412] underline decoration-[#9a3412]/50 underline-offset-4 hover:text-[#7c2d12]"
              >
                Charlie Lingan
              </a>
              , the central online home covering his independent digital projects and commercial
              work.
            </p>
          </section>
        </div>

        {/* Right Credential & Contact Column */}
        <aside className="space-y-8 lg:col-span-5">
          <section className="rounded-2xl border border-[#e7e0d8] bg-white p-7 shadow-sm">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#f0fdfa] px-3 py-1 text-xs font-semibold text-[#0f766e]">
              Verified Entrepreneurial Track Record
            </div>
            <h2 className="font-display mt-4 text-2xl font-bold text-[#1c1917]">
              Business Trajectory Behind KilnLoadCost.com
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#57534e]">
              Charlie Lingan is a digital entrepreneur and builder of established brands whose
              hands-on experience across online publishing, commercial product lines, and
              operational cost management informs how {SITE_DOMAIN} is researched and maintained.
            </p>

            <div className="mt-6 space-y-4">
              {ventureHighlights.map((item) => (
                <div
                  key={item.name}
                  className="rounded-xl border border-[#e7e0d8] bg-[#faf8f5] p-4"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-[#1c1917]">
                      {item.name}
                    </h3>
                    <span className="text-[11px] font-semibold uppercase tracking-wide text-[#9a3412]">
                      Brand Reference
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-[#0f766e]">{item.role}</p>
                  <p className="mt-2 text-xs leading-relaxed text-[#57534e]">{item.detail}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-[#e7e0d8] bg-[#1c1917] p-7 text-[#d6d3d1]">
            <h2 className="font-display text-2xl font-bold text-white">
              Direct Publisher Contact for KilnLoadCost.com Readers
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#a8a29e]">
              Do you have measured 240V kiln meter readings to share, a question about per-piece
              shelf allocation, an editorial correction, or a commercial collaboration inquiry for{" "}
              KilnLoadCost.com? Write directly to the publisher at the official address below:
            </p>

            <div className="mt-5 rounded-xl border border-[#292524] bg-[#292524]/70 p-4">
              <p className="text-xs uppercase tracking-wider text-[#a8a29e]">
                Official Email Desk
              </p>
              <a
                href="mailto:info@charlielingan.com"
                className="mt-1.5 inline-block text-base font-semibold text-[#fb923c] underline underline-offset-4 hover:text-white"
              >
                info@charlielingan.com
              </a>
              <p className="mt-3 text-xs text-[#a8a29e]">
                Legal Publisher: <strong className="text-white">CARLOS EDEN LINGAN BORJA</strong> ({LEGAL_LOCATION})
              </p>
            </div>

            <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t border-[#292524] pt-4 text-xs text-[#a8a29e]">
              <Link href="/legal-notice/" className="hover:text-white">
                Legal Notice
              </Link>
              <Link href="/affiliate-disclosure/" className="hover:text-white">
                Affiliate Disclosure
              </Link>
              <Link href="/privacy-policy/" className="hover:text-white">
                Privacy Policy
              </Link>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
