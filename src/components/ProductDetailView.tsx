"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ProductDetail } from "@/data/products";
import { PhotoSlider } from "./PhotoSlider";

interface ProductDetailViewProps {
  product: ProductDetail;
  allProducts: ProductDetail[];
}

export function ProductDetailView({ product }: ProductDetailViewProps) {
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const jarRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);

  const [isBottleHovered, setIsBottleHovered] = useState(false);

  const runtimeRef = useRef({
    targetRotX: 0,
    targetRotY: 0,
    currentRotX: 0,
    currentRotY: 0,
    tiltRafId: 0,
    lastTiltTime: 0,
    tiltEnabled: true,
    isHeroInView: true,
    stageRect: null as DOMRect | null,
    maxScroll: 400,
    lastProgress: -1,
    scrollRafId: 0,
  });

  // Exact layout calculation for title fall and meta shift
  const updateLayout = useCallback(() => {
    const stage = stageRef.current;
    const title = titleRef.current;
    const meta = metaRef.current;
    const jar = jarRef.current;
    if (!stage || !title || !meta || !jar) return;

    runtimeRef.current.stageRect = stage.getBoundingClientRect();
    runtimeRef.current.maxScroll = Math.max(1, window.innerHeight * 0.4);

    meta.style.top = "";
    stage.style.removeProperty("--ph-title-rest-y");
    stage.style.removeProperty("--ph-title-fit");

    const isMobile = window.matchMedia("(max-width: 1024px)").matches;
    const cs = getComputedStyle(stage);
    const jarTop = jar.offsetTop;
    const jarScaleFrom = parseFloat(cs.getPropertyValue("--ph-jar-scale-from")) || 1;
    const safeTop =
      (parseFloat(cs.getPropertyValue("--header-safe-top")) || 0) +
      16 +
      (isMobile ? meta.offsetHeight + 16 : 0);
    const jarUpper = jarTop - (jar.offsetHeight * (jarScaleFrom - 1)) / 2;
    const titleH = title.offsetHeight;

    if (titleH > jarUpper - safeTop && titleH > 0) {
      stage.style.setProperty("--ph-title-fit", `${(jarUpper - safeTop) / titleH}`);
    }

    const s = title.offsetHeight;
    const clampY = (val: number) => Math.max(safeTop + s / 2, Math.min(val, jarUpper - s / 2));

    if (isMobile) {
      const bPos = clampY(title.offsetTop);
      stage.style.setProperty("--ph-title-rest-y", `${bPos}px`);
      stage.style.setProperty("--ph-title-fall", "0px");
      stage.style.setProperty("--ph-meta-shift", "0px");
      meta.style.top = `${bPos - s / 2 - 16 - meta.offsetHeight}px`;
      return;
    }

    const jarRiseProp = cs.getPropertyValue("--ph-jar-rise").trim();
    const jarRise = jarRiseProp.endsWith("vh")
      ? (parseFloat(jarRiseProp) * window.innerHeight) / 100
      : parseFloat(jarRiseProp) || 0;
    const H = jar.offsetTop + jar.offsetHeight / 2 + jarRise;
    const stageH = stage.clientHeight;
    const N = 56 + s / 2;
    const W = jarTop - 24 - s / 2;
    const X = Math.max(0, Math.min(1, (980 - stageH) / 220));
    const ee = 0.5 + (0.6 - 0.5) * X;
    const te = Math.max(N, Math.min(W, N + (W - N) * ee));
    const G = clampY(Math.min(te, stageH * 0.52));

    stage.style.setProperty("--ph-title-rest-y", `${G}px`);
    stage.style.setProperty("--ph-title-fall", `${H - G}px`);
    const metaShift = H + s / 2 + 60 - meta.offsetTop;
    stage.style.setProperty("--ph-meta-shift", `${metaShift}px`);
  }, []);

  const stopTiltLoop = useCallback(() => {
    const rt = runtimeRef.current;
    if (rt.tiltRafId) {
      cancelAnimationFrame(rt.tiltRafId);
      rt.tiltRafId = 0;
    }
  }, []);

  // Demand-driven 60FPS gyroscopic tilt loop: sleeps automatically when settled or off-screen
  const startTiltLoop = useCallback(() => {
    const rt = runtimeRef.current;
    if (!rt.tiltEnabled || !rt.isHeroInView || rt.tiltRafId) return;

    rt.lastTiltTime = performance.now();

    const step = (now: number) => {
      rt.tiltRafId = 0;
      if (!rt.tiltEnabled || !rt.isHeroInView) return;

      const dt = Math.min(1 / 30, Math.max(0, (now - rt.lastTiltTime) / 1000));
      rt.lastTiltTime = now;

      const lerp = 1 - Math.exp(-8 * dt);
      rt.currentRotX += (rt.targetRotX - rt.currentRotX) * lerp;
      rt.currentRotY += (rt.targetRotY - rt.currentRotY) * lerp;

      const settled =
        Math.abs(rt.targetRotX - rt.currentRotX) < 0.02 &&
        Math.abs(rt.targetRotY - rt.currentRotY) < 0.02;

      if (settled) {
        rt.currentRotX = rt.targetRotX;
        rt.currentRotY = rt.targetRotY;
      }

      const tiltEl = tiltRef.current;
      if (tiltEl) {
        if (rt.currentRotX === 0 && rt.currentRotY === 0) {
          tiltEl.style.transform = "";
        } else {
          tiltEl.style.transform = `rotateX(${rt.currentRotX.toFixed(2)}deg) rotateY(${rt.currentRotY.toFixed(2)}deg)`;
        }
      }

      if (!settled) {
        rt.tiltRafId = requestAnimationFrame(step);
      }
    };

    rt.tiltRafId = requestAnimationFrame(step);
  }, []);

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rt = runtimeRef.current;
    if (e.pointerType === "touch" || !rt.tiltEnabled || !rt.isHeroInView) return;
    const stage = stageRef.current;
    if (!stage) return;

    const rect = rt.stageRect || stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
    const ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));
    rt.targetRotY = nx * 18;
    rt.targetRotX = -ny * 12;
    startTiltLoop();
  };

  const handleStagePointerLeave = () => {
    const rt = runtimeRef.current;
    rt.targetRotX = 0;
    rt.targetRotY = 0;
    if (Math.abs(rt.currentRotX) > 0.01 || Math.abs(rt.currentRotY) > 0.01) {
      startTiltLoop();
    }
  };

  useEffect(() => {
    let destroyed = false;
    const rt = runtimeRef.current;

    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    rt.tiltEnabled = !isCoarse && !prefersReducedMotion;
    rt.lastProgress = -1;

    updateLayout();

    const syncScroll = () => {
      rt.scrollRafId = 0;
      const stage = stageRef.current;
      if (!stage) return;
      const raw = Math.max(0, Math.min(1, window.scrollY / rt.maxScroll));
      const progress = Math.round(raw * 10000) / 10000;
      if (progress !== rt.lastProgress) {
        rt.lastProgress = progress;
        stage.style.setProperty("--ph", progress.toFixed(4));
      }
    };

    const handleScroll = () => {
      if (!rt.scrollRafId) {
        rt.scrollRafId = requestAnimationFrame(syncScroll);
      }
    };

    const handleResize = () => {
      updateLayout();
      syncScroll();
    };

    // Pause tilt loop immediately when hero scrolls out of viewport
    let io: IntersectionObserver | null = null;
    if (rootRef.current && typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          rt.isHeroInView = Boolean(entry?.isIntersecting);
          if (!rt.isHeroInView) {
            stopTiltLoop();
          } else if (stageRef.current) {
            rt.stageRect = stageRef.current.getBoundingClientRect();
          }
        },
        { threshold: 0 }
      );
      io.observe(rootRef.current);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    syncScroll();

    // Re-measure layout once non-blocking Typekit fonts finish loading
    const timer = setTimeout(() => {
      if (!destroyed) updateLayout();
    }, 100);

    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!destroyed) updateLayout();
      });
    }

    return () => {
      destroyed = true;
      clearTimeout(timer);
      stopTiltLoop();
      if (rt.scrollRafId) {
        cancelAnimationFrame(rt.scrollRafId);
        rt.scrollRafId = 0;
      }
      io?.disconnect();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, [product.slug, updateLayout, stopTiltLoop]);

  return (
    <div className="product-detail">
      {/* 1. PRODUCT HERO WITH STAGE & SCROLL-DRIVEN 3D TRANSFORMATION */}
      <section ref={rootRef} className="product-hero">
        <div
          ref={stageRef}
          className="product-hero__stage"
          style={{ "--ph": 0 } as React.CSSProperties}
          onPointerMove={handleStagePointerMove}
          onPointerLeave={handleStagePointerLeave}
        >
          <h1
            ref={titleRef}
            aria-label={product.heroTitle}
            className="product-hero__title"
            dangerouslySetInnerHTML={{ __html: product.heroTitleHtml }}
          />

          <div ref={metaRef} className="product-hero__meta container">
            <div className="grid-12">
              <Link
                href="/"
                className="product-hero__meta-item product-hero__meta-item--left product-hero__meta-item--link"
              >
                {product.categoryName}
              </Link>
              <p className="product-hero__meta-item product-hero__meta-item--right">
                Haute Parfumerie
                <br />
                Paris – Grasse
              </p>
            </div>
          </div>

          <div ref={jarRef} className="product-hero__jar">
            <div ref={tiltRef} className="product-hero__jar-tilt">
              <div
                className={`product-hero__jar-turn ${isBottleHovered ? "is-hovered" : ""}`}
                onPointerEnter={() => setIsBottleHovered(true)}
                onPointerLeave={() => setIsBottleHovered(false)}
              >
                <Image
                  className="product-hero__jar-base"
                  src={product.jarImage}
                  alt={product.title}
                  width={995}
                  height={1600}
                  sizes="(max-width: 1024px) 280px, 26vw"
                  quality={85}
                  priority
                  fetchPriority="high"
                  decoding="async"
                  draggable={false}
                  onLoad={updateLayout}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PAGE INTRO & INGREDIENTS */}
      <section className="page-intro product-detail__intro">
        <div className="container">
          <div className="grid-12">
            <div className="page-intro__inner">
              <span className="page-intro__rhombus" aria-hidden="true" />
              <div
                className="page-intro__text rich-text"
                dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
              />
              {product.allergensHtml && (
                <div
                  className="page-intro__after rich-text"
                  dangerouslySetInnerHTML={{ __html: product.allergensHtml }}
                />
              )}
              <span className="page-intro__rhombus" aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>

      {/* 3. PRODUCT META (Useful tips, Available weights, Shelf life) */}
      <section className="product-meta">
        <div className="container">
          <div className="grid-12">
            <div className="product-meta__inner">
              <div className="product-meta__col">
                <p className="product-meta__label">Application & Ritual</p>
                <p className="product-meta__value">{product.tips}</p>
              </div>

              <div className="product-meta__col meta-border-left">
                <p className="product-meta__label">Available sizes</p>
                <ul className="product-meta__weights">
                  {product.weights.map((w) => (
                    <li key={w} className="product-meta__weight">
                      {w}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="product-meta__col">
                <p className="product-meta__label">Maceration & Longevity</p>
                <p className="product-meta__value">{product.conservation}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PHOTO SLIDER GALLERY WITH INFINITE WRAP & PARALLAX */}
      <PhotoSlider images={product.gallery} />
    </div>
  );
}
