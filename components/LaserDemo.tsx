"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Crosshair,
  Eraser,
  Pencil,
} from "lucide-react";

type DemoMode = "laser" | "draw" | "scroll";

type TrailPoint = {
  x: number;
  y: number;
  life: number;
};

const TOTAL_SLIDES = 3;

export function LaserDemo() {
  const [mode, setMode] = useState<DemoMode>("laser");
  const [slide, setSlide] = useState(0);
  const [coords, setCoords] = useState({ x: 50, y: 50 });
  const [scrollOffset, setScrollOffset] = useState(0);
  const [reticleVisible, setReticleVisible] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const drawCanvasRef = useRef<HTMLCanvasElement>(null);
  const trailCanvasRef = useRef<HTMLCanvasElement>(null);
  const reticleRef = useRef<HTMLDivElement>(null);

  const modeRef = useRef<DemoMode>(mode);
  const isDrawingRef = useRef(false);
  const lastDrawRef = useRef<{ x: number; y: number } | null>(null);
  const trailPointsRef = useRef<TrailPoint[]>([]);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  // Sync canvas dimensions with ResizeObserver (preserving existing ink)
  useEffect(() => {
    const stage = stageRef.current;
    const drawCanvas = drawCanvasRef.current;
    const trailCanvas = trailCanvasRef.current;
    if (!stage || !drawCanvas || !trailCanvas) return;

    const syncSize = () => {
      const nextW = stage.clientWidth;
      const nextH = stage.clientHeight;
      if (nextW === 0 || nextH === 0) return;

      if (drawCanvas.width !== nextW || drawCanvas.height !== nextH) {
        const snapshot = document.createElement("canvas");
        snapshot.width = drawCanvas.width;
        snapshot.height = drawCanvas.height;
        const sCtx = snapshot.getContext("2d");
        if (sCtx && drawCanvas.width > 0 && drawCanvas.height > 0) {
          sCtx.drawImage(drawCanvas, 0, 0);
        }
        drawCanvas.width = nextW;
        drawCanvas.height = nextH;
        const dCtx = drawCanvas.getContext("2d");
        if (dCtx && snapshot.width > 0 && snapshot.height > 0) {
          dCtx.drawImage(snapshot, 0, 0, nextW, nextH);
        }
      }

      if (trailCanvas.width !== nextW || trailCanvas.height !== nextH) {
        trailCanvas.width = nextW;
        trailCanvas.height = nextH;
      }
    };

    syncSize();
    const ro = new ResizeObserver(syncSize);
    ro.observe(stage);
    return () => ro.disconnect();
  }, []);

  // Trail animation loop (respects prefers-reduced-motion)
  useEffect(() => {
    const trailCanvas = trailCanvasRef.current;
    if (!trailCanvas) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    const tCtx = trailCanvas.getContext("2d");
    if (!tCtx) return;

    let rafId = 0;

    const renderTrail = () => {
      tCtx.clearRect(0, 0, trailCanvas.width, trailCanvas.height);
      const pts = trailPointsRef.current;
      for (let i = 1; i < pts.length; i++) {
        const p0 = pts[i - 1];
        const p1 = pts[i];
        tCtx.beginPath();
        tCtx.moveTo(p0.x, p0.y);
        tCtx.lineTo(p1.x, p1.y);
        tCtx.strokeStyle = `rgba(168, 255, 0, ${p1.life * 0.55})`;
        tCtx.lineWidth = 2.5 * p1.life;
        tCtx.lineCap = "round";
        tCtx.stroke();
      }
      for (const p of pts) p.life -= 0.06;
      trailPointsRef.current = pts.filter((p) => p.life > 0);
      rafId = window.requestAnimationFrame(renderTrail);
    };

    rafId = window.requestAnimationFrame(renderTrail);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const changeSlide = useCallback((delta: number) => {
    setSlide((prev) => (prev + delta + TOTAL_SLIDES) % TOTAL_SLIDES);
    setScrollOffset(0);
  }, []);

  const clearDrawing = useCallback(() => {
    const drawCanvas = drawCanvasRef.current;
    if (!drawCanvas) return;
    const dCtx = drawCanvas.getContext("2d");
    dCtx?.clearRect(0, 0, drawCanvas.width, drawCanvas.height);
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const stage = stageRef.current;
      const drawCanvas = drawCanvasRef.current;
      const reticle = reticleRef.current;
      if (!stage || !drawCanvas || !reticle) return;

      const rect = stage.getBoundingClientRect();
      const x = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
      const y = Math.max(0, Math.min(rect.height, e.clientY - rect.top));
      const px = Math.round((x / rect.width) * 100);
      const py = Math.round((y / rect.height) * 100);

      setReticleVisible(true);
      reticle.style.left = `${x}px`;
      reticle.style.top = `${y}px`;
      setCoords({ x: px, y: py });

      if (modeRef.current === "scroll") {
        setScrollOffset(((py - 50) / 50) * -22);
      }

      if (
        modeRef.current === "draw" &&
        isDrawingRef.current &&
        lastDrawRef.current
      ) {
        const dCtx = drawCanvas.getContext("2d");
        if (dCtx) {
          dCtx.beginPath();
          dCtx.moveTo(lastDrawRef.current.x, lastDrawRef.current.y);
          dCtx.lineTo(x, y);
          dCtx.strokeStyle = "#39FF14";
          dCtx.lineWidth = 3;
          dCtx.lineCap = "round";
          dCtx.shadowColor = "#39FF14";
          dCtx.shadowBlur = 8;
          dCtx.stroke();
        }
        lastDrawRef.current = { x, y };
      }

      const pts = trailPointsRef.current;
      pts.push({ x, y, life: 1 });
      if (pts.length > 20) pts.shift();
    },
    []
  );

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (modeRef.current !== "draw") return;
      const stage = stageRef.current;
      if (!stage) return;
      const rect = stage.getBoundingClientRect();
      const x = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
      const y = Math.max(0, Math.min(rect.height, e.clientY - rect.top));
      isDrawingRef.current = true;
      lastDrawRef.current = { x, y };
      stage.setPointerCapture(e.pointerId);
    },
    []
  );

  const handlePointerUp = useCallback(() => {
    isDrawingRef.current = false;
    lastDrawRef.current = null;
  }, []);

  const handlePointerLeave = useCallback(() => {
    setReticleVisible(false);
    isDrawingRef.current = false;
    lastDrawRef.current = null;
  }, []);

  const toolbarBtnClass = (active: boolean) =>
    active
      ? "inline-flex items-center gap-2 px-4 py-2 rounded bg-primary text-on-primary font-label text-label-md uppercase tracking-wider transition-colors duration-reticle-snap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      : "inline-flex items-center gap-2 px-4 py-2 rounded bg-surface-container-low border border-outline text-on-surface hover:border-primary font-label text-label-md uppercase tracking-wider transition-colors duration-reticle-snap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary";

  const phoneModeBtnClass = (active: boolean) =>
    active
      ? "py-2.5 px-3 rounded bg-primary/15 border border-primary text-primary font-mono text-label-sm uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      : "py-2.5 px-3 rounded bg-surface-container border border-outline text-on-surface font-mono text-label-sm uppercase hover:border-primary hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary";

  return (
    <section
      id="demo"
      className="py-20 lg:py-24 bg-surface-container-low border-b border-outline"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="flex flex-col gap-3">

            <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface text-balance">
              SEE THE LASER.<br />FEEL THE CONTROL.
            </h2>
          </div>

        </div>

        {/* Interactive Control Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-t-lg bg-surface-container border border-outline border-b-0">
          <div
            className="flex flex-wrap items-center gap-2"
            role="toolbar"
            aria-label="Laser demonstration controls"
          >
            <button
              type="button"
              aria-pressed={mode === "laser"}
              onClick={() => setMode("laser")}
              className={toolbarBtnClass(mode === "laser")}
            >
              <Crosshair className="w-[18px] h-[18px]" aria-hidden="true" />
              Move pointer
            </button>
            <button
              type="button"
              aria-pressed={mode === "draw"}
              onClick={() => setMode("draw")}
              className={toolbarBtnClass(mode === "draw")}
            >
              <Pencil className="w-[18px] h-[18px]" aria-hidden="true" />
              Draw
            </button>
            <button
              type="button"
              aria-pressed={mode === "scroll"}
              onClick={() => setMode("scroll")}
              className={toolbarBtnClass(mode === "scroll")}
            >
              <ArrowUpDown className="w-[18px] h-[18px]" aria-hidden="true" />
              Scroll
            </button>
            <button
              type="button"
              onClick={clearDrawing}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded bg-surface border border-outline text-on-surface-variant hover:text-primary hover:border-primary font-mono text-label-sm uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors"
            >
              <Eraser className="w-4 h-4" aria-hidden="true" />
              Clear Ink
            </button>
          </div>

          <div className="flex items-center gap-2">

            <span
              className="px-3 py-2 font-mono text-label-sm text-primary tabular-nums"
              aria-live="polite"
            >
              0{slide + 1} / 0{TOTAL_SLIDES}
            </span>

          </div>
        </div>

        {/* Interactive Stage: Laptop + Phone Controller */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 rounded-b-lg bg-surface-container border border-outline items-stretch">
          {/* Simulated Laptop Screen */}
          <div className="lg:col-span-8 flex flex-col">
            <div
              ref={stageRef}
              onPointerMove={handlePointerMove}
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onPointerLeave={handlePointerLeave}
              aria-label="Interactive presentation slide demonstration"
              className={`relative flex-1 min-h-[340px] sm:min-h-[400px] rounded-md bg-surface border-2 border-primary/40 overflow-hidden cursor-crosshair select-none laser-grid ${mode === "draw" ? "touch-none" : ""
                }`}
            >
              {/* Slide Content Container */}
              <div
                className="relative z-10 h-full p-6 sm:p-10 flex flex-col justify-between transition-transform duration-reticle-snap"
                style={{ transform: `translateY(${scrollOffset}px)` }}
              >
                {slide === 0 && (
                  <div className="flex flex-col gap-5">
                    <div className="flex items-center justify-between border-b border-outline pb-3">
                      <span className="font-mono text-label-sm text-primary">
                        WORKING.PPTX
                      </span>
                      <span className="font-mono text-label-sm text-on-surface-variant">
                        SLIDE 01
                      </span>
                    </div>
                    <h3 className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface">
                      Wireless Laser Precision
                    </h3>
                    <p className="font-body text-body-md text-on-surface-variant max-w-xl">
                      Hover across this slide to guide the neon green laser
                      reticle. Switch to Draw Mode and drag to annotate key
                      points in real time.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                      <div className="p-4 rounded bg-surface-container border border-outline">
                        <div className="font-mono text-label-sm text-primary mb-1">
                          01 // POINTER
                        </div>
                        <div className="font-body text-body-sm text-on-surface">
                          Instant cursor tracking
                        </div>
                      </div>
                      <div className="p-4 rounded bg-surface-container border border-outline">
                        <div className="font-mono text-label-sm text-secondary mb-1">
                          02 // ANNOTATE
                        </div>
                        <div className="font-body text-body-sm text-on-surface">
                          Live neon ink strokes
                        </div>
                      </div>
                      <div className="p-4 rounded bg-surface-container border border-outline">
                        <div className="font-mono text-label-sm text-primary mb-1">
                          03 // NAVIGATE
                        </div>
                        <div className="font-body text-body-sm text-on-surface">
                          Zero-touch slide flow
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {slide === 1 && (
                  <div className="flex flex-col gap-5">
                    <div className="flex items-center justify-between border-b border-outline pb-3">
                      <span className="font-mono text-label-sm text-primary">
                        WORKING.PPTX
                      </span>
                      <span className="font-mono text-label-sm text-on-surface-variant">
                        SLIDE 02
                      </span>
                    </div>
                    <h3 className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface">
                      Scroll &amp; Document Flow
                    </h3>
                    <p className="font-body text-body-md text-on-surface-variant max-w-xl">
                      In Scroll Mode, move up and down across the stage to pan
                      smoothly through long-form briefs and PDFs.
                    </p>
                    <div className="flex flex-col gap-3 p-4 rounded bg-surface-container border border-outline">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-label-sm text-primary">
                          SECTION A // ARCHITECTURE
                        </span>
                        <span className="font-mono text-label-sm text-on-surface-variant">
                          ACTIVE
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-surface-container-high overflow-hidden">
                        <div className="h-full w-3/4 bg-primary" />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-label-sm text-secondary">
                          SECTION B // LOCAL WI-FI
                        </span>
                        <span className="font-mono text-label-sm text-on-surface-variant">
                          READY
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {slide === 2 && (
                  <div className="flex flex-col gap-5">
                    <div className="flex items-center justify-between border-b border-outline pb-3">
                      <span className="font-mono text-label-sm text-primary">
                        WORKING.PPTX
                      </span>
                      <span className="font-mono text-label-sm text-on-surface-variant">
                        SLIDE 03
                      </span>
                    </div>
                    <h3 className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface">
                      Zero Phone App Required
                    </h3>
                    <p className="font-body text-body-md text-on-surface-variant max-w-xl">
                      Scan the QR code from LaserGo on Windows and start
                      presenting immediately from your mobile browser over your
                      local network.
                    </p>
                    <div className="p-4 rounded bg-surface-container border border-primary/40 flex items-center justify-between">
                      <span className="font-title text-title-md text-on-surface">
                        Ready for Windows
                      </span>
                      <span className="font-mono text-label-sm text-primary">
                        FREE DOWNLOAD
                      </span>
                    </div>
                  </div>
                )}

                <div className="pt-4 flex items-center justify-between text-on-surface-variant font-mono text-label-sm">
                  <span>
                    MODE:{" "}
                    <span className="text-primary">{mode.toUpperCase()}</span>
                  </span>
                  <span>
                    {mode === "draw"
                      ? "Click & drag to draw"
                      : mode === "scroll"
                        ? "Move vertically to scroll"
                        : "Move pointer to aim laser"}
                  </span>
                </div>
              </div>

              {/* Interactive Draw & Trail Canvas */}
              <canvas
                ref={drawCanvasRef}
                className="absolute inset-0 w-full h-full z-20 pointer-events-none"
                aria-hidden="true"
              />
              <canvas
                ref={trailCanvasRef}
                className="absolute inset-0 w-full h-full z-30 pointer-events-none"
                aria-hidden="true"
              />

              {/* Glowing Laser Reticle inside Demo */}
              <div
                ref={reticleRef}
                aria-hidden="true"
                className={`absolute z-40 pointer-events-none transition-opacity duration-reticle-snap ${reticleVisible ? "opacity-100" : "opacity-0"
                  }`}
                style={{ transform: "translate(-50%, -50%)" }}
              >
                <div className="w-8 h-8 rounded-full border border-primary/70 flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-primary shadow-[0_0_18px_rgba(57,255,20,1)]" />
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Phone Controller Mockup */}
          <div className="lg:col-span-4 flex flex-col justify-between bg-surface border border-outline rounded-lg p-5">
            <div className="flex items-center justify-between border-b border-outline pb-3 mb-4">
              <span className="font-mono text-label-sm text-primary">
                PHONE CONTROLLER
              </span>
              <span
                className="px-2 py-0.5 rounded bg-primary/15 border border-primary/40 font-mono text-label-sm text-primary"
                aria-live="polite"
              >
                {mode.toUpperCase()}
              </span>
            </div>

            {/* Phone Touchpad Mirror */}
            <div className="flex-1 min-h-[150px] rounded-md bg-surface-container-low border border-primary/30 relative flex flex-col items-center justify-center p-4 mb-4 laser-grid overflow-hidden">
              <div
                className="w-4 h-4 rounded-full bg-primary shadow-[0_0_16px_rgba(57,255,20,0.9)] transition-transform duration-reticle-snap"
                style={{
                  transform: `translate(${(coords.x - 50) * 0.7}px, ${(coords.y - 50) * 0.4}px)`,
                }}
              />
              <span className="mt-3 font-mono text-label-sm text-on-surface-variant text-center">
                LIVE POINTER TELEMETRY
              </span>
              <span className="font-mono text-label-sm text-primary tabular-nums mt-1">
                X: {coords.x}% Y: {coords.y}%
              </span>
            </div>

            {/* Phone Action Grid */}
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                aria-pressed={mode === "laser"}
                onClick={() => setMode("laser")}
                className={phoneModeBtnClass(mode === "laser")}
              >
                Laser
              </button>
              <button
                type="button"
                aria-pressed={mode === "draw"}
                onClick={() => setMode("draw")}
                className={phoneModeBtnClass(mode === "draw")}
              >
                Draw
              </button>
              <button
                type="button"
                onClick={() => changeSlide(-1)}
                className="py-2.5 px-3 rounded bg-surface-container border border-outline text-on-surface font-mono text-label-sm uppercase hover:border-primary hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Prev Slide
              </button>
              <button
                type="button"
                onClick={() => changeSlide(1)}
                className="py-2.5 px-3 rounded bg-surface-container border border-outline text-on-surface font-mono text-label-sm uppercase hover:border-primary hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Next Slide
              </button>
            </div>
          </div>
        </div>
      </div>
    </section >
  );
}
