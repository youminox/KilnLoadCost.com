import type { Metadata } from "next";
import { LEGAL_EMAIL, LEGAL_LOCATION, LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Legal Notice",
  description: `Legal Notice and publisher identification for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/legal-notice/` },
};

export default function LegalNoticePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-[#1c1917]">Legal Notice</h1>
      <div className="prose prose-stone mt-6 max-w-none">
        <p>
          In compliance with international digital publishing transparency standards, the owner and
          publisher of <strong>{SITE_DOMAIN}</strong> is identified below:
        </p>
        <ul>
          <li><strong>Website Domain:</strong> {SITE_DOMAIN} ({SITE_URL})</li>
          <li><strong>Legal Owner / Publisher:</strong> {LEGAL_OWNER}</li>
          <li><strong>Domicile:</strong> {LEGAL_LOCATION}</li>
          <li>
            <strong>Contact Email:</strong>{" "}
            <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>
          </li>
        </ul>
        <p>
          All trademarks, kiln brand names, and product designations mentioned in our firing guides
          and equipment comparisons belong to their respective owners and are used strictly for
          factual reference and studio compatibility guidance.
        </p>
      </div>
    </div>
  );
}
