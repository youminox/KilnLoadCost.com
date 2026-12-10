import type { Metadata } from "next";
import { LEGAL_EMAIL, LEGAL_LOCATION, LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service for ${SITE_DOMAIN}, operated by ${LEGAL_OWNER}.`,
  alternates: { canonical: `${SITE_URL}/terms-of-service/` },
};

export default function TermsOfServicePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-[#1c1917]">Terms of Service</h1>
      <div className="prose prose-stone mt-6 max-w-none">
        <p>
          By accessing <strong>{SITE_DOMAIN}</strong>, owned and operated by{" "}
          <strong>{LEGAL_OWNER}</strong> ({LEGAL_LOCATION}, email:{" "}
          <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>), you agree to these Terms of Service.
        </p>
        <h2>1. Informational &amp; Estimation Purpose Only</h2>
        <p>
          All kiln electricity calculators, kWh tables, cone firing schedules, and equipment reviews
          on {SITE_DOMAIN} are provided for educational and studio budgeting purposes. Actual
          electricity bills vary with element age, line voltage, ambient temperature, firebrick
          condition, and utility rate structures. Always follow your kiln manufacturer&apos;s manual
          and consult a licensed electrician for 240V/208V circuit installation or subpanel energy
          monitor wiring.
        </p>
        <h2>2. Intellectual Property</h2>
        <p>
          All original text, calculator software, data tables, and visual assets published on{" "}
          {SITE_DOMAIN} are the property of {LEGAL_OWNER} and may not be republished in bulk without
          written permission.
        </p>
        <h2>3. External Links &amp; Limitation of Liability</h2>
        <p>
          {SITE_DOMAIN} links to Amazon and third-party resources for convenience. We are not
          responsible for third-party pricing, product availability, or shipping terms, and are not
          liable for kiln damage, glazed ware defects, or electrical issues arising from studio
          operations.
        </p>
      </div>
    </div>
  );
}
