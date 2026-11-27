"use client";

import React, { useEffect } from "react";
import Lenis from "lenis";
import { SiteHeader } from "./SiteHeader";

interface SiteShellProps {
  children: React.ReactNode;
}

export function SiteShell({ children }: SiteShellProps) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col justify-between selection:bg-[#f4f4f5] selection:text-[#08080a]">
      <SiteHeader />
      <main id="site-main" className="site-main flex-1 w-full" tabIndex={-1}>
        {children}
      </main>
    </div>
  );
}
