"use client";

import React, { useEffect, useRef, useState, useCallback, useMemo } from "react";
import Image from "next/image";
import { GalleryImage } from "@/data/products";

interface PhotoSliderProps {
  images: GalleryImage[];
}

const SPRING_LERP = 0.05;
const MOMENTUM_DECAY = 0.93;
const FLING_MULTIPLIER = 16;
const DRAG_THRESHOLD = 8;
const PARALLAX_EXPONENT = 0.84;
const PARALLAX_SCALE = 0.78;

export function PhotoSlider({ images }: PhotoSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [isReady, setIsReady] = useState(false);
  const [isDraggingUI, setIsDraggingUI] = useState(false);
  const [repeatCount, setRepeatCount] = useState(1);

  // Math & animation state kept in ref so drag toggles never tear down observers or rAF
  const stateRef = useRef({
    slides: [] as HTMLElement[],
    images: [] as HTMLElement[],
    imageBleeds: [] as number[],
    slideW: 0,
    step: 0,
    total: 0,
    half: 0,
    containerW: 0,
    pointerId: -1,
    isDragging: false,
    startX: 0,
    startScroll: 0,
    lastX: 0,
    lastTime: 0,
    distance: 0,
    velocity: 0,
    momentum: 0,
    current: 0,
    target: 0,
    rafId: 0,
    hasDragged: false,
    isReducedMotion: false,
  });

  const validImages = useMemo(
    () => images.filter((img) => Boolean(img?.url)),
    [images]
  );

  const repeatedImages = useMemo(
    () => Array.from({ length: repeatCount }, () => validImages).flat(),
    [repeatCount, validImages]
  );

  const updatePositions = useCallback((scrollPos: number) => {
    const s = stateRef.current;
    const { step, total, half, containerW, slideW, slides, images: imgEls, imageBleeds, isReducedMotion } = s;
    if (!total || !slides.length) return;

    const centerOffset = containerW / 2 - slideW / 2;
    const totalSpan = ((containerW + slideW) / 2) * PARALLAX_SCALE;
    const visibleCull = (containerW + slideW) * 0.75;

    for (let idx = 0; idx < slides.length; idx++) {
      let u = idx * step - scrollPos;
      u = ((u % total) + total) % total;
      if (u > half) u -= total;

      slides[idx].style.transform = `translate3d(${(centerOffset + u).toFixed(2)}px, 0, 0)`;

      if (!isReducedMotion && imgEls[idx] && Math.abs(u) <= visibleCull) {
        const bleed = imageBleeds[idx] || 0;
        const rawNorm = totalSpan ? -u / totalSpan : 0;
        const normalized = Math.max(-1, Math.min(1, rawNorm));
        const curve =
          normalized === 0
            ? 0
            : Math.sign(normalized) * Math.pow(Math.abs(normalized), PARALLAX_EXPONENT);
        const parallaxX = curve * bleed;
        imgEls[idx].style.transform = `translate3d(calc(-50% + ${parallaxX.toFixed(2)}px), 0, 0)`;
      }
    }
  }, []);

  const tick = useCallback(() => {
    const s = stateRef.current;
    s.rafId = 0;

    if (document.hidden) return;

    if (!s.isDragging && Math.abs(s.momentum) > 0.05) {
      s.target += s.momentum;
      s.momentum *= MOMENTUM_DECAY;
      if (Math.abs(s.momentum) < 0.05) {
        s.momentum = 0;
      }
    }

    s.current += (s.target - s.current) * SPRING_LERP;

    if (Math.abs(s.target - s.current) < 0.4 && !s.momentum) {
      s.current = s.target;
    }

    updatePositions(s.current);

    if (s.isDragging || Math.abs(s.target - s.current) >= 0.4 || Math.abs(s.momentum) > 0) {
      s.rafId = requestAnimationFrame(tick);
    }
  }, [updatePositions]);

  const requestTick = useCallback(() => {
    const s = stateRef.current;
    if (!s.rafId && !document.hidden) {
      s.rafId = requestAnimationFrame(tick);
    }
  }, [tick]);

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track || !validImages.length) return;

    const firstSlide = track.querySelector<HTMLElement>(".photo-slider__slide");
    if (!firstSlide) return;

    const s = stateRef.current;
    s.containerW = track.clientWidth;
    s.slideW = firstSlide.offsetWidth;
    if (!s.slideW) return;

    const computed = getComputedStyle(track);
    const gap = parseFloat(computed.getPropertyValue("--photo-slide-gap")) || 40;
    s.step = s.slideW + gap;

    const minNeeded = Math.ceil((s.containerW * 2) / s.step) + 2;
    const countNeeded = Math.max(1, Math.ceil(minNeeded / validImages.length));

    if (countNeeded !== repeatCount) {
      setRepeatCount(countNeeded);
      return;
    }

    const slideElements = Array.from(track.querySelectorAll<HTMLElement>(".photo-slider__slide"));
    const imgElements = slideElements.map((slide) => slide.querySelector<HTMLElement>(".photo-slider__img"));

    s.slides = slideElements;
    s.images = imgElements.filter(Boolean) as HTMLElement[];
    s.imageBleeds = s.images.map((img) => Math.max(0, (img.offsetWidth - s.slideW) / 2));
    s.total = slideElements.length * s.step;
    s.half = s.total / 2;

    updatePositions(s.current);
    setIsReady(true);
  }, [repeatCount, validImages.length, updatePositions]);

  useEffect(() => {
    const s = stateRef.current;
    s.isReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    measure();

    const ro = new ResizeObserver(() => measure());
    if (trackRef.current) ro.observe(trackRef.current);

    return () => {
      ro.disconnect();
      if (s.rafId) {
        cancelAnimationFrame(s.rafId);
        s.rafId = 0;
      }
    };
  }, [measure]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const track = trackRef.current;
    if (!track) return;

    const s = stateRef.current;
    s.isDragging = true;
    setIsDraggingUI(true);
    s.pointerId = e.pointerId;
    s.startX = e.clientX;
    s.startScroll = s.target;
    s.lastX = e.clientX;
    s.lastTime = performance.now();
    s.distance = 0;
    s.velocity = 0;
    s.momentum = 0;

    try {
      track.setPointerCapture(e.pointerId);
    } catch {}
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = stateRef.current;
    if (!s.isDragging || e.pointerId !== s.pointerId) return;

    const deltaX = e.clientX - s.startX;
    const now = performance.now();
    const dt = Math.max(1, now - s.lastTime);
    const instVelocity = (e.clientX - s.lastX) / dt;

    s.velocity = s.velocity * 0.76 + instVelocity * 0.24;
    s.lastX = e.clientX;
    s.lastTime = now;
    s.distance = Math.max(s.distance, Math.abs(deltaX));
    s.target = s.startScroll - deltaX;

    requestTick();
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = stateRef.current;
    if (!s.isDragging || (s.pointerId !== -1 && e.pointerId !== s.pointerId)) return;

    s.isDragging = false;
    setIsDraggingUI(false);
    try {
      trackRef.current?.releasePointerCapture(e.pointerId);
    } catch {}

    s.pointerId = -1;
    s.momentum = -s.velocity * FLING_MULTIPLIER;
    requestTick();

    if (s.distance > DRAG_THRESHOLD) {
      s.hasDragged = true;
      setTimeout(() => {
        s.hasDragged = false;
      }, 50);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const s = stateRef.current;
    if (!s.slides.length) return;

    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (dir) {
      e.preventDefault();
      s.momentum = 0;
      s.target += dir * s.step;
      requestTick();
    }
  };

  const handleClickCapture = (e: React.MouseEvent) => {
    if (stateRef.current.hasDragged) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  if (!validImages.length) return null;

  return (
    <section
      className={`photo-slider ${isReady ? "is-ready" : ""} ${isDraggingUI ? "is-dragging" : ""}`}
      data-header-light
    >
      <p className="visually-hidden">Use the left and right arrow keys to browse the photos.</p>
      <div
        ref={trackRef}
        className="photo-slider__track"
        tabIndex={0}
        role="group"
        aria-roledescription="carousel"
        aria-label="Photo gallery"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onClickCapture={handleClickCapture}
        onKeyDown={handleKeyDown}
        onDragStart={(e) => e.preventDefault()}
      >
        {repeatedImages.map((img, idx) => (
          <figure key={`${img.url}-${idx}`} className="photo-slider__slide">
            <Image
              src={img.url}
              alt={img.alt}
              width={img.width || 1600}
              height={img.height || 1000}
              sizes="(max-width: 480px) 84vw, (max-width: 1024px) 74vw, 61vw"
              quality={82}
              loading="lazy"
              decoding="async"
              className="photo-slider__img"
              draggable={false}
            />
          </figure>
        ))}
      </div>
    </section>
  );
}
