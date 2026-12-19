import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { GlobalLaserDot } from "@/components/GlobalLaserDot";

const spaceGrotesk = localFont({
  src: "./fonts/space-grotesk.woff2",
  weight: "600 700",
  style: "normal",
  variable: "--font-space-grotesk",
  display: "swap",
});

const ubuntu = localFont({
  src: [
    { path: "./fonts/ubuntu-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/ubuntu-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-ubuntu",
  display: "swap",
});

const spaceMono = localFont({
  src: [
    { path: "./fonts/space-mono-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/space-mono-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-space-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "LASERGO — Neon Laser Experience",
  description:
    "Turn your smartphone into a wireless laser pointer and presentation controller for Windows. Move, draw, scroll and navigate presentations over your local network.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${spaceGrotesk.variable} ${ubuntu.variable} ${spaceMono.variable}`}
    >
      <body className="bg-surface text-on-surface font-body antialiased selection:bg-primary selection:text-on-primary overflow-x-hidden">
        <MotionProvider>
          <GlobalLaserDot />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
