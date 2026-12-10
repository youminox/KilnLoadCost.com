#!/usr/bin/env node
/**
 * Final End-to-End SEO, Content, Image & Affiliate Audit for KilnLoadCost.com
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const IMAGES_DIR = path.join(ROOT, "public", "images", "articles");

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const usedPrompts = fs.existsSync(USED_PROMPTS_PATH)
  ? JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"))
  : {};

const errors = [];
let transDone = 0;
let infoDone = 0;
let minTransW = Infinity;
let maxTransW = 0;
let minInfoW = Infinity;
let maxInfoW = 0;
let maxImgBytes = 0;

for (const item of plan) {
  if (item.status !== "completed") {
    errors.push(`Not completed: ${item.slug} (status=${item.status})`);
    continue;
  }
  const artPath = path.join(ARTICLES_DIR, `${item.slug}.json`);
  if (!fs.existsSync(artPath)) {
    errors.push(`Missing JSON file: ${item.slug}`);
    continue;
  }
  const art = JSON.parse(fs.readFileSync(artPath, "utf8"));
  if (item.type === "transactional") {
    transDone++;
    if (art.wordCount < 1100) errors.push(`Transactional wordCount < 1100 (${art.wordCount}): ${item.slug}`);
    if (art.wordCount < minTransW) minTransW = art.wordCount;
    if (art.wordCount > maxTransW) maxTransW = art.wordCount;
    const imgPath = path.join(IMAGES_DIR, `${item.slug}.webp`);
    if (!fs.existsSync(imgPath)) {
      errors.push(`Missing transactional image: ${imgPath}`);
    } else {
      const sz = fs.statSync(imgPath).size;
      if (sz === 0 || sz >= 100 * 1024) errors.push(`Transactional image >= 100KB (${sz} bytes): ${item.slug}`);
      if (sz > maxImgBytes) maxImgBytes = sz;
    }
    if (!usedPrompts[item.slug]) {
      errors.push(`Missing entry in data/used-image-prompts.json: ${item.slug}`);
    }
  } else {
    infoDone++;
    if (art.wordCount < 850) errors.push(`Informational wordCount < 850 (${art.wordCount}): ${item.slug}`);
    if (art.wordCount < minInfoW) minInfoW = art.wordCount;
    if (art.wordCount > maxInfoW) maxInfoW = art.wordCount;
    if (art.featuredImage !== null) errors.push(`Informational has non-null featuredImage: ${item.slug}`);
    const forbiddenImgPath = path.join(IMAGES_DIR, `${item.slug}.webp`);
    if (fs.existsSync(forbiddenImgPath)) {
      errors.push(`FORBIDDEN image file exists for informational article: ${item.slug}`);
    }
  }
}

const allWebps = fs.existsSync(IMAGES_DIR)
  ? fs.readdirSync(IMAGES_DIR).filter((f) => f.endsWith(".webp"))
  : [];

if (transDone !== 50) errors.push(`Expected 50 transactional completed, got ${transDone}`);
if (infoDone !== 1500) errors.push(`Expected 1500 informational completed, got ${infoDone}`);
if (allWebps.length !== 50) errors.push(`Expected exactly 50 .webp files, found ${allWebps.length}`);
if (Object.keys(usedPrompts).length !== 50) {
  errors.push(`Expected 50 entries in used-image-prompts.json, found ${Object.keys(usedPrompts).length}`);
}

if (errors.length > 0) {
  console.error(`FINAL AUDIT FAILED (${errors.length} errors):`);
  for (const e of errors.slice(0, 30)) console.error(" -", e);
  process.exit(1);
}

console.log("=== FINAL AUDIT PASSED 100% ===");
console.log(`Transactional: ${transDone}/50 | Words: ${minTransW}-${maxTransW} | WebP images: ${allWebps.length}/50 (max ${(maxImgBytes / 1024).toFixed(1)} KB < 100 KB)`);
console.log(`Informational: ${infoDone}/1500 | Words: ${minInfoW}-${maxInfoW} | Images: 0`);
console.log(`Used image prompts tracked: ${Object.keys(usedPrompts).length}/50`);
