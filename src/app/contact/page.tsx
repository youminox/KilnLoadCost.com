import type { Metadata } from "next";
import { LEGAL_EMAIL, LEGAL_LOCATION, LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact the editorial team and publisher of ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/contact/` },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-bold text-[#1c1917]">Contact {SITE_DOMAIN}</h1>
      <div className="mt-6 rounded-2xl border border-[#e7e0d8] bg-white p-6 space-y-4 text-sm text-[#44403c]">
        <p>
          Have a question about our kiln firing electricity calculator, want to submit measured kWh
          data from your studio kiln, or need to reach our publisher regarding editorial or legal
          matters?
        </p>
        <div className="rounded-xl bg-[#faf8f5] p-4 space-y-1.5 text-sm">
          <p><strong>Publisher:</strong> {LEGAL_OWNER}</p>
          <p><strong>Location:</strong> {LEGAL_LOCATION}</p>
          <p>
            <strong>Email:</strong>{" "}
            <a href={`mailto:${LEGAL_EMAIL}`} className="font-semibold text-[#9a3412] underline">
              {LEGAL_EMAIL}
            </a>
          </p>
        </div>
        <p className="text-xs text-[#78716c]">
          We respond to studio inquiries, data corrections, and partnership messages within 2–3
          business days.
        </p>
      </div>
    </div>
  );
}
