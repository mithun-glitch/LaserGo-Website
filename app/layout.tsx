import type { Metadata } from "next";
import { Space_Grotesk, Ubuntu, Space_Mono } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { GlobalLaserDot } from "@/components/GlobalLaserDot";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const ubuntu = Ubuntu({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-ubuntu",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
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
