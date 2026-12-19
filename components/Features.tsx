"use client";

import { motion } from "framer-motion";

export function Features() {
  const cards = [
    {
      index: "01 | LASER MODE",
      tag: "OPTICAL POINTER",
      title: "Precision Laser Reticle",
      description:
        "Move a glowing green pointer across the laptop screen using your smartphone.",
      accent: "text-primary",
      graphic: (
        <svg className="w-full h-full" viewBox="0 0 400 176" aria-hidden="true">
          <line
            x1="0"
            y1="88"
            x2="400"
            y2="88"
            stroke="#1C3820"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          <line
            x1="200"
            y1="0"
            x2="200"
            y2="176"
            stroke="#1C3820"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          <path
            d="M 60 130 Q 140 60 230 88"
            fill="none"
            stroke="#39FF14"
            strokeWidth="2.5"
            strokeOpacity="0.7"
          />
          <circle
            cx="230"
            cy="88"
            r="28"
            fill="none"
            stroke="#39FF14"
            strokeWidth="1.5"
            strokeOpacity="0.45"
          />
          <circle cx="230" cy="88" r="14" fill="#39FF14" fillOpacity="0.2" />
          <circle cx="230" cy="88" r="6" fill="#39FF14" />
          <circle cx="230" cy="88" r="2.5" fill="#F5FFF0" />
        </svg>
      ),
    },
    {
      index: "02 | DRAW MODE",
      tag: "LIVE ANNOTATION",
      title: "Instant Screen Ink",
      description: "Draw, mark, underline and highlight important information.",
      accent: "text-secondary",
      graphic: (
        <svg className="w-full h-full" viewBox="0 0 400 176" aria-hidden="true">
          <rect x="70" y="42" width="130" height="16" rx="3" fill="#141E15" />
          <rect x="70" y="72" width="210" height="12" rx="3" fill="#141E15" />
          <path
            d="M 65 104 C 120 96, 210 96, 285 104"
            fill="none"
            stroke="#39FF14"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <ellipse
            cx="265"
            cy="78"
            rx="46"
            ry="22"
            fill="none"
            stroke="#A8FF00"
            strokeWidth="2.5"
            strokeDasharray="6 3"
          />
          <circle cx="285" cy="104" r="5" fill="#F5FFF0" />
        </svg>
      ),
    },
    {
      index: "03 | SCROLL MODE",
      tag: "REMOTE PANNING",
      title: "Smooth Document Control",
      description: "Navigate documents and presentations remotely.",
      accent: "text-primary",
      graphic: (
        <svg className="w-full h-full" viewBox="0 0 400 176" aria-hidden="true">
          <rect
            x="90"
            y="28"
            width="180"
            height="24"
            rx="4"
            fill="#0B1B0D"
            stroke="#1C3820"
          />
          <rect
            x="90"
            y="64"
            width="180"
            height="44"
            rx="4"
            fill="#141E15"
            stroke="#39FF14"
            strokeWidth="1.5"
          />
          <rect
            x="90"
            y="120"
            width="180"
            height="24"
            rx="4"
            fill="#0B1B0D"
            stroke="#1C3820"
          />
          <line
            x1="310"
            y1="32"
            x2="310"
            y2="144"
            stroke="#1C3820"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <line
            x1="310"
            y1="54"
            x2="310"
            y2="104"
            stroke="#39FF14"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <polygon points="310,20 303,32 317,32" fill="#A8FF00" />
          <polygon points="310,156 303,144 317,144" fill="#A8FF00" />
        </svg>
      ),
    },
    {
      index: "04 | SLIDE MODE",
      tag: "DECK STEPPING",
      title: "Effortless Deck Flow",
      description: "Move between presentation slides effortlessly.",
      accent: "text-secondary",
      graphic: (
        <svg className="w-full h-full" viewBox="0 0 400 176" aria-hidden="true">
          <rect
            x="44"
            y="48"
            width="88"
            height="80"
            rx="6"
            fill="#0B1B0D"
            stroke="#1C3820"
          />
          <rect
            x="156"
            y="36"
            width="108"
            height="104"
            rx="6"
            fill="#141E15"
            stroke="#39FF14"
            strokeWidth="2"
          />
          <rect
            x="288"
            y="48"
            width="88"
            height="80"
            rx="6"
            fill="#0B1B0D"
            stroke="#1C3820"
          />
          <path d="M 136 88 L 152 88" stroke="#A8FF00" strokeWidth="2" />
          <path d="M 268 88 L 284 88" stroke="#39FF14" strokeWidth="2" />
          <circle cx="210" cy="88" r="10" fill="#39FF14" fillOpacity="0.25" />
          <circle cx="210" cy="88" r="4" fill="#39FF14" />
        </svg>
      ),
    },
  ];

  return (
    <section
      id="features"
      className="py-20 lg:py-24 bg-surface border-b border-outline"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 mb-12">

          <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface text-balance">
            ONE PHONE. FOUR SUPERPOWERS.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {cards.map((card, i) => (
            <motion.article
              key={card.index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.4,
                delay: i * 0.06,
                ease: [0.2, 0, 0, 1],
              }}
              className="group bg-surface-container border border-outline rounded-lg p-6 sm:p-8 flex flex-col justify-between gap-6 hover:border-primary hover:bg-surface-container-high hover:shadow-[0_0_28px_rgba(57,255,20,0.14)] transition-[border-color,background-color,box-shadow] duration-panel-reveal"
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-label-sm ${card.accent} uppercase`}
                  >
                    {card.index}
                  </span>
                  <span className="font-mono text-label-sm text-on-surface-variant">
                    {card.tag}
                  </span>
                </div>
                <h3 className="font-headline text-headline-md text-on-surface group-hover:text-primary transition-colors">
                  {card.title}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {card.description}
                </p>
              </div>
              <div className="h-44 rounded-md bg-surface border border-outline relative overflow-hidden flex items-center justify-center laser-grid">
                {card.graphic}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
