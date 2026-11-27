"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ProductDetail } from "@/data/products";

interface ProductSliderProps {
  products: ProductDetail[];
}

export function ProductSlider({ products }: ProductSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef({
    startX: 0,
    scrollLeft: 0,
    hasMoved: false,
  });

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const track = trackRef.current;
    if (!track) return;

    setIsDragging(true);
    dragRef.current = {
      startX: e.clientX,
      scrollLeft: track.scrollLeft,
      hasMoved: false,
    };
    track.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const track = trackRef.current;
    if (!track) return;

    const dx = e.clientX - dragRef.current.startX;
    if (Math.abs(dx) > 5) {
      dragRef.current.hasMoved = true;
    }
    track.scrollLeft = dragRef.current.scrollLeft - dx;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    try {
      trackRef.current?.releasePointerCapture(e.pointerId);
    } catch {}
  };

  const handleClickCapture = (e: React.MouseEvent) => {
    if (dragRef.current.hasMoved) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  // 3D Parallax Tilt on Hover (Zero Cards, Freestanding Bottle)
  const handleCardPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (isDragging) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
    const ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));
    const rx = -ny * 8; // subtle 3D pitch tilt
    const ry = nx * 12; // subtle 3D yaw tilt
    card.style.setProperty("--card-rx", `${rx.toFixed(2)}deg`);
    card.style.setProperty("--card-ry", `${ry.toFixed(2)}deg`);
  };

  const handleCardPointerLeave = (e: React.PointerEvent<HTMLElement>) => {
    const card = e.currentTarget;
    card.style.setProperty("--card-rx", "0deg");
    card.style.setProperty("--card-ry", "0deg");
  };

  return (
    <section className="other-products">
      <div className="container">
        <div className="grid-12">
          <h2 className="other-products__title">The other fragrances</h2>
        </div>
      </div>

      <div className="product-slider">
        <div
          ref={trackRef}
          className={`is-scroll product-slider__track ${isDragging ? "is-dragging" : ""}`}
          data-lenis-prevent-horizontal
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onClickCapture={handleClickCapture}
        >
          {products.map((item) => (
            <article
              key={item.slug}
              className="product-slide"
              style={{ "--slide-bg": item.slideBg } as React.CSSProperties}
              aria-label={item.title}
              onPointerMove={handleCardPointerMove}
              onPointerLeave={handleCardPointerLeave}
            >
              <div
                className="product-slide__stage"
                data-fruit-loader-ready="true"
                aria-hidden="true"
              >
                <div
                  className="product-slide__decor"
                  dangerouslySetInnerHTML={{ __html: item.fruitSvgMarkup }}
                />
              </div>

              <figure className="product-slide__jar">
                <img
                  src={item.sliderPreview}
                  alt={item.title}
                  width={367}
                  height={481}
                  loading="lazy"
                  decoding="async"
                />
              </figure>

              <Link
                href={`/dispensa/${item.slug}`}
                className="product-slide__link"
                aria-label={item.title}
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

