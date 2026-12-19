"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowDown, Download } from "lucide-react";
import { motion } from "framer-motion";
import { HAS_DOWNLOAD_URL, RELEASE_CONFIG } from "@/lib/releaseConfig";

export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    type Particle = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
    };

    let particles: Particle[] = [];
    let rafId = 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      particles = Array.from({ length: 32 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 1.8 + 0.8,
      }));
    };

    resize();
    window.addEventListener("resize", resize);

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "rgba(57, 255, 20, 0.45)";
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="experience"
      className="relative min-h-[calc(100svh-5rem)] lg:min-h-[calc(100vh-5rem)] flex items-center overflow-hidden laser-grid border-b border-outline"
    >
      {/* Particle Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      />

      {/* Diagonal Laser Beams & Scanning Line */}
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -top-24 -left-24 w-[700px] h-1 bg-gradient-to-r from-transparent via-primary to-transparent rotate-[22deg] opacity-40 animate-beam" />
        <div className="absolute top-1/3 -right-24 w-[800px] h-1 bg-gradient-to-r from-transparent via-secondary to-transparent -rotate-[16deg] opacity-30 animate-beam" />
        <div className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/60 to-transparent animate-scanline" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[620px] rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 w-full">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl flex flex-col gap-6"
        >
          {/* Prominent Uploaded Logo */}
          <div className="inline-flex items-center gap-4">
            <Image
              src="/images/lasergo-logo.png"
              alt="LASERGO"
              width={1600}
              height={932}
              priority
              className="h-14 sm:h-16 w-auto object-contain rounded border border-primary/30 shadow-[0_0_24px_rgba(57,255,20,0.2)]"
            />

          </div>

          <div className="flex flex-col gap-3">
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface tracking-tight text-balance">
              POINT.
              <br className="hidden sm:inline" /> CONTROL.
              <br className="hidden sm:inline" />{" "}
              <span className="text-primary">PRESENT.</span>
            </h1>
            <p className="font-headline text-headline-sm text-secondary">
              Your phone is now the pointer.
            </p>
          </div>

          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            Turn your smartphone into a wireless laser pointer and presentation
            controller. Move, draw, scroll and navigate your presentations
            without touching your laptop.
          </p>

          {/* Hero CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href={HAS_DOWNLOAD_URL ? RELEASE_CONFIG.DOWNLOAD_URL : "#download"}
              download={HAS_DOWNLOAD_URL ? RELEASE_CONFIG.FILE_NAME : undefined}
              rel={HAS_DOWNLOAD_URL ? "noopener noreferrer" : undefined}
              className="btn-laser-sweep relative overflow-hidden inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded bg-primary text-on-primary font-label text-label-lg uppercase tracking-wider shadow-[0_0_28px_rgba(57,255,20,0.45)] hover:bg-secondary hover:shadow-[0_0_36px_rgba(168,255,0,0.6)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-[transform,background-color,box-shadow] duration-reticle-snap"
            >
              <Download className="w-5 h-5" aria-hidden="true" />
              <span>DOWNLOAD FOR WINDOWS</span>
            </a>

            <a
              href="#demo"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded bg-surface-container border border-primary/40 text-primary font-label text-label-lg uppercase tracking-wider hover:bg-primary/10 hover:border-primary active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-[transform,background-color,border-color] duration-reticle-snap"
            >
              <span>EXPLORE LASERGO</span>
              <ArrowDown className="w-[18px] h-[18px]" aria-hidden="true" />
            </a>
          </div>

          {/* Small Product Labels */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-surface-container border border-outline font-mono text-label-sm text-on-surface">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              FREE TO DOWNLOAD
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-surface-container border border-outline font-mono text-label-sm text-on-surface">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              WINDOWS DESKTOP APPLICATION
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-surface-container border border-outline font-mono text-label-sm text-on-surface">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
              NO PHONE APP REQUIRED
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
