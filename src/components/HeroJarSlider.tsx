"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { PRODUCTS } from "@/data/products";

// Exact mathematical constants from Agrumea Farm core physics engine
const Xt = 1600 / 995; // Flacon bottle aspect ratio (height / width)
const Bt = [-0.053, 0.043, -0.024, 0.057, -0.048, 0.029, -0.038, 0.053]; // Vertical organic stagger offsets (length 8)
const WAVE_DEG = 18; // Wave oscillation amplitude (deg)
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

export function HeroJarSlider() {
  const router = useRouter();
  const sliderRef = useRef<HTMLElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  // 3D gyroscopic tilt and freestanding floating lift per bottle
  const jarMotions = useRef(
    PRODUCTS.map(() => ({
      isHovered: false,
      targetRotX: 0,
      targetRotY: 0,
      currentRotX: 0,
      currentRotY: 0,
      targetLift: 0,
      currentLift: 0,
    }))
  );

  const hasDraggedRef = useRef(false);
  const [isReady, setIsReady] = useState(false);
  const [isFlyingOut, setIsFlyingOut] = useState(false);

  useEffect(() => {
    const slider = sliderRef.current;
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!slider || !wrap || !track) return;

    let destroyed = false;
    let animId = 0;

    const D = PRODUCTS.length;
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

    // Viewport mouse parallax
    let targetParallaxX = 0;
    let targetParallaxY = 0;
    let parallaxX = 0;
    let parallaxY = 0;

    const resize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const mobile = w <= 480;
      const tablet = !mobile && w <= 1024;

      Z = w / (mobile || tablet ? 3 : 4);
      N = Z * (mobile ? 1.15 : tablet ? 1.265 : 0.92);
      u = Z * (mobile ? 0.73 : tablet ? 0.7875 : 0.5358) * Lr;
      R = u * Xt;

      const maxH = h * 0.72;
      if (R > maxH) {
        R = maxH;
        u = R / Xt;
      }

      F = D * N;
      Y = 3 * N;
      j = u * 2;
      ee = Math.min(R * 1.35, h * 0.95);

      slider.style.setProperty("--jar-item-w", `${u.toFixed(1)}px`);
      slider.style.setProperty("--jar-item-h", `${R.toFixed(1)}px`);
      slider.style.setProperty("--jar-marquee-h", `${ee.toFixed(1)}px`);
    };

    resize();
    window.addEventListener("resize", resize);

    // Initial reveal
    const introTimer = setTimeout(() => {
      if (!destroyed) {
        setIsReady(true);
        slider.style.setProperty("--jar-shape-intro-opacity", "1");
        slider.style.setProperty("--jar-shape-intro-y", "0px");
        slider.style.setProperty("--jar-badge-intro-opacity", "1");
        slider.style.setProperty("--jar-badge-intro-y", "0px");
      }
    }, 150);

    // Wheel Interaction
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      targetPos -= delta * WHEEL_SENSITIVITY;
    };

    // Pointer Drag & Momentum Fling Interaction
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

    // Viewport mouse parallax
    const onContainerPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const rect = slider.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      targetParallaxX = Math.max(-1, Math.min(1, (mouseX / rect.width) * 2 - 1));
      targetParallaxY = Math.max(-1, Math.min(1, (mouseY / rect.height) * 2 - 1));
    };

    const onContainerPointerLeave = () => {
      targetParallaxX = 0;
      targetParallaxY = 0;
    };

    slider.addEventListener("pointermove", onContainerPointerMove, { passive: true });
    slider.addEventListener("pointerleave", onContainerPointerLeave);

    // 60FPS High-Precision Animation Loop
    const loop = (now: number) => {
      if (destroyed) return;

      const dt = Math.min(1 / 30, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;
      const w = window.innerWidth;

      // Parallax damping
      parallaxX += (targetParallaxX - parallaxX) * (1 - Math.exp(-4 * dt));
      parallaxY += (targetParallaxY - parallaxY) * (1 - Math.exp(-4 * dt));
      slider.style.setProperty("--jar-parallax-x", parallaxX.toFixed(4));
      slider.style.setProperty("--jar-parallax-y", parallaxY.toFixed(4));

      // Continuous subtle idle drift when not dragging
      if (!isDown) {
        targetPos -= 10 * dt;
      }

      // Spring lerp to target position
      const springRate = isDragging ? SPRING_DRAG : SPRING_IDLE;
      currentPos += (targetPos - currentPos) * (1 - Math.exp(-springRate * dt));

      // Synchronized mechanical rotation of Haute Horlogerie clock dial
      const rotFactor = w <= 768 ? ROT_FACTOR_MOBILE : ROT_FACTOR_DESKTOP;
      slider.style.setProperty("--jar-circle-rotation", `${(currentPos * rotFactor).toFixed(2)}deg`);

      // Position each pure freestanding black perfume bottle along the organic wave marquee
      PRODUCTS.forEach((_, index) => {
        const el = itemRefs.current[index];
        const motion = jarMotions.current[index];
        if (!el || !motion) return;

        let fe = (index * N + u / 2 + currentPos + j) % F;
        if (fe < 0) fe += F;
        fe -= j;

        const q = fe / w; // Normalized position (0 = left, 1 = right)
        // Non-linear fish-eye projection
        const ft = (q + FISH_EYE_WARP * FISH_EYE_CURV * Math.tanh((q - 0.5) / FISH_EYE_CURV)) * w;

        // Height & scale peak in center
        const gt = q >= 0 && q <= 1 ? Math.sin(q * Math.PI) : 0;
        const vt = N / w;
        const distFromCenter = vt > 0 ? Math.abs(q - 0.5) / vt : 0;
        const taper = 1 - 0.1 * Math.min(1, distFromCenter);
        const scale = (SCALE_MIN + gt * (SCALE_MAX - SCALE_MIN)) * taper;
        const brightness = BRIGHTNESS_MIN + Math.pow(gt, 1) * (BRIGHTNESS_MAX - BRIGHTNESS_MIN);

        // Wave oscillation and organic stagger
        const ma = index * N + currentPos;
        const waveAngle = Math.sin((ma / Y) * Math.PI * 2) * WAVE_DEG;
        const stagger = Bt[index % Bt.length] * R;

        const posX = ft - u / 2;
        const posY = stagger;

        // Depth of field blur
        const blur = Math.max(0, (1 - gt) * 3.5);

        // Spring lerp for tilt & lift
        const lerpFactor = 1 - Math.exp(-8 * dt);
        motion.currentRotX += (motion.targetRotX - motion.currentRotX) * lerpFactor;
        motion.currentRotY += (motion.targetRotY - motion.currentRotY) * lerpFactor;
        motion.currentLift += (motion.targetLift - motion.currentLift) * lerpFactor;

        // 3D gyroscopic mouse tilt (subtle yaw & pitch towards cursor, max ±14°)
        const totalRotY = motion.currentRotY;
        const totalRotX = motion.currentRotX;
        const lift = motion.currentLift;

        // Apply pure 3D freestanding bottle transformation (NO CARDS, NO BORDERS, NO CARDBOARD FLIP)
        el.style.transform = `translate(${posX.toFixed(2)}px, ${posY.toFixed(2)}px) rotate(${waveAngle.toFixed(2)}deg) translateY(${lift.toFixed(2)}px) rotateY(${totalRotY.toFixed(2)}deg) rotateX(${totalRotX.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        el.style.filter = `brightness(${brightness.toFixed(2)}) blur(${blur.toFixed(1)}px)`;
        el.style.opacity = "1";
      });

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);

    return () => {
      destroyed = true;
      cancelAnimationFrame(animId);
      clearTimeout(introTimer);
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

  const handleJarPointerEnter = (index: number, e: React.PointerEvent) => {
    if (e.pointerType === "touch") return;
    const motion = jarMotions.current[index];
    if (!motion) return;
    motion.isHovered = true;
    motion.targetLift = -22; // Freestanding 3D float lift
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
    const rect = el.getBoundingClientRect();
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
  };

  const handleJarClick = (e: React.MouseEvent, slug: string) => {
    e.preventDefault();
    if (hasDraggedRef.current) return;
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
      <div className="jar-slider__shape-layer" aria-hidden="true">
        <Image
          className="jar-slider__shape-image"
          src="/images/home/back-slider-home.svg"
          width={1407}
          height={601}
          alt=""
          priority
        />
        <div className="jar-slider__badge jar-slider__badge--artwork">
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
                onPointerEnter={(e) => handleJarPointerEnter(index, e)}
                onPointerMove={(e) => handleJarPointerMove(index, e)}
                onPointerLeave={() => handleJarPointerLeave(index)}
                className="jar-slider__item"
                aria-label={product.title}
                data-jar-slider-item
              >
                {/* 100% Freestanding Black Perfume Flacon (ZERO CARDS, ZERO COVERS) */}
                <img
                  className="jar-slider__base"
                  src={product.jarImage}
                  alt={product.title}
                  width={995}
                  height={1600}
                  loading="eager"
                  decoding="async"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
