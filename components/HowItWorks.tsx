"use client";

import { Laptop, Smartphone } from "lucide-react";
import { motion } from "framer-motion";

const STEPS = [
  {
    number: "01",
    badge: "STEP 01",
    title: "01. LAUNCH",
    description: "Open LaserGo on your Windows laptop.",
    highlight: false,
  },
  {
    number: "02",
    badge: "STEP 02",
    title: "02. SCAN",
    description: "Scan the QR code displayed by LaserGo using your phone.",
    highlight: false,
  },
  {
    number: "03",
    badge: "STEP 03",
    title: "03. CONNECT",
    description:
      "Connect your phone and laptop through the same local network.",
    highlight: false,
  },
  {
    number: "04",
    badge: "ACTIVE",
    title: "04. CONTROL",
    description: "Start moving, drawing, scrolling and navigating.",
    highlight: true,
  },
] as const;

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-20 lg:py-24 bg-surface-container-low border-b border-outline"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 mb-12">

          <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface text-balance">
            FROM ZERO TO LASER IN SECONDS.
          </h2>
        </div>

        {/* 4-Step Activation Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.35,
                delay: i * 0.06,
                ease: [0.2, 0, 0, 1],
              }}
              className={
                step.highlight
                  ? "bg-surface-container border border-primary/50 rounded-lg p-6 flex flex-col gap-4 relative shadow-[0_0_24px_rgba(57,255,20,0.12)]"
                  : "bg-surface-container border border-outline rounded-lg p-6 flex flex-col gap-4 relative"
              }
            >
              <div className="flex items-center justify-between">
                <span
                  className={
                    step.highlight
                      ? "inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary text-on-primary font-mono text-label-lg font-bold"
                      : "inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary/15 border border-primary font-mono text-label-lg text-primary"
                  }
                >
                  {step.number}
                </span>
                <span
                  className={`font-mono text-label-sm ${step.highlight ? "text-primary" : "text-on-surface-variant"
                    }`}
                >
                  {step.badge}
                </span>
              </div>
              <h3 className="font-headline text-title-lg text-on-surface">
                {step.title}
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Phone & Laptop Connection Diagram */}
        <div className="mt-8 p-6 rounded-lg bg-surface border border-outline flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-md bg-surface-container border border-primary/40 flex items-center justify-center text-primary">
              <Smartphone className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <div className="font-title text-title-md text-on-surface">
                Smartphone Browser
              </div>
              <div className="font-mono text-label-sm text-on-surface-variant">
                QR PAIRING // NO APP
              </div>
            </div>
          </div>

          <div className="flex-1 w-full md:w-auto flex items-center justify-center gap-3 px-4">
            <div className="h-1 flex-1 bg-gradient-to-r from-primary/20 via-primary to-primary/20" />
            <span className="px-3 py-1 rounded-full bg-surface-container border border-primary/40 font-mono text-label-sm text-primary whitespace-nowrap">
              QR + LOCAL WI-FI
            </span>
            <div className="h-1 flex-1 bg-gradient-to-r from-primary/20 via-secondary to-primary/20" />
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-md bg-surface-container border border-primary/40 flex items-center justify-center text-primary">
              <Laptop className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <div className="font-title text-title-md text-on-surface">
                Windows Laptop
              </div>
              <div className="font-mono text-label-sm text-on-surface-variant">
                LASERGO DESKTOP HOST
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
