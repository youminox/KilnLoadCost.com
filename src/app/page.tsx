import Link from "next/link";
import KilnCalculator from "@/components/KilnCalculator";
import SplitHeading from "@/components/SplitHeading";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import { CATALOG } from "@/lib/amazon";
import { getArticlesSummary } from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_TAGLINE, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function HomePage() {
  const featuredTransactional = getArticlesSummary(9, "transactional");
  const featuredInformational = getArticlesSummary(9, "informational");
  const transactionalClusters = CLUSTERS.filter((c) => c.type === "transactional");
  const informationalClusters = CLUSTERS.filter((c) => c.type === "informational");

  const webSiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_DOMAIN,
    url: `${SITE_URL}/`,
    description: SITE_TAGLINE,
  };

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_DOMAIN,
    url: `${SITE_URL}/`,
    email: "info@charlielingan.com",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([webSiteSchema, orgSchema]),
        }}
      />

      {/* Hero + Calculator */}
      <section className="mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-6 sm:pt-14">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#e7e0d8] bg-white px-3.5 py-1 text-xs font-bold text-[#9a3412] shadow-2xs">
            Built for Ceramicists &amp; Small Pottery Studios
          </span>
          <SplitHeading
            text="Know Exactly What Every Kiln Firing Costs Per Piece."
            as="h1"
            className="mt-4 font-display text-4xl font-bold leading-tight text-[#1c1917] sm:text-5xl"
          />
          <p className="mt-4 text-base leading-relaxed text-[#57534e] sm:text-lg">
            Enter your measured kWh or estimate a bisque, Cone 6, or Cone 10 firing from kiln amperage.
            Apply your local electricity tariff, allocate shelf space across mugs, bowls, plates, and
            vases, and budget ceramic commissions with real numbers.
          </p>
        </div>

        <div className="mt-8" data-reveal>
          <KilnCalculator />
        </div>
      </section>

      {/* Featured Transactional Reviews WITH Real WebP Photos (< 100 KB) */}
      <section className="border-y border-[#e7e0d8] bg-white py-14" data-reveal>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#0f766e]">
                Studio-Tested Equipment Comparisons
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold text-[#1c1917] sm:text-3xl">
                Kiln Shelves, Posts, Stilts &amp; Energy Monitors
              </h2>
            </div>
            <Link
              href="/reviews/"
              className="text-sm font-bold text-[#9a3412] hover:underline"
            >
              Browse All 50 Equipment Comparisons →
            </Link>
          </div>

          <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredTransactional.map((art) => (
              <Link
                key={art.slug}
                href={`/${art.slug}/`}
                className="group overflow-hidden rounded-2xl border border-[#e7e0d8] bg-[#faf8f5] transition hover:border-[#9a3412]/40 hover:shadow-md"
              >
                {art.featuredImage && (
                  <div className="aspect-[3/2] w-full overflow-hidden bg-[#f3eee8]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={art.featuredImage}
                      alt={art.imageAlt || art.title}
                      width={art.imageWidth || 768}
                      height={art.imageHeight || 512}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                )}
                <div className="p-5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0f766e]">
                    Equipment Comparison
                  </span>
                  <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-[#1c1917] group-hover:text-[#9a3412]">
                    {art.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#57534e]">
                    {art.metaDescription}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Silo Hubs Directory (Guaranteed <= 2 clicks to every single article) */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6" data-reveal>
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-[#9a3412]">
            Complete Studio Knowledge Base
          </span>
          <h2 className="mt-1 font-display text-2xl font-bold text-[#1c1917] sm:text-3xl">
            Explore All 13 Kiln Cost &amp; Studio Equipment Hubs
          </h2>
          <p className="mt-2 text-sm text-[#57534e]">
            Every firing cost breakdown, tariff worksheet, shelf-packing matrix, and kiln furniture
            comparison is organized cleanly by studio workflow.
          </p>
        </div>

        <h3 className="mt-8 text-xs font-bold uppercase tracking-wider text-[#0f766e]">
          Commercial Equipment Hubs (50 Buyer&apos;s Guides)
        </h3>
        <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {transactionalClusters.map((c) => (
            <Link
              key={c.id}
              href={`/category/${c.id}/`}
              className="rounded-2xl border border-[#e7e0d8] bg-white p-5 transition hover:border-[#9a3412]/50 hover:shadow-sm"
            >
              <p className="font-display text-base font-bold text-[#1c1917]">{c.name}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#57534e]">{c.description}</p>
            </Link>
          ))}
        </div>

        <h3 className="mt-10 text-xs font-bold uppercase tracking-wider text-[#9a3412]">
          Firing Cost, Logging &amp; Commission Pricing Hubs (1,500 Guides)
        </h3>
        <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {informationalClusters.map((c) => (
            <Link
              key={c.id}
              href={`/category/${c.id}/`}
              className="rounded-2xl border border-[#e7e0d8] bg-white p-5 transition hover:border-[#9a3412]/50 hover:shadow-sm"
            >
              <p className="font-display text-base font-bold text-[#1c1917]">{c.shortName}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#57534e]">{c.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Informational Guides (Text-only, zero broken images) */}
      <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6" data-reveal>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#9a3412]">
              Practical Studio Guides
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#1c1917]">
              Firing Logs, kWh Formulas &amp; Commission Budgeting
            </h2>
          </div>
          <Link href="/guides/" className="text-sm font-bold text-[#9a3412] hover:underline">
            View All Informational Guides →
          </Link>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featuredInformational.map((art) => (
            <Link
              key={art.slug}
              href={`/${art.slug}/`}
              className="rounded-2xl border border-[#e7e0d8] bg-white p-5 transition hover:border-[#0f766e]/50 hover:shadow-sm"
            >
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#0f766e]">
                {art.readTime}
              </span>
              <h3 className="mt-1.5 font-display text-base font-bold leading-snug text-[#1c1917]">
                {art.title}
              </h3>
              <p className="mt-2 line-clamp-2 text-xs text-[#57534e]">{art.metaDescription}</p>
            </Link>
          ))}
        </div>

        <div className="mt-10">
          <AmazonAffiliateBox
            product={CATALOG.SUBPANEL_240V_MONITOR}
            articleSlug="home"
            articleTitle="KilnLoadCost Home Energy Monitor Pick"
            category="home"
          />
        </div>
      </section>
    </>
  );
}
