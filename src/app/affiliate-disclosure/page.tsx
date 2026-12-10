import type { Metadata } from "next";
import { LEGAL_EMAIL, LEGAL_LOCATION, LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Amazon Affiliate Disclosure",
  description: `Official Amazon Associates affiliate disclosure for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/affiliate-disclosure/` },
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-[#1c1917]">
        Amazon Affiliate Disclosure
      </h1>
      <div className="prose prose-stone mt-6 max-w-none">
        <p>
          <strong>As an Amazon Associate, {SITE_DOMAIN} earns from qualifying purchases.</strong>
        </p>
        <p>
          {SITE_DOMAIN}, owned and operated by <strong>{LEGAL_OWNER}</strong> (domiciled in{" "}
          <strong>{LEGAL_LOCATION}</strong>, email:{" "}
          <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>), participates in the Amazon Services
          LLC Associates Program (United States, tracking ID <code>kilnloadcost-20</code>) and the
          Amazon EU Associates Programme (Spain / Europe, tracking ID <code>kilnloadcost-21</code>),
          affiliate advertising programs designed to provide a means for sites to earn advertising
          fees by advertising and linking to Amazon.com and Amazon.es.
        </p>
        <h2>How Affiliate Links Work</h2>
        <p>
          When you click a product recommendation link on {SITE_DOMAIN} and complete a qualifying
          purchase on Amazon, we may receive a small commission at zero additional cost to you.
          Product prices and availability are subject to change on Amazon at any time. All outgoing
          affiliate links are clearly marked with <code>rel=&quot;nofollow sponsored&quot;</code> in
          accordance with search engine guidelines and FTC disclosure standards.
        </p>
      </div>
    </div>
  );
}
