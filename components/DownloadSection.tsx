"use client";

import { useState } from "react";
import { Clock, Download } from "lucide-react";
import { HAS_DOWNLOAD_URL, RELEASE_CONFIG } from "@/lib/releaseConfig";
import { InstallationGuide } from "@/components/InstallationGuide";

export function DownloadSection() {
  const [statusText, setStatusText] = useState(
    HAS_DOWNLOAD_URL
      ? `READY // GITHUB RELEASE ${RELEASE_CONFIG.VERSION}`
      : "COMING SOON // PENDING RELEASE"
  );
  const [percentText, setPercentText] = useState(
    HAS_DOWNLOAD_URL ? "100%" : "SOON"
  );
  const [progressScale, setProgressScale] = useState(
    HAS_DOWNLOAD_URL ? 1 : 0.25
  );

  const handleDownloadClick = () => {
    if (!HAS_DOWNLOAD_URL) return;
    setStatusText("STARTING DOWNLOAD...");
    setPercentText("0%");
    setProgressScale(0.15);
    window.setTimeout(() => {
      setStatusText(`FETCHING ${RELEASE_CONFIG.FILE_NAME.toUpperCase()}...`);
      setPercentText("65%");
      setProgressScale(0.65);
    }, 350);
    window.setTimeout(() => {
      setStatusText(`DOWNLOAD STARTED // ${RELEASE_CONFIG.FILE_NAME.toUpperCase()}`);
      setPercentText("100%");
      setProgressScale(1);
    }, 800);
  };

  return (
    <section
      id="download"
      className="py-20 lg:py-24 bg-surface border-b border-outline"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 mb-12">

          <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface text-balance">
            READY TO POWER UP?
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Download Card */}
          <article className="lg:col-span-5 bg-surface-container border border-primary/40 rounded-lg p-6 sm:p-8 flex flex-col gap-6 shadow-[0_0_40px_rgba(57,255,20,0.1)]">
            <header className="flex flex-col gap-2">
              <span className="font-mono text-label-sm text-primary uppercase">
                WINDOWS RELEASE DISTRIBUTION
              </span>
              <h3 className="font-display text-headline-md text-on-surface">
                LASERGO FOR WINDOWS
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Everything you need to take control of your presentations.
              </p>
            </header>

            {/* Primary Download CTA — disabled cleanly when DOWNLOAD_URL is empty */}
            {HAS_DOWNLOAD_URL ? (
              <a
                href={RELEASE_CONFIG.DOWNLOAD_URL}
                download={RELEASE_CONFIG.FILE_NAME}
                rel="noopener noreferrer"
                onClick={handleDownloadClick}
                className="btn-laser-sweep relative overflow-hidden w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded bg-primary text-on-primary font-label text-label-lg uppercase tracking-wider shadow-[0_0_24px_rgba(57,255,20,0.4)] hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-[background-color,box-shadow] duration-reticle-snap"
              >
                <Download className="w-5 h-5" aria-hidden="true" />
                <span>DOWNLOAD LASERGO</span>
              </a>
            ) : (
              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded bg-surface-container-high border border-outline text-on-surface-variant font-label text-label-lg uppercase tracking-wider cursor-not-allowed opacity-85"
                >
                  <Clock className="w-5 h-5" aria-hidden="true" />
                  <span>COMING SOON</span>
                </button>
                <p className="font-body text-body-sm text-on-surface-variant text-center">
                  The verified Windows download will be enabled here once the
                  official release is published.
                </p>
              </div>
            )}

            {/* Futuristic Installation Progress Illustration */}
            <div className="p-4 rounded bg-surface border border-outline flex flex-col gap-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-label-sm text-primary">
                  {statusText}
                </span>
                <span className="font-mono text-label-sm text-on-surface-variant tabular-nums shrink-0">
                  {percentText}
                </span>
              </div>
              <div className="h-2 rounded-full bg-surface-container-high overflow-hidden">
                <div
                  className="h-full w-full bg-gradient-to-r from-primary to-secondary transition-transform duration-panel-reveal origin-left"
                  style={{ transform: `scaleX(${progressScale})` }}
                />
              </div>
              <div className="flex items-center justify-between font-mono text-label-sm text-on-surface-variant">
                <span>FORMAT: {RELEASE_CONFIG.FILE_FORMAT}</span>
                <span>PRICE: FREE</span>
              </div>
            </div>

            {/* Metadata from Centralized Config */}
            <dl className="grid grid-cols-2 gap-3 pt-2 border-t border-outline">
              <div className="p-3 rounded bg-surface-container-low border border-outline">
                <dt className="font-mono text-label-sm text-on-surface-variant">
                  Version
                </dt>
                <dd className="font-mono text-mono-md text-on-surface mt-0.5">
                  {RELEASE_CONFIG.VERSION}
                </dd>
              </div>
              <div className="p-3 rounded bg-surface-container-low border border-outline">
                <dt className="font-mono text-label-sm text-on-surface-variant">
                  File size
                </dt>
                <dd className="font-mono text-mono-md text-on-surface mt-0.5">
                  {RELEASE_CONFIG.FILE_SIZE}
                </dd>
              </div>
              <div className="p-3 rounded bg-surface-container-low border border-outline col-span-2">
                <dt className="font-mono text-label-sm text-on-surface-variant">
                  Platform
                </dt>
                <dd className="font-mono text-mono-md text-on-surface mt-0.5">
                  {RELEASE_CONFIG.PLATFORM}
                </dd>
              </div>
              <div className="p-3 rounded bg-surface-container-low border border-outline">
                <dt className="font-mono text-label-sm text-on-surface-variant">
                  File format
                </dt>
                <dd className="font-mono text-mono-md text-primary mt-0.5">
                  {RELEASE_CONFIG.FILE_FORMAT}
                </dd>
              </div>
              <div className="p-3 rounded bg-surface-container-low border border-outline">
                <dt className="font-mono text-label-sm text-on-surface-variant">
                  Release date
                </dt>
                <dd className="font-mono text-mono-md text-on-surface mt-0.5">
                  {RELEASE_CONFIG.RELEASE_DATE}
                </dd>
              </div>
            </dl>


          </article>

          {/* Right Column: 5-Step Walkthrough + Technical Tabs */}
          <InstallationGuide />
        </div>
      </div>
    </section>
  );
}
