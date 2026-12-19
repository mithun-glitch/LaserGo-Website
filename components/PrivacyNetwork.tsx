import { ArrowDown, Laptop, Smartphone, Wifi } from "lucide-react";

const POINTS = [
  {
    label: "01 // LOCAL COMM",
    text: "Designed for local network communication.",
  },
  {
    label: "02 // QR PAIRING",
    text: "QR-based device connection.",
  },
  {
    label: "03 // ZERO ACCOUNTS",
    text: "No cloud account required for the core workflow.",
  },
  {
    label: "04 // NO EXTERNAL SERVER",
    text: "No external server required for normal local operation.",
  },
] as const;

export function PrivacyNetwork() {
  return (
    <section
      aria-labelledby="network-heading"
      className="py-20 lg:py-24 bg-surface-container-low border-b border-outline"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 mb-12 text-center items-center">

          <h2
            id="network-heading"
            className="font-display text-display-md-mobile md:text-display-md text-on-surface text-balance max-w-3xl"
          >
            YOUR DEVICES. YOUR NETWORK. YOUR CONTROL.
          </h2>
        </div>

        {/* Network Visualization */}
        <div className="p-8 rounded-lg bg-surface border border-outline mb-10">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-center text-center">
            <div className="p-5 rounded-lg bg-surface-container border border-primary/40 flex flex-col items-center gap-2">
              <Smartphone className="w-8 h-8 text-primary" aria-hidden="true" />
              <span className="font-title text-title-md text-on-surface">
                Smartphone
              </span>
              <span className="font-mono text-label-sm text-on-surface-variant">
                MOBILE BROWSER
              </span>
            </div>

            <div className="flex items-center justify-center">
              <div className="h-1 w-full bg-gradient-to-r from-primary/30 via-primary to-primary/30 hidden md:block" />
              <ArrowDown
                className="w-6 h-6 text-primary md:hidden"
                aria-hidden="true"
              />
            </div>

            <div className="p-5 rounded-lg bg-surface-container border border-secondary/40 flex flex-col items-center gap-2 shadow-[0_0_24px_rgba(168,255,0,0.1)]">
              <Wifi className="w-8 h-8 text-secondary" aria-hidden="true" />
              <span className="font-title text-title-md text-on-surface">
                Local Wi-Fi
              </span>
              <span className="font-mono text-label-sm text-secondary">
                DIRECT LINK
              </span>
            </div>

            <div className="flex items-center justify-center">
              <div className="h-1 w-full bg-gradient-to-r from-primary/30 via-primary to-primary/30 hidden md:block" />
              <ArrowDown
                className="w-6 h-6 text-primary md:hidden"
                aria-hidden="true"
              />
            </div>

            <div className="p-5 rounded-lg bg-surface-container border border-primary/40 flex flex-col items-center gap-2">
              <Laptop className="w-8 h-8 text-primary" aria-hidden="true" />
              <span className="font-title text-title-md text-on-surface">
                Windows Laptop
              </span>
              <span className="font-mono text-label-sm text-on-surface-variant">
                LASERGO HOST
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {POINTS.map((point) => (
            <div
              key={point.label}
              className="p-6 rounded-lg bg-surface-container border border-outline flex flex-col gap-2"
            >
              <span className="font-mono text-label-sm text-primary">
                {point.label}
              </span>
              <p className="font-body text-body-md text-on-surface">
                {point.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
