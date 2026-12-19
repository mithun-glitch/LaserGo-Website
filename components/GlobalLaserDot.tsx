"use client";

import { useEffect, useRef } from "react";

export function GlobalLaserDot() {
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    if (!dot) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointerQuery = window.matchMedia("(pointer: fine)");
    if (motionQuery.matches || !pointerQuery.matches) return;

    let rafId: number | null = null;
    let nextX = 0;
    let nextY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      nextX = e.clientX;
      nextY = e.clientY;
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        dot.style.opacity = "0.75";
        dot.style.left = `${nextX}px`;
        dot.style.top = `${nextY}px`;
        rafId = null;
      });
    };

    const handleMouseLeave = () => {
      dot.style.opacity = "0";
    };

    document.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className="fixed top-0 left-0 w-3 h-3 rounded-full bg-primary shadow-[0_0_16px_rgba(57,255,20,0.95)] pointer-events-none z-50 opacity-0 transition-opacity duration-reticle-snap hidden lg:block"
      style={{ transform: "translate(-50%, -50%)" }}
    />
  );
}
