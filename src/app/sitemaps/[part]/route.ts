import { NextResponse } from "next/server";
import { getAllArticleIndex } from "@/lib/articles";
import { CLUSTERS, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return [
    { part: "core.xml" },
    { part: "transactional.xml" },
    { part: "informational-1.xml" },
    { part: "informational-2.xml" },
    { part: "informational-3.xml" },
  ];
}

function buildUrlSet(entries: Array<{ loc: string; lastmod: string; priority: string; changefreq: string }>) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (e) => `  <url>
    <loc>${e.loc}</loc>
    <lastmod>${e.lastmod}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>`;
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ part: string }> }
) {
  const { part } = await params;
  const now = new Date().toISOString().split("T")[0];
  const all = getAllArticleIndex();
  const transactional = all.filter((a) => a.type === "transactional");
  const informational = all.filter((a) => a.type === "informational");

  let urls: Array<{ loc: string; lastmod: string; priority: string; changefreq: string }> = [];

  if (part === "core.xml") {
    const corePaths = [
      { p: "/", prio: "1.0" },
      { p: "/calculator/", prio: "0.95" },
      { p: "/reviews/", prio: "0.9" },
      { p: "/guides/", prio: "0.9" },
      { p: "/about/", prio: "0.7" },
      { p: "/contact/", prio: "0.6" },
      { p: "/affiliate-disclosure/", prio: "0.5" },
      { p: "/privacy-policy/", prio: "0.5" },
      { p: "/terms-of-service/", prio: "0.5" },
      { p: "/legal-notice/", prio: "0.5" },
    ];
    urls = [
      ...corePaths.map((x) => ({
        loc: `${SITE_URL}${x.p}`,
        lastmod: now,
        priority: x.prio,
        changefreq: "weekly",
      })),
      ...CLUSTERS.map((c) => ({
        loc: `${SITE_URL}/category/${c.id}/`,
        lastmod: now,
        priority: "0.85",
        changefreq: "weekly",
      })),
    ];
  } else if (part === "transactional.xml") {
    urls = transactional.map((a) => ({
      loc: `${SITE_URL}/${a.slug}/`,
      lastmod: a.updatedAt || now,
      priority: "0.85",
      changefreq: "monthly",
    }));
  } else if (part === "informational-1.xml") {
    urls = informational.slice(0, 500).map((a) => ({
      loc: `${SITE_URL}/${a.slug}/`,
      lastmod: a.updatedAt || now,
      priority: "0.7",
      changefreq: "monthly",
    }));
  } else if (part === "informational-2.xml") {
    urls = informational.slice(500, 1000).map((a) => ({
      loc: `${SITE_URL}/${a.slug}/`,
      lastmod: a.updatedAt || now,
      priority: "0.7",
      changefreq: "monthly",
    }));
  } else if (part === "informational-3.xml") {
    urls = informational.slice(1000).map((a) => ({
      loc: `${SITE_URL}/${a.slug}/`,
      lastmod: a.updatedAt || now,
      priority: "0.7",
      changefreq: "monthly",
    }));
  }

  return new NextResponse(buildUrlSet(urls), {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
