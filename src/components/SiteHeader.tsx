"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [allowBlur, setAllowBlur] = useState(true);
  const scrolledRef = useRef(false);

  useEffect(() => {
    const cores = typeof navigator !== "undefined" ? navigator.hardwareConcurrency || 4 : 4;
    if (cores <= 4) {
      setAllowBlur(false);
    }

    let rafId = 0;
    const sync = () => {
      rafId = 0;
      const next = window.scrollY > 40;
      if (next !== scrolledRef.current) {
        scrolledRef.current = next;
        setIsScrolled(next);
      }
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(sync);
      }
    };

    sync();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className="fixed top-0 left-0 w-full z-50 pointer-events-none py-5 md:py-7">
      {/* Compositor-only scrolled obsidian glass backdrop (zero padding/layout animation) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 border-b border-white/5 shadow-[0_4px_24px_rgba(0,0,0,0.6)] transition-opacity duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] ${
          allowBlur ? "bg-[#08080a]/90 backdrop-blur-[6px]" : "bg-[#08080a]/95"
        } ${isScrolled ? "opacity-100" : "opacity-0"}`}
      />

      <div className="relative w-full flex items-center justify-center">
        <div
          className={`site-header__brand is-revealed is-header-ready pointer-events-auto transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] ${
            isScrolled ? "scale-[0.92] -translate-y-0.5" : "scale-100 translate-y-0"
          }`}
        >
          <Link
            href="/"
            aria-label="Atelier Noir Homepage"
            className="group block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105 active:scale-95"
          >
            <div
              className="site-header__logo-svg"
              style={{
                width: "clamp(130px, 10vw, 155px)",
                height: "clamp(36px, 3.5vw, 42px)",
                position: "relative",
              }}
            >
              <Image
                src="/images/logo.svg"
                alt="Atelier Noir Haute Parfumerie"
                fill
                priority
                fetchPriority="high"
                className="object-contain"
              />
            </div>
          </Link>
        </div>
      </div>
    </header>
  );
}
