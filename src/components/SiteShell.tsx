"use client";

import React, { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { SiteHeader } from "./SiteHeader";

interface SiteShellProps {
  children: React.ReactNode;
}

export function SiteShell({ children }: SiteShellProps) {
  const pathname = usePathname();

  useEffect(() => {
    // Homepage is a 100svh locked carousel; never run Lenis on `/`
    if (pathname === "/") return;

    // Preserve native compositor scrolling on touch devices and when reduced motion is preferred
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isCoarsePointer || prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      infinite: false,
    });

    let rafId = 0;
    let destroyed = false;

    const raf = (time: number) => {
      if (destroyed) return;
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };

    const start = () => {
      if (!destroyed && !rafId) {
        rafId = requestAnimationFrame(raf);
      }
    };

    const stop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        stop();
      } else {
        start();
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    start();

    return () => {
      destroyed = true;
      stop();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      lenis.destroy();
    };
  }, [pathname]);

  return (
    <div className="relative min-h-screen flex flex-col justify-between selection:bg-[#f4f4f5] selection:text-[#08080a]">
      <SiteHeader />
      <main id="site-main" className="site-main flex-1 w-full" tabIndex={-1}>
        {children}
      </main>
    </div>
  );
}
