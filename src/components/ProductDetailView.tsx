"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ProductDetail } from "@/data/products";
import { PhotoSlider } from "./PhotoSlider";

interface ProductDetailViewProps {
  product: ProductDetail;
  allProducts: ProductDetail[];
}

export function ProductDetailView({ product, allProducts }: ProductDetailViewProps) {
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const jarRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);

  const [isBottleHovered, setIsBottleHovered] = useState(false);
  const mouseTiltRef = useRef({
    targetRotX: 0,
    targetRotY: 0,
    currentRotX: 0,
    currentRotY: 0,
  });

  // Exact Nuxt layout calculation for title fall and meta shift
  const updateLayout = () => {
    const stage = stageRef.current;
    const title = titleRef.current;
    const meta = metaRef.current;
    const jar = jarRef.current;
    if (!stage || !title || !meta || !jar) return;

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
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
    const ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));
    const tilt = mouseTiltRef.current;
    tilt.targetRotY = nx * 18; // 3D yaw towards cursor
    tilt.targetRotX = -ny * 12; // 3D pitch towards cursor
  };

  const handleStagePointerLeave = () => {
    const tilt = mouseTiltRef.current;
    tilt.targetRotX = 0;
    tilt.targetRotY = 0;
  };

  useEffect(() => {
    updateLayout();

    const handleScroll = () => {
      const stage = stageRef.current;
      if (!stage) return;
      const scrollY = window.scrollY;
      const maxScroll = window.innerHeight * 0.4; // Exact Nuxt end threshold: +=innerHeight * 0.4
      const progress = Math.max(0, Math.min(1, scrollY / maxScroll));
      stage.style.setProperty("--ph", progress.toFixed(4));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", updateLayout, { passive: true });
    handleScroll();

    // Smooth 60FPS gyroscopic tilt loop
    let animId = 0;
    let lastTime = performance.now();
    const tiltLoop = (now: number) => {
      const dt = Math.min(1 / 30, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;
      const tilt = mouseTiltRef.current;
      const lerp = 1 - Math.exp(-8 * dt);
      tilt.currentRotX += (tilt.targetRotX - tilt.currentRotX) * lerp;
      tilt.currentRotY += (tilt.targetRotY - tilt.currentRotY) * lerp;

      const tiltEl = tiltRef.current;
      if (tiltEl) {
        tiltEl.style.transform = `rotateX(${tilt.currentRotX.toFixed(2)}deg) rotateY(${tilt.currentRotY.toFixed(2)}deg)`;
      }

      animId = requestAnimationFrame(tiltLoop);
    };
    animId = requestAnimationFrame(tiltLoop);

    // Trigger updateLayout when images load or fonts settle
    const timer = setTimeout(updateLayout, 100);

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(animId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateLayout);
    };
  }, [product.slug]);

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
                Haute Parfumerie<br />Paris – Grasse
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
                <img
                  className="product-hero__jar-base"
                  src={product.jarImage}
                  alt={product.title}
                  width={995}
                  height={1600}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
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
