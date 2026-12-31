'use client';

import React, { useState, useEffect } from 'react';

interface GalleryCarouselProps {
  images: string[];
  title: string;
}

const GalleryCarousel = ({ images, title }: GalleryCarouselProps) => {
  const [index, setIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const count = images.length;

  const go = (i: number) => setIndex((i + count) % count);

  // Gentle autoplay — pauses on interaction, disabled for reduced-motion.
  useEffect(() => {
    if (count <= 1 || isPaused) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % count);
    }, 4500);
    return () => clearInterval(id);
  }, [count, isPaused]);

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX;
    if (delta > 45) go(index - 1);
    else if (delta < -45) go(index + 1);
    setTouchStartX(null);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') go(index - 1);
    else if (e.key === 'ArrowRight') go(index + 1);
  };

  // Single image → no controls needed.
  if (count === 1) {
    return (
      <div className="rounded-[18px] overflow-hidden border border-white/[0.09] shadow-[0_20px_50px_rgba(0,0,0,0.4)] bg-white/[0.02]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={images[0]}
          alt={`${title} screenshot`}
          className="block w-full h-auto"
        />
      </div>
    );
  }

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div
        role="group"
        aria-roledescription="carousel"
        aria-label={`${title} gallery`}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
        onTouchStart={(e) => {
          setTouchStartX(e.touches[0].clientX);
          setIsPaused(true);
        }}
        onTouchEnd={onTouchEnd}
        className="relative rounded-[18px] overflow-hidden border border-white/[0.09] shadow-[0_20px_50px_rgba(0,0,0,0.4)] bg-white/[0.02] outline-none focus-visible:border-primary/50"
      >
        {/* Track */}
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {images.map((img, i) => (
            <div
              key={i}
              className="min-w-full aspect-[16/10] grid place-items-center"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img}
                alt={`${title} screenshot ${i + 1}`}
                className="w-full h-full object-contain"
                draggable={false}
              />
            </div>
          ))}
        </div>

        {/* Counter */}
        <div className="absolute top-3.5 right-3.5 font-mono text-[12px] text-white/85 bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10">
          {index + 1} / {count}
        </div>

        {/* Arrows */}
        <button
          onClick={() => go(index - 1)}
          aria-label="Previous image"
          className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 grid place-items-center rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-white hover:bg-[#c6ff00] hover:text-[#070709] hover:border-[#c6ff00] transition-colors"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
        <button
          onClick={() => go(index + 1)}
          aria-label="Next image"
          className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 grid place-items-center rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-white hover:bg-[#c6ff00] hover:text-[#070709] hover:border-[#c6ff00] transition-colors"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-2.5 mt-5">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => go(i)}
            aria-label={`Go to image ${i + 1}`}
            className={`h-2 rounded-full transition-all ${
              i === index
                ? 'w-6 bg-[#c6ff00]'
                : 'w-2 bg-white/25 hover:bg-white/45'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default GalleryCarousel;
