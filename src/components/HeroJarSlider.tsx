"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { PRODUCTS } from "@/data/products";

// Exact mathematical constants from Agrumea Farm core physics engine
const Xt = 1600 / 995; // Flacon bottle aspect ratio (height / width)
const Bt = [-0.053, 0.043, -0.024, 0.057, -0.048, 0.029, -0.038, 0.053]; // Vertical organic stagger offsets
const WAVE_DEG = 18;
const SCALE_MIN = 0.55;
const SCALE_MAX = 1.35;
const BRIGHTNESS_MIN = 0.7;
const BRIGHTNESS_MAX = 1.1;
const Lr = 1.15;
const SPRING_DRAG = 11;
const SPRING_IDLE = 2.3;
const WHEEL_SENSITIVITY = 1.15;
const POINTER_SCALE = 1.5;
const FLING_MULTIPLIER = 190;
const MAX_VELOCITY = 3.5;
const ROT_FACTOR_DESKTOP = -0.012;
const ROT_FACTOR_MOBILE = -0.028;
const FISH_EYE_WARP = 0.55;
const FISH_EYE_CURV = 0.16;

interface JarMotionState {
  isHovered: boolean;
  targetRotX: number;
  targetRotY: number;
  currentRotX: number;
  currentRotY: number;
  targetLift: number;
  currentLift: number;
  wasVisible: boolean;
  lastFilter: string;
  lastOpacity: string;
  rect: DOMRect | null;
  rectTime: number;
}

export function HeroJarSlider() {
  const router = useRouter();
  const sliderRef = useRef<HTMLElement>(null);
  const shapeLayerRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const prefetchedSlugsRef = useRef<Set<string>>(new Set());

  const jarMotions = useRef<JarMotionState[]>(
    PRODUCTS.map(() => ({
      isHovered: false,
      targetRotX: 0,
      targetRotY: 0,
      currentRotX: 0,
      currentRotY: 0,
      targetLift: 0,
      currentLift: 0,
      wasVisible: true,
      lastFilter: "",
      lastOpacity: "",
      rect: null,
      rectTime: 0,
    }))
  );

  const hasDraggedRef = useRef(false);
  const [isReady, setIsReady] = useState(false);
  const [isFlyingOut, setIsFlyingOut] = useState(false);

  useEffect(() => {
    const slider = sliderRef.current;
    const shapeLayer = shapeLayerRef.current;
    const badge = badgeRef.current;
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!slider || !wrap || !track) return;

    let destroyed = false;
    let animId = 0;

    // Adaptive GPU budget: disable dynamic per-frame Gaussian blur on mobile/touch, weak devices, or reduced motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const isNarrowViewport = window.innerWidth <= 768;
    const cores = typeof navigator !== "undefined" ? navigator.hardwareConcurrency || 4 : 4;
    const deviceMemory =
      typeof navigator !== "undefined"
        ? (navigator as Navigator & { deviceMemory?: number }).deviceMemory
        : undefined;
    const useDynamicBlur =
      !prefersReducedMotion &&
      !isCoarsePointer &&
      !isNarrowViewport &&
      cores > 4 &&
      (typeof deviceMemory !== "number" || deviceMemory > 4);

    const D = PRODUCTS.length;
    let viewportW = window.innerWidth;
    let viewportH = window.innerHeight;
    let sliderRect = slider.getBoundingClientRect();
    let u = 0; // bottle width
    let R = 0; // bottle height
    let Z = 0;
    let N = 0; // spacing between bottles
    let F = 0; // total carousel circumference
    let Y = 0;
    let j = 0;
    let ee = 0;

    let targetPos = 0;
    let currentPos = 0;
    let velocity = 0;
    let lastTime = performance.now();

    let isDown = false;
    let pointerId = -1;
    let isDragging = false;
    let startX = 0;
    let lastX = 0;
    let lastPointerTime = 0;

    // Viewport mouse parallax & intro Y settlement
    let targetParallaxX = 0;
    let targetParallaxY = 0;
    let parallaxX = 0;
    let parallaxY = 0;
    let introShapeY = 24;
    let introBadgeY = 12;
    let introStarted = false;
    let lastShapeTransform = "";
    let lastBadgeTransform = "";

    const resize = () => {
      viewportW = window.innerWidth;
      viewportH = window.innerHeight;
      sliderRect = slider.getBoundingClientRect();

      const mobile = viewportW <= 480;
      const tablet = !mobile && viewportW <= 1024;

      Z = viewportW / (mobile || tablet ? 3 : 4);
      N = Z * (mobile ? 1.15 : tablet ? 1.265 : 0.92);
      u = Z * (mobile ? 0.73 : tablet ? 0.7875 : 0.5358) * Lr;
      R = u * Xt;

      const maxH = viewportH * 0.72;
      if (R > maxH) {
        R = maxH;
        u = R / Xt;
      }

      F = D * N;
      Y = 3 * N;
      j = u * 2;
      ee = Math.min(R * 1.35, viewportH * 0.95);

      slider.style.setProperty("--jar-item-w", `${u.toFixed(1)}px`);
      slider.style.setProperty("--jar-item-h", `${R.toFixed(1)}px`);
      slider.style.setProperty("--jar-marquee-h", `${ee.toFixed(1)}px`);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    const introTimer = setTimeout(() => {
      if (!destroyed) {
        introStarted = true;
        setIsReady(true);
      }
    }, 150);

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      targetPos -= delta * WHEEL_SENSITIVITY;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      isDown = true;
      pointerId = e.pointerId;
      isDragging = false;
      startX = e.clientX;
      lastX = e.clientX;
      velocity = 0;
      lastPointerTime = e.timeStamp || performance.now();
      hasDraggedRef.current = false;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDown || e.pointerId !== pointerId) return;

      const now = e.timeStamp || performance.now();
      const dt = Math.max(1, now - lastPointerTime);
      const dx = e.clientX - lastX;

      if (!isDragging && Math.abs(e.clientX - startX) > 6) {
        try {
          wrap.setPointerCapture(e.pointerId);
        } catch {}
        isDragging = true;
        hasDraggedRef.current = true;
      }

      if (isDragging) {
        velocity = velocity * 0.72 + (dx / dt) * 0.28;
        targetPos += dx * POINTER_SCALE;
        lastX = e.clientX;
        lastPointerTime = now;
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDown || e.pointerId !== pointerId) return;
      if (isDragging) {
        try {
          wrap.releasePointerCapture(e.pointerId);
        } catch {}
        const clampedVel = Math.max(-MAX_VELOCITY, Math.min(MAX_VELOCITY, velocity));
        targetPos += clampedVel * POINTER_SCALE * FLING_MULTIPLIER;
      }
      isDown = false;
      pointerId = -1;
      isDragging = false;
      velocity = 0;
    };

    const onPointerCancel = onPointerUp;

    wrap.addEventListener("wheel", onWheel, { passive: false });
    wrap.addEventListener("pointerdown", onPointerDown);
    wrap.addEventListener("pointermove", onPointerMove);
    wrap.addEventListener("pointerup", onPointerUp);
    wrap.addEventListener("pointercancel", onPointerCancel);

    // Viewport mouse parallax using cached sliderRect (zero per-move layout reads)
    const onContainerPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const rw = sliderRect.width || viewportW;
      const rh = sliderRect.height || viewportH;
      const mouseX = e.clientX - sliderRect.left;
      const mouseY = e.clientY - sliderRect.top;
      targetParallaxX = Math.max(-1, Math.min(1, (mouseX / rw) * 2 - 1));
      targetParallaxY = Math.max(-1, Math.min(1, (mouseY / rh) * 2 - 1));
    };

    const onContainerPointerLeave = () => {
      targetParallaxX = 0;
      targetParallaxY = 0;
    };

    slider.addEventListener("pointermove", onContainerPointerMove, { passive: true });
    slider.addEventListener("pointerleave", onContainerPointerLeave);

    const loop = (now: number) => {
      if (destroyed) return;

      const dt = Math.min(1 / 30, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;
      const w = viewportW;

      // Smooth intro lift settlement + parallax damping (direct element transforms, zero root CSS var churn)
      const parallaxLerp = 1 - Math.exp(-4 * dt);
      parallaxX += (targetParallaxX - parallaxX) * parallaxLerp;
      parallaxY += (targetParallaxY - parallaxY) * parallaxLerp;

      if (introStarted) {
        const introLerp = 1 - Math.exp(-3.2 * dt);
        if (introShapeY > 0.05) {
          introShapeY += (0 - introShapeY) * introLerp;
        } else {
          introShapeY = 0;
        }
        if (introBadgeY > 0.05) {
          introBadgeY += (0 - introBadgeY) * introLerp;
        } else {
          introBadgeY = 0;
        }
      }

      if (!isDown && !prefersReducedMotion) {
        targetPos -= 10 * dt;
      }

      const springRate = isDragging ? SPRING_DRAG : SPRING_IDLE;
      currentPos += (targetPos - currentPos) * (1 - Math.exp(-springRate * dt));

      const rotFactor = w <= 768 ? ROT_FACTOR_MOBILE : ROT_FACTOR_DESKTOP;

      if (shapeLayer) {
        const sx = (parallaxX * -14).toFixed(2);
        const sy = (introShapeY + Math.max(0, parallaxY * -10)).toFixed(2);
        const nextShape = `translate3d(calc(-50% + ${sx}px), ${sy}px, 0)`;
        if (nextShape !== lastShapeTransform) {
          shapeLayer.style.transform = nextShape;
          lastShapeTransform = nextShape;
        }
      }

      if (badge) {
        const bx = (parallaxX * -10).toFixed(2);
        const by = (introBadgeY + parallaxY * -8).toFixed(2);
        const rot = (currentPos * rotFactor - 18).toFixed(2);
        const nextBadge = `translate3d(calc(-52% + ${bx}px), ${by}px, 0) rotate(${rot}deg)`;
        if (nextBadge !== lastBadgeTransform) {
          badge.style.transform = nextBadge;
          lastBadgeTransform = nextBadge;
        }
      }

      const tiltLerp = 1 - Math.exp(-8 * dt);
      const vt = w > 0 ? N / w : 0;

      for (let index = 0; index < D; index++) {
        const el = itemRefs.current[index];
        const motion = jarMotions.current[index];
        if (!el || !motion) continue;

        let fe = (index * N + u / 2 + currentPos + j) % F;
        if (fe < 0) fe += F;
        fe -= j;

        const q = fe / w;
        const isVisible = q >= -0.25 && q <= 1.25;

        if (!isVisible) {
          if (motion.wasVisible) {
            el.style.visibility = "hidden";
            motion.wasVisible = false;
          }
          continue;
        }

        if (!motion.wasVisible) {
          el.style.visibility = "visible";
          motion.wasVisible = true;
        }

        // Non-linear fish-eye projection
        const ft = (q + FISH_EYE_WARP * FISH_EYE_CURV * Math.tanh((q - 0.5) / FISH_EYE_CURV)) * w;

        // Height & scale peak in center
        const gt = q >= 0 && q <= 1 ? Math.sin(q * Math.PI) : 0;
        const distFromCenter = vt > 0 ? Math.abs(q - 0.5) / vt : 0;
        const taper = 1 - 0.1 * Math.min(1, distFromCenter);
        const scale = (SCALE_MIN + gt * (SCALE_MAX - SCALE_MIN)) * taper;

        // Wave oscillation and organic stagger
        const ma = index * N + currentPos;
        const waveAngle = Math.sin((ma / Y) * Math.PI * 2) * WAVE_DEG;
        const stagger = Bt[index % Bt.length] * R;

        const posX = ft - u / 2;
        const posY = stagger;

        // Spring lerp for 3D hover tilt & lift
        if (
          motion.isHovered ||
          Math.abs(motion.currentRotX) > 0.01 ||
          Math.abs(motion.currentRotY) > 0.01 ||
          Math.abs(motion.currentLift) > 0.05
        ) {
          motion.currentRotX += (motion.targetRotX - motion.currentRotX) * tiltLerp;
          motion.currentRotY += (motion.targetRotY - motion.currentRotY) * tiltLerp;
          motion.currentLift += (motion.targetLift - motion.currentLift) * tiltLerp;
        } else {
          motion.currentRotX = 0;
          motion.currentRotY = 0;
          motion.currentLift = 0;
        }

        el.style.transform = `translate3d(${posX.toFixed(2)}px, ${posY.toFixed(2)}px, 0) rotate(${waveAngle.toFixed(2)}deg) translate3d(0, ${motion.currentLift.toFixed(2)}px, 0) rotateY(${motion.currentRotY.toFixed(2)}deg) rotateX(${motion.currentRotX.toFixed(2)}deg) scale(${scale.toFixed(3)})`;

        if (useDynamicBlur) {
          const brightQ = Math.round((BRIGHTNESS_MIN + gt * (BRIGHTNESS_MAX - BRIGHTNESS_MIN)) * 50) / 50;
          const blurQ = Math.round(Math.max(0, (1 - gt) * 3.5) * 2) / 2;
          const nextFilter =
            blurQ > 0 ? `brightness(${brightQ}) blur(${blurQ}px)` : `brightness(${brightQ})`;
          if (nextFilter !== motion.lastFilter) {
            el.style.filter = nextFilter;
            motion.lastFilter = nextFilter;
          }
        } else {
          // Pure compositor-only depth cue on low-capability devices (zero per-frame blur rasterization)
          const opacityQ = (Math.round((0.68 + gt * 0.32) * 50) / 50).toFixed(2);
          if (introStarted && opacityQ !== motion.lastOpacity) {
            el.style.opacity = opacityQ;
            motion.lastOpacity = opacityQ;
          }
        }
      }

      animId = requestAnimationFrame(loop);
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        if (animId) {
          cancelAnimationFrame(animId);
          animId = 0;
        }
      } else if (!destroyed && !animId) {
        lastTime = performance.now();
        animId = requestAnimationFrame(loop);
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    animId = requestAnimationFrame(loop);

    return () => {
      destroyed = true;
      if (animId) cancelAnimationFrame(animId);
      clearTimeout(introTimer);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("resize", resize);
      wrap.removeEventListener("wheel", onWheel);
      wrap.removeEventListener("pointerdown", onPointerDown);
      wrap.removeEventListener("pointermove", onPointerMove);
      wrap.removeEventListener("pointerup", onPointerUp);
      wrap.removeEventListener("pointercancel", onPointerCancel);
      slider.removeEventListener("pointermove", onContainerPointerMove);
      slider.removeEventListener("pointerleave", onContainerPointerLeave);
    };
  }, []);

  const prefetchProduct = (slug: string) => {
    if (prefetchedSlugsRef.current.has(slug)) return;
    prefetchedSlugsRef.current.add(slug);
    router.prefetch(`/dispensa/${slug}`);
  };

  const handleJarPointerEnter = (index: number, slug: string, e: React.PointerEvent) => {
    prefetchProduct(slug);
    if (e.pointerType === "touch") return;
    const motion = jarMotions.current[index];
    const el = itemRefs.current[index];
    if (!motion || !el) return;
    motion.isHovered = true;
    motion.targetLift = -22;
    motion.rect = el.getBoundingClientRect();
    motion.rectTime = performance.now();
    updateJarTilt(index, e);
  };

  const handleJarPointerMove = (index: number, e: React.PointerEvent) => {
    if (e.pointerType === "touch") return;
    updateJarTilt(index, e);
  };

  const updateJarTilt = (index: number, e: React.PointerEvent) => {
    const el = itemRefs.current[index];
    const motion = jarMotions.current[index];
    if (!el || !motion) return;
    const now = performance.now();
    if (!motion.rect || now - motion.rectTime > 120) {
      motion.rect = el.getBoundingClientRect();
      motion.rectTime = now;
    }
    const rect = motion.rect;
    if (!rect.width || !rect.height) return;
    const nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
    const ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));
    motion.targetRotY = nx * 14;
    motion.targetRotX = -ny * 10;
  };

  const handleJarPointerLeave = (index: number) => {
    const motion = jarMotions.current[index];
    if (!motion) return;
    motion.isHovered = false;
    motion.targetRotX = 0;
    motion.targetRotY = 0;
    motion.targetLift = 0;
    motion.rect = null;
  };

  const handleJarClick = (e: React.MouseEvent, slug: string) => {
    e.preventDefault();
    if (hasDraggedRef.current) return;
    prefetchProduct(slug);
    setIsFlyingOut(true);
    setTimeout(() => {
      router.push(`/dispensa/${slug}`);
    }, 420);
  };

  return (
    <section
      ref={sliderRef}
      className={`jar-slider ${isFlyingOut ? "is-flying-out" : ""}`}
      data-jar-slider
      data-anim="hero"
      data-jar-slider-ready={isReady ? "true" : "false"}
    >
      <h1 className="visually-hidden">
        Atelier Noir Haute Parfumerie & Extraits de Parfum Paris
      </h1>

      {/* Background Architectural Arch & Haute Horlogerie Luxury Clock Dial */}
      <div ref={shapeLayerRef} className="jar-slider__shape-layer" aria-hidden="true">
        <Image
          className="jar-slider__shape-image"
          src="/images/home/back-slider-home.svg"
          width={1407}
          height={601}
          alt=""
          priority
        />
        <div ref={badgeRef} className="jar-slider__badge jar-slider__badge--artwork">
          <Image
            className="jar-slider__badge-artwork"
            src="/images/home/circle-text-en.svg"
            width={1200}
            height={1200}
            alt="Atelier Noir Haute Horlogerie Clock Dial"
            priority
          />
        </div>
      </div>

      {/* Overlay Scroll Prompt */}
      <div className="jar-slider__overlay">
        <p className={`jar-slider__prompt ${isReady ? "is-ready" : ""}`}>
          Scroll or drag to discover
        </p>
      </div>

      {/* Infinite Organic Draggable Marquee */}
      <div ref={wrapRef} className="jar-slider__wrapper" data-jar-slider-wrap>
        <div className="jar-slider__marquee">
          <div ref={trackRef} className="jar-slider__track" data-jar-slider-track>
            {PRODUCTS.map((product, index) => (
              <a
                key={product.slug}
                ref={(el) => {
                  itemRefs.current[index] = el;
                }}
                href={`/dispensa/${product.slug}`}
                onClick={(e) => handleJarClick(e, product.slug)}
                onPointerDown={() => prefetchProduct(product.slug)}
                onPointerEnter={(e) => handleJarPointerEnter(index, product.slug, e)}
                onPointerMove={(e) => handleJarPointerMove(index, e)}
                onPointerLeave={() => handleJarPointerLeave(index)}
                className="jar-slider__item"
                aria-label={product.title}
                data-jar-slider-item
              >
                <Image
                  className="jar-slider__base"
                  src={product.jarImage}
                  alt={product.title}
                  width={995}
                  height={1600}
                  sizes="(max-width: 480px) 34vw, (max-width: 1024px) 28vw, 18vw"
                  quality={85}
                  priority={index < 3}
                  fetchPriority={index < 3 ? "high" : "auto"}
                  loading={index < 3 ? undefined : "eager"}
                  decoding="async"
                  draggable={false}
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
