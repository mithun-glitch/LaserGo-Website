import Image from "next/image";
import { RELEASE_CONFIG } from "@/lib/releaseConfig";

const FOOTER_LINKS = [
  { href: "#experience", label: "Experience" },
  { href: "#features", label: "Features" },
  { href: "#download", label: "Download" },
  { href: "#download", label: "Installation Guide" },
  { href: "#about", label: "About" },
  { href: "#faq", label: "FAQ" },
  { href: "#faq", label: "Contact" },
  { href: "#about", label: "Privacy Policy" },
  { href: "#about", label: "Terms of Use" },
] as const;

export function Footer() {
  return (
    <footer className="bg-surface py-16 border-t border-outline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="flex flex-col gap-3">
            <Image
              src="/images/lasergo-logo.png"
              alt="LASERGO"
              width={1600}
              height={932}
              className="h-12 w-auto object-contain rounded-sm self-start"
            />
            <p className="font-mono text-label-sm text-primary uppercase tracking-widest">
              MAKE EVERY POINT COUNT.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-6 gap-y-3"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-body text-body-sm text-on-surface-variant hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-6 border-t border-outline flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <span className="font-mono text-label-sm text-on-surface-variant">
            Copyright © 2026 LASERGO.
          </span>
          <span className="font-mono text-label-sm text-on-surface-variant">
            WINDOWS DESKTOP // {RELEASE_CONFIG.VERSION}
          </span>
        </div>
      </div>
    </footer>
  );
}
