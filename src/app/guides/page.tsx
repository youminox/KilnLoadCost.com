import type { Metadata } from "next";
import Link from "next/link";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import { CATALOG } from "@/lib/amazon";
import { getArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Pottery Kiln Firing Cost, Logging & Commission Pricing Guides",
  description:
    "Browse 1,500 practical guides on electric kiln kWh consumption, cone schedules, shelf density, firing logs, utility tariffs, and ceramic commission pricing.",
  alternates: { canonical: `${SITE_URL}/guides/` },
};

export default function GuidesHubPage() {
  const infoClusters = CLUSTERS.filter((c) => c.type === "informational");

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#57534e]">
        <Link href="/" className="hover:text-[#9a3412]">Home</Link>
        <span className="mx-2">/</span>
        <span className="font-semibold text-[#1c1917]">Firing &amp; Pricing Guides</span>
      </nav>

      <h1 className="font-display text-3xl font-bold text-[#1c1917] sm:text-4xl">
        Pottery Kiln Firing Cost, Logging &amp; Commission Guides
      </h1>
      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#57534e] sm:text-base">
        Explore all 8 technical topic hubs covering kiln kWh calculations by voltage and size,
        cone schedules, per-piece load allocation, firing journals, Time-of-Use tariffs, and small
        studio production batching.
      </p>

      <AmazonAffiliateBox
        product={CATALOG.ORTON_WITNESS_CONES}
        articleSlug="guides"
        articleTitle="Orton Self-Supporting Witness Cones"
        category="guides"
      />

      <div className="mt-8 space-y-10">
        {infoClusters.map((c) => {
          const items = getArticlesByCluster(c.id);
          return (
            <section
              key={c.id}
              className="rounded-3xl border border-[#e7e0d8] bg-white p-6 sm:p-7"
            >
              <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#e7e0d8] pb-4">
                <div>
                  <h2 className="font-display text-xl font-bold text-[#1c1917] sm:text-2xl">
                    {c.name} ({items.length})
                  </h2>
                  <p className="mt-1 text-xs text-[#57534e]">{c.description}</p>
                </div>
                <Link
                  href={`/category/${c.id}/`}
                  className="rounded-xl bg-[#faf8f5] px-3.5 py-2 text-xs font-bold text-[#9a3412] transition hover:bg-[#fff7ed]"
                >
                  Open All {items.length} Guides →
                </Link>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {items.slice(0, 6).map((art) => (
                  <Link
                    key={art.slug}
                    href={`/${art.slug}/`}
                    className="rounded-xl border border-[#e7e0d8] p-3.5 transition hover:border-[#9a3412]/40 hover:bg-[#faf8f5]"
                  >
                    <p className="text-sm font-semibold text-[#1c1917]">{art.title}</p>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
