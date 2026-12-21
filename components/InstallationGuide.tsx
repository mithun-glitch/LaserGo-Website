"use client";

import { useRef, useState } from "react";
import { RELEASES, RELEASE_CONFIG } from "@/lib/releaseConfig";

type TabId = "reqs" | "guide" | "trouble" | "notes";

const TABS: { id: TabId; label: string }[] = [
  { id: "reqs", label: "System Requirements" },
  { id: "guide", label: "Installation Guide" },
  { id: "trouble", label: "Troubleshooting" },
  { id: "notes", label: "Release Notes" },
];

export function InstallationGuide() {
  const [activeTab, setActiveTab] = useState<TabId>("reqs");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex = -1;
    if (e.key === "ArrowRight") nextIndex = (index + 1) % TABS.length;
    else if (e.key === "ArrowLeft")
      nextIndex = (index - 1 + TABS.length) % TABS.length;
    else if (e.key === "Home") nextIndex = 0;
    else if (e.key === "End") nextIndex = TABS.length - 1;

    if (nextIndex !== -1) {
      e.preventDefault();
      setActiveTab(TABS[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div className="lg:col-span-7 flex flex-col gap-6">
      {/* 5-Step Walkthrough */}
      <div className="bg-surface-container border border-outline rounded-lg p-6 sm:p-8 flex flex-col gap-5">
        <h3 className="font-headline text-headline-sm text-on-surface">
          Installation Walkthrough
        </h3>

        <ol className="flex flex-col gap-4">
          <li className="flex items-start gap-4 p-4 rounded bg-surface border border-outline">
            <span className="font-mono text-label-sm text-primary shrink-0 pt-0.5">
              STEP 01
            </span>
            <div>
              <div className="font-title text-title-md text-on-surface">
                DOWNLOAD
              </div>
              <p className="font-body text-body-sm text-on-surface-variant">
                Download the LaserGo Windows executable ({RELEASE_CONFIG.VERSION})
                for {RELEASE_CONFIG.PLATFORM} from the official GitHub Releases
                link.
              </p>
            </div>
          </li>
          <li className="flex items-start gap-4 p-4 rounded bg-surface border border-outline">
            <span className="font-mono text-label-sm text-primary shrink-0 pt-0.5">
              STEP 02
            </span>
            <div>
              <div className="font-title text-title-md text-on-surface">
                OPEN
              </div>
              <p className="font-body text-body-sm text-on-surface-variant">
                Locate{" "}
                <span className="font-mono text-on-surface">
                  {RELEASE_CONFIG.FILE_NAME}
                </span>{" "}
                in your Downloads folder.
              </p>
            </div>
          </li>
          <li className="flex items-start gap-4 p-4 rounded bg-surface border border-primary/35">
            <span className="font-mono text-label-sm text-primary shrink-0 pt-0.5">
              STEP 03
            </span>
            <div>
              <div className="font-title text-title-md text-on-surface">
                LAUNCH
              </div>
              <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                Open the application. If Windows displays an unrecognized-app
                warning, click{" "}
                <strong className="text-on-surface">More info</strong> to verify
                the publisher name and confirm the file came from the official
                LaserGo release page before choosing{" "}
                <strong className="text-on-surface">Run anyway</strong>.
              </p>
            </div>
          </li>
          <li className="flex items-start gap-4 p-4 rounded bg-surface border border-outline">
            <span className="font-mono text-label-sm text-primary shrink-0 pt-0.5">
              STEP 04
            </span>
            <div>
              <div className="font-title text-title-md text-on-surface">
                CONNECT
              </div>
              <p className="font-body text-body-sm text-on-surface-variant">
                Open LaserGo and scan its QR code using your smartphone.
              </p>
            </div>
          </li>
          <li className="flex items-start gap-4 p-4 rounded bg-surface border border-outline">
            <span className="font-mono text-label-sm text-secondary shrink-0 pt-0.5">
              STEP 05
            </span>
            <div>
              <div className="font-title text-title-md text-on-surface">
                START PRESENTING
              </div>
              <p className="font-body text-body-sm text-on-surface-variant">
                Your smartphone is now your wireless controller.
              </p>
            </div>
          </li>
        </ol>
      </div>

      {/* Technical Reference Tabs */}
      <div className="bg-surface-container border border-outline rounded-lg p-6 flex flex-col gap-4">
        <div
          className="flex flex-wrap gap-2 border-b border-outline pb-3"
          role="tablist"
          aria-label="Installation details"
        >
          {TABS.map((tab, index) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={`install-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`install-panel-${tab.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className={
                  isSelected
                    ? "px-3.5 py-2 rounded bg-primary text-on-primary font-mono text-label-sm uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    : "px-3.5 py-2 rounded bg-surface border border-outline text-on-surface-variant hover:text-primary hover:border-primary font-mono text-label-sm uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors"
                }
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div
          id="install-panel-reqs"
          role="tabpanel"
          aria-labelledby="install-tab-reqs"
          hidden={activeTab !== "reqs"}
          className="flex flex-col gap-2"
        >
          <p className="font-body text-body-md text-on-surface">
            OS:{" "}
            <span className="font-mono text-primary">
              {RELEASE_CONFIG.PLATFORM}
            </span>
          </p>
          <p className="font-body text-body-sm text-on-surface-variant">
            Network: Smartphone and Windows laptop connected to the same local
            Wi-Fi network. Modern mobile browser with camera QR scanner.
          </p>
        </div>

        <div
          id="install-panel-guide"
          role="tabpanel"
          aria-labelledby="install-tab-guide"
          hidden={activeTab !== "guide"}
          className="flex flex-col gap-2"
        >
          <p className="font-body text-body-md text-on-surface">
            Portable Windows Executable (
            <span className="font-mono text-primary">
              {RELEASE_CONFIG.FILE_NAME}
            </span>
            )
          </p>
          <p className="font-body text-body-sm text-on-surface-variant">
            Compatible with {RELEASE_CONFIG.PLATFORM}. Download and launch{" "}
            <span className="font-mono text-on-surface">
              {RELEASE_CONFIG.FILE_NAME}
            </span>{" "}
            on Windows, and scan the on-screen QR code with your phone.
          </p>
        </div>

        <div
          id="install-panel-trouble"
          role="tabpanel"
          aria-labelledby="install-tab-trouble"
          hidden={activeTab !== "trouble"}
          className="flex flex-col gap-2"
        >
          <p className="font-body text-body-md text-on-surface">
            Phone cannot reach laptop?
          </p>
          <p className="font-body text-body-sm text-on-surface-variant">
            Confirm both devices are on the same local Wi-Fi network (not guest
            isolation) and allow LaserGo through Windows Firewall when prompted
            on private networks.
          </p>
        </div>

        <div
          id="install-panel-notes"
          role="tabpanel"
          aria-labelledby="install-tab-notes"
          hidden={activeTab !== "notes"}
          className="flex flex-col gap-3"
        >
          {RELEASES.map((release) => (
            <div
              key={release.version}
              className="flex flex-col gap-1 pb-3 last:pb-0 border-b last:border-b-0 border-outline/60"
            >
              <p className="font-body text-body-md text-on-surface flex flex-wrap items-center gap-2">
                <span>
                  {release.name}
                  {release.releaseDate ? ` — ${release.releaseDate}` : ""}
                </span>
                {release.isLatest && (
                  <span className="px-2 py-0.5 rounded bg-primary/15 border border-primary/50 font-mono text-label-sm text-primary uppercase">
                    {release.badge}
                  </span>
                )}
              </p>
              <p className="font-body text-body-sm text-on-surface-variant">
                {release.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
