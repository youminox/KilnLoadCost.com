import fs from "node:fs";
import path from "node:path";

export interface ArticleSection {
  id: string;
  heading: string;
  level?: 2 | 3;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface ProductReviewEntry {
  name: string;
  badge: string;
  keySpec: string;
  maxTempOrRating: string;
  priceTier: string;
  bestFor: string;
  summary: string;
  pros: string[];
  cons: string[];
  amazonQueryUS: string;
  amazonQueryES: string;
}

export interface ArticleData {
  id: string;
  slug: string;
  type: "transactional" | "informational";
  cluster: string;
  primaryKeyword: string;
  secondaryKeywords?: string[];
  searchIntentSummary: string;
  title: string;
  metaDescription: string;
  directAnswer: string;
  featuredImage: string | null;
  imageAlt: string | null;
  imageWidth?: number;
  imageHeight?: number;
  wordCount: number;
  readTime: string;
  updatedAt: string;
  targetTransactionalSlug: string;
  amazonProductFocus: string;
  relatedSlugs: string[];
  comparisonTable?: {
    headers: string[];
    rows: string[][];
  };
  products?: ProductReviewEntry[];
  sections: ArticleSection[];
  buyingGuide?: {
    heading: string;
    paragraphs: string[];
  };
  faqs: Array<{ question: string; answer: string }>;
}

export interface ArticleIndexEntry {
  slug: string;
  type: "transactional" | "informational";
  cluster: string;
  title: string;
  metaDescription: string;
  featuredImage: string | null;
  imageAlt: string | null;
  imageWidth?: number;
  imageHeight?: number;
  readTime: string;
  updatedAt: string;
  wordCount: number;
}

const ARTICLES_DIR = path.join(process.cwd(), "src", "content", "articles");

let cachedIndex: ArticleIndexEntry[] | null = null;
let cachedSlugs: string[] | null = null;

export function getAllArticleSlugs(): string[] {
  if (cachedSlugs) return cachedSlugs;
  if (!fs.existsSync(ARTICLES_DIR)) return [];
  cachedSlugs = fs
    .readdirSync(ARTICLES_DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => f.replace(/\.json$/, ""))
    .sort();
  return cachedSlugs;
}

export function getArticleBySlug(slug: string): ArticleData | null {
  const filePath = path.join(ARTICLES_DIR, `${slug}.json`);
  if (!fs.existsSync(filePath)) return null;
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8")) as ArticleData;
  } catch {
    return null;
  }
}

export function getAllArticleIndex(): ArticleIndexEntry[] {
  if (cachedIndex) return cachedIndex;
  const slugs = getAllArticleSlugs();
  const entries: ArticleIndexEntry[] = [];
  for (const slug of slugs) {
    const art = getArticleBySlug(slug);
    if (!art) continue;
    entries.push({
      slug: art.slug,
      type: art.type,
      cluster: art.cluster,
      title: art.title,
      metaDescription: art.metaDescription,
      featuredImage: art.type === "transactional" ? art.featuredImage : null,
      imageAlt: art.type === "transactional" ? art.imageAlt : null,
      imageWidth: art.imageWidth,
      imageHeight: art.imageHeight,
      readTime: art.readTime,
      updatedAt: art.updatedAt,
      wordCount: art.wordCount,
    });
  }
  cachedIndex = entries;
  return entries;
}

export function getArticlesByCluster(clusterId: string): ArticleIndexEntry[] {
  return getAllArticleIndex().filter((a) => a.cluster === clusterId);
}

export function getArticlesSummary(
  limit?: number,
  filterType?: "transactional" | "informational"
): ArticleIndexEntry[] {
  const all = getAllArticleIndex();
  const filtered = filterType ? all.filter((a) => a.type === filterType) : all;
  return limit ? filtered.slice(0, limit) : filtered;
}
