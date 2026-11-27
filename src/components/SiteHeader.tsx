"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 pointer-events-none transition-all duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] py-6 md:py-8 ${
        isScrolled ? "bg-[#08080a]/85 backdrop-blur-md py-4 md:py-5 shadow-[0_4px_24px_rgba(0,0,0,0.6)] border-b border-white/5" : "bg-transparent"
      }`}
    >
      <div className="w-full flex items-center justify-center">
        <div className="site-header__brand is-revealed is-header-ready pointer-events-auto">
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
                position: "relative"
              }}
            >
              <Image
                src="/images/logo.svg"
                alt="Atelier Noir Haute Parfumerie"
                fill
                priority
                className="object-contain"
              />
            </div>
          </Link>
        </div>
      </div>
    </header>
  );
}
