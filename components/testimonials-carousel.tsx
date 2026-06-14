"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Testimonial = {
  text: string;
  name: string;
};

type TestimonialsCarouselProps = {
  items: Testimonial[];
};

const AUTO_ADVANCE_MS = 7000;
const SWIPE_THRESHOLD = 48;

const formatSlideNumber = (index: number): string =>
  String(index + 1).padStart(2, "0");

export const TestimonialsCarousel = ({
  items,
}: TestimonialsCarouselProps): React.JSX.Element => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const goTo = useCallback(
    (index: number): void => {
      const total = items.length;
      if (total === 0) {
        return;
      }

      setActiveIndex(((index % total) + total) % total);
    },
    [items.length],
  );

  const goNext = useCallback((): void => {
    goTo(activeIndex + 1);
  }, [activeIndex, goTo]);

  const goPrev = useCallback((): void => {
    goTo(activeIndex - 1);
  }, [activeIndex, goTo]);

  useEffect(() => {
    if (items.length <= 1 || isPaused) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const timer = window.setInterval(goNext, AUTO_ADVANCE_MS);

    return () => {
      window.clearInterval(timer);
    };
  }, [goNext, isPaused, items.length]);

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>): void => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>): void => {
    if (touchStartX.current === null) {
      return;
    }

    const touchEndX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - touchEndX;

    if (Math.abs(delta) >= SWIPE_THRESHOLD) {
      if (delta > 0) {
        goNext();
      } else {
        goPrev();
      }
    }

    touchStartX.current = null;
  };

  return (
    <div
      className="tcarousel"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      <div
        className="tcarousel-viewport"
        aria-live="polite"
        aria-atomic="true"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="tcarousel-track"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {items.map((item) => (
            <article key={item.name} className="tcarousel-slide">
              <div className="tcard tcard-carousel">
                <p className="tcard-quote" aria-hidden="true">
                  &ldquo;
                </p>
                <p className="tcard-text">{item.text}</p>
                <p className="tcard-stars" aria-hidden="true">
                  ★ ★ ★ ★ ★
                </p>
                <p className="tcard-name">{item.name}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="tcarousel-controls">
        <button
          type="button"
          className="tcarousel-nav-btn"
          onClick={goPrev}
          aria-label="Previous testimonial"
        >
          Prev
        </button>

        <p className="tcarousel-counter" aria-hidden="true">
          <span>{formatSlideNumber(activeIndex)}</span>
          <span className="tcarousel-counter-divider">/</span>
          <span>{formatSlideNumber(items.length - 1)}</span>
        </p>

        <button
          type="button"
          className="tcarousel-nav-btn"
          onClick={goNext}
          aria-label="Next testimonial"
        >
          Next
        </button>
      </div>

      <div
        className="tcarousel-dots"
        role="tablist"
        aria-label="Testimonial slides"
      >
        {items.map((item, index) => (
          <button
            key={item.name}
            type="button"
            role="tab"
            className={`tcarousel-dot${index === activeIndex ? " active" : ""}`}
            aria-label={`View testimonial from ${item.name}`}
            aria-selected={index === activeIndex}
            onClick={() => goTo(index)}
          />
        ))}
      </div>
    </div>
  );
};
