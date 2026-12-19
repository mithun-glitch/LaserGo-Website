"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { RELEASE_CONFIG } from "@/lib/releaseConfig";

const FAQ_ITEMS = [
  {
    id: "free",
    question: "Is LaserGo free?",
    answer: "Yes. LaserGo is free to download and use on Windows.",
  },
  {
    id: "phone-app",
    question: "Does my phone need an application?",
    answer:
      "No phone app is required. Scan the QR code displayed by LaserGo on your Windows laptop to launch the controller directly in your mobile browser.",
  },
  {
    id: "connect",
    question: "How do I connect my phone?",
    answer:
      "Make sure your phone and Windows laptop are on the same local Wi-Fi network, open LaserGo on Windows, and scan the on-screen QR code with your phone.",
  },
  {
    id: "offline",
    question: "Does it work without internet?",
    answer:
      "LaserGo is designed for local network communication and requires no external server or cloud account for normal local operation once installed, as long as both devices share a local Wi-Fi network.",
  },
  {
    id: "windows",
    question: "Which Windows versions are supported?",
    answer: `LaserGo supports ${RELEASE_CONFIG.PLATFORM}.`,
  },
  {
    id: "powerpoint",
    question: "Can I use it with PowerPoint?",
    answer:
      "Yes. Laser Mode, Draw Mode, and Slide Mode are built for navigating and highlighting PowerPoint presentations on Windows.",
  },
  {
    id: "pdf",
    question: "Can I use it with PDF documents?",
    answer:
      "Yes. Use Scroll Mode, Laser Mode, and Draw Mode to pan, point, and annotate PDF documents remotely.",
  },
  {
    id: "open-source",
    question: "Is LaserGo open source?",
    answer: RELEASE_CONFIG.OPEN_SOURCE_STATUS,
  },
  {
    id: "bug",
    question: "How do I report a bug?",
    answer:
      "Bug reporting instructions and the official repository link will be posted alongside the first public release. Include your Windows version, LaserGo version, and steps to reproduce.",
  },
] as const;

export function FAQ() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      className="py-20 lg:py-24 bg-surface-container-low border-b border-outline"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 mb-10">

          <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface">
            SYSTEM INTEL &amp; FAQ
          </h2>
        </div>

        <div className="flex flex-col gap-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const buttonId = `faq-trigger-${item.id}`;
            const panelId = `faq-panel-${item.id}`;

            return (
              <div
                key={item.id}
                className={`bg-surface-container border rounded-md transition-[border-color,box-shadow] duration-panel-reveal ${isOpen
                    ? "border-primary/60 shadow-[0_0_20px_rgba(57,255,20,0.12)]"
                    : "border-outline"
                  }`}
              >
                <h3 className="m-0">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className={`w-full flex items-center justify-between gap-4 px-6 py-4 text-left select-none rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors ${isOpen ? "text-primary" : "text-on-surface hover:text-primary"
                      }`}
                  >
                    <span className="font-title text-title-md">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-primary shrink-0 transition-transform duration-panel-reveal ${isOpen ? "rotate-180" : ""
                        }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.2, 0, 0, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 pt-2 border-t border-outline/60">
                        <p className="text-body-md text-on-surface-variant">
                          {item.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
