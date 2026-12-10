import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import { CLUSTER_DEFAULT_PRODUCTS, CATALOG } from "@/lib/amazon";
import { getArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, getClusterById, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return CLUSTERS.map((c) => ({ cluster: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string }>;
}): Promise<Metadata> {
  const { cluster } = await params;
  const def = getClusterById(cluster);
  if (!def) return {};
  return {
    title: def.name,
    description: def.description,
    alternates: { canonical: `${SITE_URL}/category/${def.id}/` },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ cluster: string }>;
}) {
  const { cluster } = await params;
  const def = getClusterById(cluster);
  if (!def) notFound();

  const items = getArticlesByCluster(def.id);
  const transactional = items.filter((i) => i.type === "transactional");
  const informational = items.filter((i) => i.type === "informational");
  const defaultProd =
    CLUSTER_DEFAULT_PRODUCTS[def.id] || CATALOG.CORDIERITE_HALF_SHELF_21;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: def.type === "transactional" ? "Reviews" : "Guides",
        item: `${SITE_URL}/${def.type === "transactional" ? "reviews" : "guides"}/`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: def.name,
        item: `${SITE_URL}/category/${def.id}/`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#57534e]">
          <Link href="/" className="hover:text-[#9a3412]">Home</Link>
          <span className="mx-2">/</span>
          <Link
            href={def.type === "transactional" ? "/reviews/" : "/guides/"}
            className="hover:text-[#9a3412]"
          >
            {def.type === "transactional" ? "Equipment Reviews" : "Firing Guides"}
          </Link>
          <span className="mx-2">/</span>
          <span className="font-semibold text-[#1c1917]">{def.shortName}</span>
        </nav>

        <h1 className="font-display text-3xl font-bold text-[#1c1917] sm:text-4xl">
          {def.name}
        </h1>
        <p className="mt-3 max-w-3xl text-base text-[#57534e]">{def.description}</p>

        <AmazonAffiliateBox
          product={defaultProd}
          articleSlug={`category-${def.id}`}
          articleTitle={def.name}
          category={def.id}
        />

        {transactional.length > 0 && (
          <section className="mt-10">
            <h2 className="font-display text-2xl font-bold text-[#1c1917]">
              Equipment Reviews &amp; Comparisons ({transactional.length})
            </h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {transactional.map((item) => (
                <Link
                  key={item.slug}
                  href={`/${item.slug}/`}
                  className="group overflow-hidden rounded-2xl border border-[#e7e0d8] bg-white shadow-2xs transition hover:border-[#9a3412]/40 hover:shadow-md"
                >
                  {item.featuredImage && (
                    <div className="aspect-[3/2] w-full overflow-hidden bg-[#f3eee8]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.featuredImage}
                        alt={item.imageAlt || item.title}
                        width={item.imageWidth || 768}
                        height={item.imageHeight || 512}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}
                  <div className="p-4">
                    <h3 className="font-display text-base font-bold text-[#1c1917] group-hover:text-[#9a3412]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs text-[#57534e]">
                      {item.metaDescription}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {informational.length > 0 && (
          <section className="mt-12">
            <h2 className="font-display text-2xl font-bold text-[#1c1917]">
              All Technical Guides in This Cluster ({informational.length})
            </h2>
            <div className="mt-5 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {informational.map((item) => (
                <Link
                  key={item.slug}
                  href={`/${item.slug}/`}
                  className="rounded-2xl border border-[#e7e0d8] bg-white p-4 transition hover:border-[#0f766e]/50 hover:shadow-xs"
                >
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0f766e]">
                    {item.readTime}
                  </span>
                  <h3 className="mt-1 font-display text-sm font-bold leading-snug text-[#1c1917]">
                    {item.title}
                  </h3>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
