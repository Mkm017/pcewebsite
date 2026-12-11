"use client";

import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { Children, useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/cn";

interface CarouselProps {
  /** Accessible name for the carousel region. */
  label: string;
  children: ReactNode;
  /**
   * "slide": scroll-snap row, supports several slides per view (cards).
   * "fade": slides stacked and cross-faded, one at a time (hero photos).
   */
  effect?: "slide" | "fade";
  /** Width of each slide in "slide" mode, e.g. "basis-full md:basis-1/2". Defaults to full width. */
  slideClassName?: string;
  /** Gap between slides in "slide" mode (Tailwind gap class). */
  gapClassName?: string;
  /** Auto-advance interval in ms. Disabled when omitted. A pause button is shown whenever it is set. */
  autoplayMs?: number;
  /**
   * Pause while the pointer is over the carousel. Right for text people read (testimonials);
   * wrong for a large hero, where a resting cursor would stop it for good.
   */
  pauseOnHover?: boolean;
  /** "overlay" floats controls over the slides; "below" puts them under. */
  controls?: "overlay" | "below";
  /** Show previous/next arrows. */
  arrows?: boolean;
  /** Extra classes for the controls row, e.g. to align it to one side. */
  dotsClassName?: string;
  className?: string;
}

/** Generic, dependency-free carousel: a scroll-snap row or a cross-fade, with the same controls. */
export function Carousel({
  label,
  children,
  effect = "slide",
  slideClassName = "basis-full",
  gapClassName,
  autoplayMs,
  pauseOnHover = true,
  controls = "overlay",
  arrows = true,
  dotsClassName,
  className,
}: CarouselProps) {
  const slides = Children.toArray(children);
  const fade = effect === "fade";
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [pageCount, setPageCount] = useState(slides.length);
  // Hover/focus pauses temporarily; the pause button stops autoplay until pressed again (WCAG 2.2.2).
  const [paused, setPaused] = useState(false);
  const [stopped, setStopped] = useState(false);

  const measure = useCallback(() => {
    const track = trackRef.current;
    const first = track?.firstElementChild as HTMLElement | null;
    if (!track || !first) return null;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const step = first.offsetWidth + gap;
    const perView = Math.max(1, Math.round((track.clientWidth + gap) / step));
    return { track, step, pages: Math.max(1, slides.length - perView + 1) };
  }, [slides.length]);

  const goTo = useCallback(
    (index: number) => {
      if (fade) {
        setActive((index + slides.length) % slides.length);
        return;
      }
      const m = measure();
      if (!m) return;
      const target = (index + m.pages) % m.pages;
      m.track.scrollTo({ left: target * m.step, behavior: "smooth" });
    },
    [fade, measure, slides.length],
  );

  // Slide mode: follow the scroll position and the number of reachable positions.
  useEffect(() => {
    const track = trackRef.current;
    if (fade || !track) return;

    const sync = () => {
      const m = measure();
      if (!m) return;
      setPageCount(m.pages);
      setActive(Math.min(Math.round(track.scrollLeft / m.step), m.pages - 1));
    };

    const observer = new ResizeObserver(sync);
    observer.observe(track);
    track.addEventListener("scroll", sync, { passive: true });
    return () => {
      observer.disconnect();
      track.removeEventListener("scroll", sync);
    };
  }, [fade, measure]);

  // Autoplay restarts after every move, so manual navigation resets the timer.
  // A cross-fade has no travel, so it keeps playing for reduced-motion users (the fade becomes a cut).
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!autoplayMs || paused || stopped || (reduced && !fade)) return;
    const id = window.setTimeout(() => goTo(active + 1), autoplayMs);
    return () => window.clearTimeout(id);
  }, [active, autoplayMs, paused, stopped, fade, goTo]);

  const playing = Boolean(autoplayMs) && !paused && !stopped;
  const overlay = controls === "overlay";
  const arrowClasses = cn(
    "absolute top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full shadow-lg transition-colors",
    overlay ? "hidden bg-primary/80 text-white hover:bg-primary md:flex" : "bg-white/15 text-white backdrop-blur hover:bg-white/30",
  );

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      className={cn("relative", className)}
      {...(pauseOnHover && { onMouseEnter: () => setPaused(true), onMouseLeave: () => setPaused(false) })}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {fade ? (
        // All slides share one grid cell, so the tallest defines the height; only the active one is visible.
        <div className="grid h-full">
          {slides.map((slide, index) => (
            <div
              key={index}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${slides.length}`}
              aria-hidden={index !== active}
              inert={index !== active}
              className={cn(
                "[grid-area:1/1] transition-opacity duration-1000 ease-out motion-reduce:transition-none",
                index === active ? "opacity-100" : "opacity-0",
              )}
            >
              {slide}
            </div>
          ))}
        </div>
      ) : (
        <div
          ref={trackRef}
          className={cn("flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden", gapClassName)}
        >
          {slides.map((slide, index) => (
            <div
              key={index}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${slides.length}`}
              className={cn("shrink-0 snap-start", slideClassName)}
            >
              {slide}
            </div>
          ))}
        </div>
      )}

      {pageCount > 1 && (
        <>
          {arrows && (
            <>
              <button
                type="button"
                aria-label="Previous slide"
                onClick={() => goTo(active - 1)}
                className={cn(arrowClasses, overlay ? "left-4" : "left-0 lg:-left-6")}
              >
                <ChevronLeft className="size-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next slide"
                onClick={() => goTo(active + 1)}
                className={cn(arrowClasses, overlay ? "right-4" : "right-0 lg:-right-6")}
              >
                <ChevronRight className="size-5" aria-hidden="true" />
              </button>
            </>
          )}

          <div className={cn("flex items-center justify-center gap-2", overlay ? "absolute inset-x-0 bottom-6 z-10" : "mt-8", dotsClassName)}>
            {autoplayMs && (
              <button
                type="button"
                aria-label={stopped ? "Play slideshow" : "Pause slideshow"}
                onClick={() => setStopped((value) => !value)}
                className="mr-1 flex size-8 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur transition-colors hover:bg-black/60"
              >
                {stopped ? <Play className="size-3.5" aria-hidden="true" /> : <Pause className="size-3.5" aria-hidden="true" />}
              </button>
            )}
            {Array.from({ length: pageCount }, (_, index) => {
              const current = index === active;
              return (
                <button
                  key={index}
                  type="button"
                  aria-label={`Go to slide ${index + 1}`}
                  aria-current={current}
                  onClick={() => goTo(index)}
                  className={cn(
                    "relative h-1.5 overflow-hidden rounded-full transition-all",
                    current ? "w-10 bg-white/40" : "w-4 bg-white/50 hover:bg-white/80",
                  )}
                >
                  {/* The active dot fills up over the autoplay interval, showing when the next photo arrives. */}
                  {current && (
                    <span
                      key={`${active}-${playing}`}
                      aria-hidden="true"
                      style={{ "--duration": `${autoplayMs ?? 0}ms` } as CSSProperties}
                      className={cn(
                        "absolute inset-0 origin-left rounded-full bg-white",
                        playing && "animate-progress motion-reduce:animate-none",
                      )}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
