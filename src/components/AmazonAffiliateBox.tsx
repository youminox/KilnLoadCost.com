"use client";

import { useEffect, useState } from "react";
import {
  buildAmazonUrl,
  detectUserAmazonRegion,
  type AmazonProductRecommendation,
  type AmazonStoreRegion,
} from "@/lib/amazon";
import { CHAT_ENDPOINT } from "@/lib/site";

export default function AmazonAffiliateBox({
  product,
  articleSlug,
  articleTitle,
  category,
}: {
  product: AmazonProductRecommendation;
  articleSlug?: string;
  articleTitle?: string;
  category?: string;
}) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const href = buildAmazonUrl(product, region);
  const storeLabel = region === "ES" ? "Amazon.es" : "Amazon.com";

  const handleClick = () => {
    try {
      const payload = JSON.stringify({
        action: "track_click",
        article_slug: articleSlug || null,
        article_title: articleTitle || product.title,
        category: category || product.categoryType,
        target_url: href,
        page_url: typeof window !== "undefined" ? window.location.href : "",
      });
      if (navigator.sendBeacon) {
        navigator.sendBeacon(CHAT_ENDPOINT, new Blob([payload], { type: "application/json" }));
      } else {
        fetch(CHAT_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: payload,
          keepalive: true,
        }).catch(() => {});
      }
    } catch {
      // Non-blocking analytics
    }
  };

  return (
    <aside className="my-8 rounded-2xl border border-[#e7e0d8] bg-gradient-to-br from-white via-[#fff7ed]/60 to-[#f0fdfa]/50 p-6 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center rounded-full bg-[#9a3412] px-3 py-1 text-xs font-semibold text-white">
          {product.badge}
        </span>
        {product.specs && (
          <span className="text-xs font-medium text-[#57534e]">{product.specs}</span>
        )}
      </div>

      <h3 className="mt-3 font-display text-xl font-bold text-[#1c1917]">{product.title}</h3>
      <p className="mt-1.5 text-sm text-[#57534e]">{product.subtitle}</p>

      <ul className="mt-4 space-y-1.5 text-sm text-[#44403c]">
        {product.features.map((feat) => (
          <li key={feat} className="flex items-start gap-2">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0f766e]" />
            <span>{feat}</span>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#e7e0d8] pt-4">
        <a
          href={href}
          target="_blank"
          rel="nofollow sponsored noopener noreferrer"
          onClick={handleClick}
          className="inline-flex items-center gap-2 rounded-xl bg-[#d97706] px-5 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-[#b45309]"
        >
          <span>{product.ctaLabel}</span>
          <span className="text-xs opacity-90">({storeLabel})</span>
        </a>
        <span className="text-xs text-[#78716c]">
          Affiliate link · Auto-routed to {storeLabel}
        </span>
      </div>
    </aside>
  );
}
