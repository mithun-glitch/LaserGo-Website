import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#39FF14",
        "on-primary": "#022100",
        "primary-container": "#095300",
        "on-primary-container": "#CBFFB6",
        secondary: "#A8FF00",
        "on-secondary": "#112000",
        "secondary-container": "#203600",
        "on-secondary-container": "#D3FF96",
        surface: "#030A04",
        "on-surface": "#F5FFF0",
        "surface-container-low": "#07130A",
        "surface-container": "#0B1B0D",
        "surface-container-high": "#141E15",
        "surface-container-highest": "#111F0D",
        "on-surface-variant": "#85967C",
        outline: "#1C3820",
        "outline-variant": "#263420",
        "neon-green": "#39FF14",
        "electric-lime": "#A8FF00",
        "laser-white": "#F5FFF0",
        "muted-green": "#547A50",
        "subtle-border": "#1C3820",
      },
      borderRadius: {
        sm: "4px",
        DEFAULT: "8px",
        md: "12px",
        lg: "16px",
        xl: "24px",
        full: "9999px",
      },
      spacing: {
        "gutter-xs": "4px",
        "gutter-sm": "8px",
        "gutter-md": "16px",
        "gutter-lg": "24px",
        "gutter-xl": "32px",
        section: "64px",
        "page-margin": "24px",
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "Space Grotesk", "sans-serif"],
        headline: ["var(--font-space-grotesk)", "Space Grotesk", "sans-serif"],
        title: ["var(--font-ubuntu)", "Ubuntu", "sans-serif"],
        body: ["var(--font-ubuntu)", "Ubuntu", "sans-serif"],
        label: ["var(--font-ubuntu)", "Ubuntu", "sans-serif"],
        mono: ["var(--font-space-mono)", "Space Mono", "monospace"],
      },
      fontSize: {
        "display-lg": [
          "64px",
          { lineHeight: "68px", letterSpacing: "-1.5px", fontWeight: "700" },
        ],
        "display-lg-mobile": [
          "32px",
          { lineHeight: "36px", letterSpacing: "-0.75px", fontWeight: "700" },
        ],
        "display-md": [
          "48px",
          { lineHeight: "54px", letterSpacing: "-1px", fontWeight: "700" },
        ],
        "display-md-mobile": [
          "28px",
          { lineHeight: "32px", letterSpacing: "-0.5px", fontWeight: "700" },
        ],
        "headline-lg": [
          "36px",
          { lineHeight: "42px", letterSpacing: "-0.5px", fontWeight: "700" },
        ],
        "headline-lg-mobile": [
          "24px",
          { lineHeight: "30px", letterSpacing: "-0.25px", fontWeight: "700" },
        ],
        "headline-md": [
          "28px",
          { lineHeight: "34px", letterSpacing: "-0.25px", fontWeight: "700" },
        ],
        "headline-sm": [
          "22px",
          { lineHeight: "28px", letterSpacing: "0px", fontWeight: "600" },
        ],
        "title-lg": [
          "20px",
          { lineHeight: "28px", letterSpacing: "0px", fontWeight: "700" },
        ],
        "title-md": [
          "16px",
          { lineHeight: "24px", letterSpacing: "0.1px", fontWeight: "700" },
        ],
        "body-lg": [
          "18px",
          { lineHeight: "28px", letterSpacing: "0px", fontWeight: "400" },
        ],
        "body-md": [
          "15px",
          { lineHeight: "24px", letterSpacing: "0.1px", fontWeight: "400" },
        ],
        "body-sm": [
          "13px",
          { lineHeight: "20px", letterSpacing: "0.15px", fontWeight: "400" },
        ],
        "label-lg": [
          "14px",
          { lineHeight: "20px", letterSpacing: "0.5px", fontWeight: "700" },
        ],
        "label-md": [
          "12px",
          { lineHeight: "16px", letterSpacing: "0.6px", fontWeight: "700" },
        ],
        "label-sm": [
          "12px",
          { lineHeight: "16px", letterSpacing: "0.8px", fontWeight: "700" },
        ],
        "mono-md": [
          "13px",
          { lineHeight: "20px", letterSpacing: "0px", fontWeight: "400" },
        ],
      },
      transitionDuration: {
        "reticle-snap": "120ms",
        "beam-sweep": "320ms",
        "panel-reveal": "280ms",
      },
      transitionDelay: {
        "reticle-snap": "0ms",
        "beam-sweep": "0ms",
        "panel-reveal": "0ms",
      },
      transitionTimingFunction: {
        "reticle-snap": "ease-out",
        "beam-sweep": "cubic-bezier(0.16, 1, 0.3, 1)",
        "panel-reveal": "cubic-bezier(0.2, 0, 0, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
