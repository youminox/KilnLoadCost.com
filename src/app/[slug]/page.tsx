import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReadingProgress from "@/components/ReadingProgress";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import ProductAmazonButton from "@/components/ProductAmazonButton";
import { pickCatalogItem } from "@/lib/amazon";
import { getAllArticleSlugs, getArticleBySlug } from "@/lib/articles";
import { CLUSTER_META, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllArticleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};

  const url = `${SITE_URL}/${article.slug}/`;
  return {
    title: article.title,
    description: article.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: article.title,
      description: article.metaDescription,
      ...(article.type === "transactional" && article.featuredImage
        ? {
            images: [
              {
                url: `${SITE_URL}${article.featuredImage}`,
                width: article.imageWidth || 768,
                height: article.imageHeight || 512,
                alt: article.imageAlt || article.title,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: article.type === "transactional" && article.featuredImage ? "summary_large_image" : "summary",
      title: article.title,
      description: article.metaDescription,
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const clusterInfo = CLUSTER_META[article.cluster];
  const amazonFallback = pickCatalogItem(article.amazonProductFocus, article.cluster);
  const targetPillar =
    article.targetTransactionalSlug && article.targetTransactionalSlug !== article.slug
      ? getArticleBySlug(article.targetTransactionalSlug)
      : null;

  const relatedArticles = (article.relatedSlugs || [])
    .map((s) => getArticleBySlug(s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  const pageUrl = `${SITE_URL}/${article.slug}/`;

  const tocItems: Array<{ id: string; label: string }> = [];
  if (article.type === "transactional" && article.comparisonTable) {
    tocItems.push({ id: "quick-comparison", label: "Quick Comparison Table" });
  }
  if (article.type === "transactional" && article.products && article.products.length > 0) {
    tocItems.push({ id: "product-reviews", label: "Hands-On Product Breakdown" });
  }
  for (const sec of article.sections) {
    if ((sec.level || 2) === 2) {
      tocItems.push({ id: sec.id, label: sec.heading });
    }
  }
  if (article.buyingGuide) {
    tocItems.push({ id: "buyers-guide", label: article.buyingGuide.heading });
  }
  if (article.faqs && article.faqs.length > 0) {
    tocItems.push({ id: "faqs", label: "Frequently Asked Questions" });
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: clusterInfo?.shortName || (article.type === "transactional" ? "Reviews" : "Guides"),
        item: `${SITE_URL}/category/${article.cluster}/`,
      },
      { "@type": "ListItem", position: 3, name: article.title, item: pageUrl },
    ],
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    mainEntityOfPage: pageUrl,
    datePublished: article.updatedAt,
    dateModified: article.updatedAt,
    author: {
      "@type": "Organization",
      name: `${SITE_DOMAIN} Ceramic Studio Research Team`,
      url: `${SITE_URL}/about/`,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_DOMAIN,
      url: `${SITE_URL}/`,
    },
    ...(article.type === "transactional" && article.featuredImage
      ? { image: `${SITE_URL}${article.featuredImage}` }
      : {}),
  };

  const faqSchema =
    article.faqs && article.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: article.faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }
      : null;

  const itemListSchema =
    article.type === "transactional" && article.products && article.products.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: article.products.map((p, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: p.name,
          })),
        }
      : null;

  return (
    <>
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            [breadcrumbSchema, articleSchema, faqSchema, itemListSchema].filter(Boolean)
          ),
        }}
      />

      <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-xs text-[#57534e]">
          <Link href="/" className="hover:text-[#9a3412]">Home</Link>
          <span>/</span>
          <Link
            href={article.type === "transactional" ? "/reviews/" : "/guides/"}
            className="hover:text-[#9a3412]"
          >
            {article.type === "transactional" ? "Equipment Reviews" : "Firing Guides"}
          </Link>
          <span>/</span>
          <Link href={`/category/${article.cluster}/`} className="font-medium text-[#1c1917] hover:text-[#9a3412]">
            {clusterInfo?.shortName || article.cluster}
          </Link>
        </nav>

        <header className="border-b border-[#e7e0d8] pb-6">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0f766e]">
            <span>
              {article.type === "transactional"
                ? "Studio Equipment Buyer's Guide"
                : "Kiln Cost & Studio Guide"}
            </span>
            <span>·</span>
            <span>{article.readTime}</span>
            <span>·</span>
            <span>Reviewed {article.updatedAt}</span>
          </div>
          <h1 className="mt-3 font-display text-3xl font-bold leading-tight text-[#1c1917] sm:text-4xl">
            {article.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#57534e]">{article.metaDescription}</p>

          {article.type === "transactional" && (
            <p className="mt-4 rounded-xl border border-[#e7e0d8] bg-[#faf8f5] px-4 py-2.5 text-xs text-[#57534e]">
              <strong>Affiliate Disclosure:</strong> When you purchase kiln furniture or meters
              through links on this page, {SITE_DOMAIN} may earn an Amazon Associates commission at
              no extra cost to your studio.{" "}
              <Link href="/affiliate-disclosure/" className="font-semibold text-[#9a3412] underline">
                Read our disclosure
              </Link>
              .
            </p>
          )}
        </header>

        {/* Direct Answer Box (50-60 words for Featured Snippets & AI Overviews) */}
        <section className="mt-6 rounded-2xl border border-[#fed7aa] bg-[#fff7ed]/75 p-5">
          <p className="text-xs font-bold uppercase tracking-wider text-[#9a3412]">Direct Answer</p>
          <p className="mt-1.5 text-sm leading-relaxed text-[#1c1917]">{article.directAnswer}</p>
        </section>

        {/* Transactional ONLY: Above-the-Fold Quick Comparison Table + Realistic WebP Image (< 100 KB) */}
        {article.type === "transactional" && article.comparisonTable && (
          <section
            id="quick-comparison"
            className="mt-7 overflow-x-auto rounded-2xl border border-[#e7e0d8] bg-white shadow-2xs"
          >
            <div className="border-b border-[#e7e0d8] bg-[#faf8f5] px-5 py-3">
              <h2 className="font-display text-lg font-bold text-[#1c1917]">
                Quick Comparison Matrix
              </h2>
            </div>
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#e7e0d8] bg-[#faf8f5]/70 text-xs uppercase text-[#57534e]">
                  {article.comparisonTable.headers.map((h) => (
                    <th key={h} className="px-4 py-3 font-semibold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e7e0d8]">
                {article.comparisonTable.rows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-[#faf8f5]/60">
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`px-4 py-3 ${
                          cIdx === 0 ? "font-semibold text-[#1c1917]" : "text-[#44403c]"
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}

        {article.type === "transactional" && article.featuredImage && (
          <figure className="mt-7 overflow-hidden rounded-2xl border border-[#e7e0d8] bg-white shadow-2xs">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={article.featuredImage}
              alt={article.imageAlt || article.title}
              width={article.imageWidth || 768}
              height={article.imageHeight || 512}
              className="h-auto w-full object-cover"
            />
          </figure>
        )}

        {/* Table of Contents (Jump Links for Google SERP) */}
        {tocItems.length > 0 && (
          <nav
            aria-label="Table of contents"
            className="mt-7 rounded-2xl border border-[#e7e0d8] bg-white p-5"
          >
            <p className="text-xs font-bold uppercase tracking-wider text-[#57534e]">
              On This Page
            </p>
            <ol className="mt-2.5 grid gap-1.5 text-sm sm:grid-cols-2">
              {tocItems.map((t, i) => (
                <li key={t.id}>
                  <a href={`#${t.id}`} className="text-[#9a3412] hover:underline">
                    {i + 1}. {t.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        {/* Contextual Amazon Card on ALL pages */}
        <AmazonAffiliateBox
          product={amazonFallback}
          articleSlug={article.slug}
          articleTitle={article.title}
          category={article.cluster}
        />

        {/* Transactional Product Breakdown Cards */}
        {article.type === "transactional" && article.products && article.products.length > 0 && (
          <section id="product-reviews" className="mt-8 space-y-6">
            <h2 className="font-display text-2xl font-bold text-[#1c1917]">
              Hands-On Product Evaluation &amp; Studio Specifications
            </h2>
            {article.products.map((prod, idx) => (
              <div
                key={prod.name + idx}
                className="rounded-2xl border border-[#e7e0d8] bg-white p-6 shadow-2xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[#f0fdfa] px-3 py-1 text-xs font-bold text-[#0f766e]">
                    #{idx + 1} · {prod.badge}
                  </span>
                  <span className="text-xs font-semibold text-[#57534e]">
                    {prod.keySpec} · {prod.maxTempOrRating} · {prod.priceTier}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-[#1c1917]">{prod.name}</h3>
                <p className="mt-1 text-xs font-semibold text-[#9a3412]">
                  Ideal for: {prod.bestFor}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#44403c]">{prod.summary}</p>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl bg-emerald-50/70 p-4">
                    <p className="text-xs font-bold uppercase text-emerald-900">Pros</p>
                    <ul className="mt-2 space-y-1 text-xs text-[#292524]">
                      {prod.pros.map((pro) => (
                        <li key={pro}>+ {pro}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl bg-amber-50/70 p-4">
                    <p className="text-xs font-bold uppercase text-amber-900">Cons</p>
                    <ul className="mt-2 space-y-1 text-xs text-[#292524]">
                      {prod.cons.map((con) => (
                        <li key={con}>− {con}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-5">
                  <ProductAmazonButton
                    queryUS={prod.amazonQueryUS}
                    queryES={prod.amazonQueryES}
                    productName={prod.name}
                    articleSlug={article.slug}
                  />
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Main Editorial Body Sections */}
        <div className="prose prose-stone mt-8 max-w-none">
          {article.sections.map((sec, idx) => (
            <section key={sec.id + idx} id={sec.id} className="mt-8 scroll-mt-24">
              {sec.level === 3 ? (
                <h3 className="font-display text-xl font-bold text-[#1c1917]">{sec.heading}</h3>
              ) : (
                <h2 className="font-display text-2xl font-bold text-[#1c1917]">{sec.heading}</h2>
              )}
              {sec.paragraphs.map((p, pIdx) => (
                <p key={pIdx} className="mt-3 leading-relaxed text-[#44403c]">
                  {p}
                </p>
              ))}
              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="mt-3 space-y-1.5 text-[#44403c]">
                  {sec.bullets.map((b, bIdx) => (
                    <li key={bIdx}>{b}</li>
                  ))}
                </ul>
              )}
              {sec.table && (
                <div className="my-5 overflow-x-auto rounded-xl border border-[#e7e0d8] bg-white">
                  <table>
                    <thead>
                      <tr>
                        {sec.table.headers.map((h) => (
                          <th key={h}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {sec.table.rows.map((r, rIdx) => (
                        <tr key={rIdx}>
                          {r.map((cell, cIdx) => (
                            <td key={cIdx}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}

          {article.buyingGuide && (
            <section
              id="buyers-guide"
              className="mt-8 scroll-mt-24 rounded-2xl border border-[#e7e0d8] bg-white p-6"
            >
              <h2 className="font-display text-2xl font-bold text-[#1c1917]">
                {article.buyingGuide.heading}
              </h2>
              {article.buyingGuide.paragraphs.map((p, idx) => (
                <p key={idx} className="mt-3 leading-relaxed text-[#44403c]">
                  {p}
                </p>
              ))}
            </section>
          )}
        </div>

        {/* Calculator CTA Strip */}
        <section className="mt-10 rounded-2xl border border-[#9a3412]/25 bg-[#fff7ed] p-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-display text-base font-bold text-[#1c1917]">
              Run Your Own Kiln Load Numbers
            </p>
            <p className="text-xs text-[#57534e]">
              Plug in your measured kWh or kiln amps, local utility rate, and piece count.
            </p>
          </div>
          <Link
            href="/calculator/"
            className="rounded-xl bg-[#9a3412] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#7c2d12]"
          >
            Open Kiln Cost Calculator →
          </Link>
        </section>

        {/* Internal Linking Silo Block */}
        {(targetPillar || relatedArticles.length > 0) && (
          <section className="mt-10 rounded-2xl border border-[#e7e0d8] bg-white p-6">
            <h2 className="font-display text-lg font-bold text-[#1c1917]">
              Related Studio Guides &amp; Equipment Picks
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {targetPillar && (
                <Link
                  href={`/${targetPillar.slug}/`}
                  className="rounded-xl border border-[#0f766e]/30 bg-[#f0fdfa]/60 p-4 transition hover:bg-[#f0fdfa]"
                >
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0f766e]">
                    Recommended Equipment Guide
                  </span>
                  <p className="mt-1 text-sm font-bold text-[#1c1917]">{targetPillar.title}</p>
                </Link>
              )}
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/${rel.slug}/`}
                  className="rounded-xl border border-[#e7e0d8] p-4 transition hover:border-[#9a3412]/40 hover:bg-[#faf8f5]"
                >
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#57534e]">
                    {rel.type === "transactional" ? "Equipment Comparison" : "Studio Guide"}
                  </span>
                  <p className="mt-1 text-sm font-semibold text-[#1c1917]">{rel.title}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* FAQs */}
        {article.faqs && article.faqs.length > 0 && (
          <section id="faqs" className="mt-10 scroll-mt-24">
            <h2 className="font-display text-2xl font-bold text-[#1c1917]">
              Frequently Asked Questions
            </h2>
            <div className="mt-4 space-y-3">
              {article.faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="rounded-xl border border-[#e7e0d8] bg-white p-5"
                >
                  <summary className="cursor-pointer font-semibold text-[#1c1917]">
                    {faq.question}
                  </summary>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#57534e]">{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* E-E-A-T Editorial Sign-Off */}
        <aside className="mt-10 rounded-2xl border border-[#e7e0d8] bg-[#faf8f5] p-5 text-xs text-[#57534e]">
          <p className="font-bold text-[#1c1917]">
            About the {SITE_DOMAIN} Ceramic Studio Research Team
          </p>
          <p className="mt-1 leading-relaxed">
            Our firing tables and cost formulas are derived from real 120V/240V electric kiln
            electrical ratings, Orton cone heatwork schedules, and refractory material thermal-mass
            specifications.{" "}
            <Link href="/about/" className="font-semibold text-[#9a3412] underline">
              Read how we research and evaluate studio equipment
            </Link>
            .
          </p>
        </aside>
      </article>
    </>
  );
}
