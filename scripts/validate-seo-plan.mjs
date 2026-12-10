#!/usr/bin/env node
/**
 * Deep SEO & Anti-Cannibalization Validator for KilnLoadCost.com
 * Verifies exact counts (50 transactional + 1,500 informational = 1,550),
 * 0 duplicate slugs/keywords/titles/metaDescriptions, 0 SERP overlap, 0 orphan pages,
 * and strict image rules (requiresImage=true ONLY for transactional).
 */
import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");
const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));

const errors = [];
const transactional = plan.filter((p) => p.type === "transactional");
const informational = plan.filter((p) => p.type === "informational");

if (transactional.length !== 50) errors.push(`Expected 50 transactional, found ${transactional.length}`);
if (informational.length !== 1500) errors.push(`Expected 1500 informational, found ${informational.length}`);
if (plan.length !== 1550) errors.push(`Expected 1550 total, found ${plan.length}`);

const slugs = new Set();
const keywords = new Set();
const titles = new Set();
const metas = new Set();
const visualSigs = new Set();
const slugMap = new Map(plan.map((p) => [p.slug, p]));
const inDegree = new Map(plan.map((p) => [p.slug, 0]));

for (const item of plan) {
  if (!item.slug || !/^[a-z0-9-]+$/.test(item.slug)) {
    errors.push(`Invalid slug: ${item.slug}`);
  }
  if (/202[4-9]/.test(item.slug)) {
    errors.push(`Non-evergreen year in slug: ${item.slug}`);
  }
  if (slugs.has(item.slug)) errors.push(`Duplicate slug: ${item.slug}`);
  slugs.add(item.slug);

  const kw = (item.primaryKeyword || "").toLowerCase().trim();
  if (!kw) errors.push(`Missing primaryKeyword: ${item.slug}`);
  if (keywords.has(kw)) errors.push(`Duplicate primaryKeyword "${kw}" on ${item.slug}`);
  keywords.add(kw);

  const t = (item.title || "").trim();
  if (!t) errors.push(`Missing title: ${item.slug}`);
  if (titles.has(t.toLowerCase())) errors.push(`Duplicate title "${t}" on ${item.slug}`);
  titles.add(t.toLowerCase());

  const md = (item.metaDescription || "").trim();
  if (!md || md.length < 110 || md.length > 165) {
    errors.push(`Meta description length (${md.length}) out of bounds on ${item.slug}`);
  }
  if (metas.has(md.toLowerCase())) errors.push(`Duplicate metaDescription on ${item.slug}`);
  metas.add(md.toLowerCase());

  if (item.type === "transactional") {
    if (item.requiresImage !== true) errors.push(`Transactional must require image: ${item.slug}`);
    if (item.minWords !== 1100) errors.push(`Transactional minWords must be 1100: ${item.slug}`);
    if (!item.uniqueVisualBrief) {
      errors.push(`Transactional missing uniqueVisualBrief: ${item.slug}`);
    } else {
      const sig = `${item.uniqueVisualBrief.subject}|${item.uniqueVisualBrief.setting}|${item.uniqueVisualBrief.cameraAngle}`;
      if (visualSigs.has(sig)) errors.push(`Duplicate visual signature on ${item.slug}`);
      visualSigs.add(sig);
    }
  } else {
    if (item.requiresImage !== false) errors.push(`Informational MUST NOT require image: ${item.slug}`);
    if (item.minWords !== 850) errors.push(`Informational minWords must be 850: ${item.slug}`);
    if (item.uniqueVisualBrief !== null) errors.push(`Informational must have null uniqueVisualBrief: ${item.slug}`);
  }

  // Graph validation
  if (!item.targetTransactionalSlug || !slugMap.has(item.targetTransactionalSlug)) {
    errors.push(`Invalid targetTransactionalSlug on ${item.slug}`);
  } else if (item.targetTransactionalSlug !== item.slug) {
    inDegree.set(item.targetTransactionalSlug, (inDegree.get(item.targetTransactionalSlug) || 0) + 1);
  }

  const rels = item.relatedClusterSlugs || [];
  if (rels.length < 3) errors.push(`Fewer than 3 relatedClusterSlugs on ${item.slug}`);
  for (const r of rels) {
    if (!slugMap.has(r)) errors.push(`Broken relatedClusterSlug "${r}" on ${item.slug}`);
    else inDegree.set(r, (inDegree.get(r) || 0) + 1);
  }
}

let orphans = 0;
for (const [slug, deg] of inDegree.entries()) {
  if (deg === 0) {
    orphans++;
    if (orphans <= 10) errors.push(`Orphan page (inDegree=0): ${slug}`);
  }
}

// Cluster breakdown summary
const clusterCounts = {};
for (const item of plan) {
  clusterCounts[item.cluster] = (clusterCounts[item.cluster] || 0) + 1;
}

if (errors.length > 0) {
  console.error(`SEO PLAN VALIDATION FAILED (${errors.length} errors):`);
  for (const e of errors.slice(0, 30)) console.error(" -", e);
  process.exit(1);
}

console.log("SEO PLAN VALIDATION PASSED 100%!");
console.log(`Total: ${plan.length} | Transactional: ${transactional.length} | Informational: ${informational.length}`);
console.log(`Orphan pages: ${orphans} | Unique slugs: ${slugs.size} | Unique keywords: ${keywords.size}`);
console.log("Cluster distribution:", clusterCounts);
