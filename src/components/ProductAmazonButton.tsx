"use client";

import { useEffect, useState } from "react";
import {
  buildAmazonUrl,
  detectUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";
import { CHAT_ENDPOINT } from "@/lib/site";

export default function ProductAmazonButton({
  queryUS,
  queryES,
  productName,
  articleSlug,
  label = "Check Price on Amazon",
}: {
  queryUS: string;
  queryES: string;
  productName: string;
  articleSlug: string;
  label?: string;
}) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const href = buildAmazonUrl({ queryUS, queryES }, region);
  const store = region === "ES" ? "Amazon.es" : "Amazon.com";

  const onClick = () => {
    try {
      const payload = JSON.stringify({
        action: "track_click",
        article_slug: articleSlug,
        article_title: productName,
        category: "transactional-product",
        target_url: href,
        page_url: typeof window !== "undefined" ? window.location.href : "",
      });
      if (navigator.sendBeacon) {
        navigator.sendBeacon(CHAT_ENDPOINT, new Blob([payload], { type: "application/json" }));
      }
    } catch {
      // ignore
    }
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="nofollow sponsored noopener noreferrer"
      onClick={onClick}
      className="inline-flex items-center gap-2 rounded-xl bg-[#d97706] px-4 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-[#b45309]"
    >
      <span>{label}</span>
      <span className="text-xs opacity-90">({store})</span>
    </a>
  );
}
