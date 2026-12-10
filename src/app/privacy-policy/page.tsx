import type { Metadata } from "next";
import { LEGAL_EMAIL, LEGAL_LOCATION, LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_DOMAIN}, operated by ${LEGAL_OWNER}.`,
  alternates: { canonical: `${SITE_URL}/privacy-policy/` },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-[#1c1917]">Privacy Policy</h1>
      <div className="prose prose-stone mt-6 max-w-none">
        <p>
          This Privacy Policy explains how <strong>{SITE_DOMAIN}</strong>, owned and operated by{" "}
          <strong>{LEGAL_OWNER}</strong>, domiciled in <strong>{LEGAL_LOCATION}</strong> (contact:{" "}
          <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>), collects, uses, and protects
          information when you visit our website.
        </p>
        <h2>1. Information We Collect</h2>
        <p>
          You can use our kiln firing calculator and read all studio guides without creating an
          account. When you interact with our optional online AI chat advisor, we store an anonymous
          visitor identifier, your chat messages, and clicked article links to maintain conversation
          continuity and improve our guides. Standard server logs may record browser type,
          referring page, and approximate region.
        </p>
        <h2>2. Cookies, Advertising &amp; Affiliate Links</h2>
        <p>
          {SITE_DOMAIN} uses Google AdSense to display advertisements and participates in the Amazon
          Services LLC Associates Program and Amazon EU Associates Programme. Third-party vendors,
          including Google and Amazon, may use cookies to serve relevant ads or attribute qualifying
          purchases made after clicking an affiliate link. You may opt out of personalized
          advertising through Google Ad Settings.
        </p>
        <h2>3. Data Security &amp; Your Rights</h2>
        <p>
          We do not sell personal data. You may request deletion of chat session data associated
          with your anonymous browser identifier or ask privacy questions at any time by emailing{" "}
          <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>.
        </p>
      </div>
    </div>
  );
}
