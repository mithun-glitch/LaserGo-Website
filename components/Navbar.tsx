"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { HAS_DOWNLOAD_URL, RELEASE_CONFIG } from "@/lib/releaseConfig";

const NAV_LINKS = [
  { href: "#experience", label: "Experience" },
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#download", label: "Download" },
  { href: "#about", label: "About" },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-surface/80 border-b border-outline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Left: Official LASERGO Logo */}
        <a
          href="#experience"
          className="flex items-center gap-3 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
          aria-label="LASERGO Home"
        >
          <Image
            src="/images/lasergo-logo.png"
            alt="LASERGO"
            width={1600}
            height={932}
            priority
            className="h-10 sm:h-11 w-auto object-contain rounded-sm"
          />
        </a>

        {/* Center: Desktop Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-8"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label text-label-lg text-on-surface-variant hover:text-primary transition-colors duration-reticle-snap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded px-1"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Version Placeholder + Glowing Download Button + Mobile Toggle */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <span className="hidden sm:inline-flex items-center px-2.5 py-1 rounded bg-surface-container border border-outline font-mono text-label-sm text-on-surface-variant">
            {RELEASE_CONFIG.VERSION}
          </span>
          <a
            href={HAS_DOWNLOAD_URL ? RELEASE_CONFIG.DOWNLOAD_URL : "#download"}
            download={HAS_DOWNLOAD_URL ? RELEASE_CONFIG.FILE_NAME : undefined}
            rel={HAS_DOWNLOAD_URL ? "noopener noreferrer" : undefined}
            className="btn-laser-sweep relative overflow-hidden inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg uppercase tracking-wider shadow-[0_0_20px_rgba(57,255,20,0.4)] hover:bg-secondary hover:shadow-[0_0_28px_rgba(168,255,0,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-[background-color,box-shadow] duration-reticle-snap"
          >
            <span>Download</span>
          </a>
          <button
            type="button"
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded bg-surface-container border border-outline text-on-surface hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-reticle-snap"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
            className="lg:hidden overflow-hidden border-t border-outline bg-surface-container-low"
          >
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col gap-2 px-4 py-4"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2 font-label text-label-lg text-on-surface hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded px-1 transition-colors duration-reticle-snap"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3 mt-1 border-t border-outline flex items-center justify-between gap-4">
                <span className="font-mono text-label-sm text-on-surface-variant">
                  RELEASE: {RELEASE_CONFIG.VERSION}
                </span>
                <span className="font-mono text-label-sm text-primary">
                  WINDOWS {RELEASE_CONFIG.FILE_FORMAT}
                </span>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
