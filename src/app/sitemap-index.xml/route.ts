import { NextResponse } from "next/server";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const now = new Date().toISOString().split("T")[0];
  const parts = [
    "core.xml",
    "transactional.xml",
    "informational-1.xml",
    "informational-2.xml",
    "informational-3.xml",
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${parts
  .map(
    (p) => `  <sitemap>
    <loc>${SITE_URL}/sitemaps/${p}</loc>
    <lastmod>${now}</lastmod>
  </sitemap>`
  )
  .join("\n")}
</sitemapindex>`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
