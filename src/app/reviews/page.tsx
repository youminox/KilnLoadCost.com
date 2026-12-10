import type { Metadata } from "next";
import Link from "next/link";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import { CATALOG } from "@/lib/amazon";
import { getArticlesSummary } from "@/lib/articles";
import { CLUSTERS, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Kiln Furniture, Shelves, Posts & Studio Gear Reviews",
  description:
    "Compare 50 studio-tested buyer's guides covering cordierite and silicon carbide kiln shelves, refractory posts, stilts, tile racks, thermocouples, and 240V watt meters.",
  alternates: { canonical: `${SITE_URL}/reviews/` },
};

export default function ReviewsHubPage() {
  const transactional = getArticlesSummary(undefined, "transactional");
  const clusters = CLUSTERS.filter((c) => c.type === "transactional");

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#57534e]">
        <Link href="/" className="hover:text-[#9a3412]">Home</Link>
        <span className="mx-2">/</span>
        <span className="font-semibold text-[#1c1917]">Equipment Reviews</span>
      </nav>

      <h1 className="font-display text-3xl font-bold text-[#1c1917] sm:text-4xl">
        Kiln Furniture, Shelves, Posts &amp; Studio Equipment Reviews ({transactional.length})
      </h1>
      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#57534e] sm:text-base">
        Every comparison evaluates thermal mass, cone rating, warping resistance, and real-world
        studio durability so you invest in shelves, posts, stilts, and energy monitors that lower
        your cost per fired piece.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {clusters.map((c) => (
          <Link
            key={c.id}
            href={`/category/${c.id}/`}
            className="rounded-full border border-[#e7e0d8] bg-white px-3.5 py-1.5 text-xs font-bold text-[#1c1917] transition hover:border-[#9a3412] hover:text-[#9a3412]"
          >
            {c.shortName}
          </Link>
        ))}
      </div>

      <AmazonAffiliateBox
        product={CATALOG.CORDIERITE_HALF_SHELF_21}
        articleSlug="reviews"
        articleTitle="21-Inch Cordierite Half Shelf"
        category="reviews"
      />

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {transactional.map((item) => (
          <Link
            key={item.slug}
            href={`/${item.slug}/`}
            className="group overflow-hidden rounded-2xl border border-[#e7e0d8] bg-white shadow-2xs transition hover:border-[#9a3412]/50 hover:shadow-md"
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
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
            )}
            <div className="p-5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#0f766e]">
                {item.readTime}
              </span>
              <h2 className="mt-1 font-display text-base font-bold leading-snug text-[#1c1917] group-hover:text-[#9a3412]">
                {item.title}
              </h2>
              <p className="mt-2 line-clamp-2 text-xs text-[#57534e]">{item.metaDescription}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
