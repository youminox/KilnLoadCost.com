import Link from "next/link";
import { CLUSTERS, LEGAL_EMAIL, SITE_DOMAIN } from "@/lib/site";

export default function Footer() {
  const transactionalClusters = CLUSTERS.filter((c) => c.type === "transactional");
  const informationalClusters = CLUSTERS.filter((c) => c.type === "informational");

  return (
    <footer className="mt-16 border-t border-[#e7e0d8] bg-[#1c1917] text-[#d6d3d1]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <p className="font-display text-lg font-bold text-white">{SITE_DOMAIN}</p>
            <p className="mt-2 text-xs leading-relaxed text-[#a8a29e]">
              Independent ceramic studio firing-cost calculator, kiln load allocation guides, and
              kiln furniture comparisons for potters and small workshops.
            </p>
            <p className="mt-4 text-xs text-[#a8a29e]">
              This website is owned by{" "}
              <Link
                href="/carlos-eden-lingan-borja/"
                className="font-semibold text-white underline underline-offset-2 hover:text-[#fb923c]"
              >
                CARLOS EDEN LINGAN BORJA
              </Link>
              .
              <br />
              Contact:{" "}
              <a href={`mailto:${LEGAL_EMAIL}`} className="underline hover:text-white">
                {LEGAL_EMAIL}
              </a>
            </p>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-white">
              Kiln Furniture Reviews
            </p>
            <ul className="mt-3 space-y-2 text-xs">
              {transactionalClusters.map((c) => (
                <li key={c.id}>
                  <Link href={`/category/${c.id}/`} className="hover:text-white">
                    {c.shortName}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/reviews/" className="font-semibold text-[#fb923c] hover:underline">
                  All 50 Equipment Reviews →
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-white">
              Firing &amp; Pricing Guides
            </p>
            <ul className="mt-3 space-y-2 text-xs">
              {informationalClusters.map((c) => (
                <li key={c.id}>
                  <Link href={`/category/${c.id}/`} className="hover:text-white">
                    {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-white">
              Trust &amp; Legal
            </p>
            <ul className="mt-3 space-y-2 text-xs">
              <li><Link href="/calculator/" className="hover:text-white">Kiln Cost Calculator</Link></li>
              <li><Link href="/about/" className="hover:text-white">About &amp; Methodology</Link></li>
              <li><Link href="/affiliate-disclosure/" className="hover:text-white">Amazon Affiliate Disclosure</Link></li>
              <li><Link href="/privacy-policy/" className="hover:text-white">Privacy Policy</Link></li>
              <li><Link href="/terms-of-service/" className="hover:text-white">Terms of Service</Link></li>
              <li><Link href="/legal-notice/" className="hover:text-white">Legal Notice</Link></li>
              <li><Link href="/contact/" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-[#292524] pt-6 text-xs text-[#a8a29e] flex flex-wrap items-center justify-between gap-3">
          <p>
            © {new Date().getFullYear()} {SITE_DOMAIN}. All rights reserved.
          </p>
          <p>
            As an Amazon Associate, {SITE_DOMAIN} earns from qualifying purchases.
          </p>
        </div>
      </div>
    </footer>
  );
}
