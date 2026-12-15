"use client";

import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Container, Icon } from "@/components/ui";
import { cn } from "@/lib/cn";
import type { Milestone } from "@/types/content";

interface TimelineProps {
  id?: string;
  title: string;
  description?: string;
  /** Oldest first. The first entry is treated as the founding year. */
  milestones: Milestone[];
}

/** Share of the viewport height, from the top, where a year counts as "being read". */
const READING_LINE = 0.45;
/** A year's cards appear once its top passes this share of the viewport height. */
const REVEAL_LINE = 0.85;

/**
 * Timeline told as the reader scrolls.
 *
 * - The years run down a rail. A red line fills the rail as the page scrolls, and each year's
 *   cards rise into place when they reach the screen.
 * - On wide screens a sticky column shows the year being read in large type, with an index of
 *   every year to jump to.
 * - Reduced motion: everything is shown at once, with no movement.
 */
export function Timeline({ id, title, description, milestones }: TimelineProps) {
  const [active, setActive] = useState(0);
  // -1 before hydration, so the server HTML shows every year; after that, years past this index are hidden until reached.
  const [revealed, setRevealed] = useState(-1);
  const railRef = useRef<HTMLOListElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const yearRefs = useRef<(HTMLLIElement | null)[]>([]);

  const last = milestones.length - 1;
  const founded = Number(milestones[0].year);
  const prefix = id ?? "timeline";

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;

    const update = () => {
      frame = 0;
      const height = window.innerHeight;
      const reading = height * READING_LINE;

      // Fill the rail down to the reading line.
      const box = rail.getBoundingClientRect();
      const progress = Math.min(Math.max((reading - box.top) / box.height, 0), 1);
      if (fillRef.current) fillRef.current.style.transform = `scaleY(${progress})`;

      // The year being read is the last one whose top has passed the reading line.
      let current = 0;
      let shown = still ? last : 0;
      yearRefs.current.forEach((year, i) => {
        if (!year) return;
        const top = year.getBoundingClientRect().top;
        if (top <= reading) current = i;
        if (top <= height * REVEAL_LINE) shown = Math.max(shown, i);
      });
      setActive(current);
      // Years never hide again once shown.
      setRevealed((before) => Math.max(before, shown));
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [last]);

  const current = milestones[active];
  const age = Number(current.year) - founded;
  const hidden = (i: number) => revealed >= 0 && i > revealed;

  return (
    <section id={id} aria-labelledby={`${prefix}-title`} className="relative bg-primary-dark bg-dots py-14 text-white md:py-[4.5rem]">
      <Container>
        <div className="max-w-2xl">
          <h2 id={`${prefix}-title`} className="text-3xl font-bold text-white md:text-4xl">
            {title}
          </h2>
          {description && <p className="mt-4 text-base leading-relaxed text-white/80">{description}</p>}
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
          {/* The year being read, and an index of every year (wide screens). */}
          <div aria-hidden="true" className="hidden lg:block">
            <div className="sticky top-[calc(var(--header-h,0px)+var(--pagebar-h,0px)+2.5rem)]">
              <p
                key={current.year}
                className="animate-fade-up font-heading text-8xl leading-none font-bold tabular-nums text-transparent [-webkit-text-stroke:1.5px_white] motion-reduce:animate-none"
              >
                {current.year}
              </p>
              <span className="mt-5 block h-1 w-14 rounded-full bg-brand-red" />
              <p className="mt-4 font-semibold text-white">{age === 0 ? "The year it began" : `${age} ${age === 1 ? "year" : "years"} after founding`}</p>
              <p className="mt-1 text-sm text-white/60">
                {current.events.length} {current.events.length === 1 ? "milestone" : "milestones"}
              </p>

              <ol className="mt-8 flex flex-wrap gap-1.5">
                {milestones.map((milestone, i) => (
                  <li key={milestone.year}>
                    <a
                      href={`#${prefix}-${milestone.year}`}
                      tabIndex={-1}
                      className={cn(
                        "block rounded-full px-2.5 py-1 text-sm tabular-nums transition-colors duration-300",
                        i === active
                          ? "bg-brand-red font-semibold text-white"
                          : i < active
                            ? "text-white/85 hover:bg-white/10"
                            : "text-white/45 hover:bg-white/10 hover:text-white",
                      )}
                    >
                      {milestone.year}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* The rail: a faint line, the red fill that follows the scroll, and one stop per year. */}
          <ol ref={railRef} className="relative">
            <span aria-hidden="true" className="absolute top-2 bottom-0 left-[0.4375rem] w-0.5 bg-white/15" />
            <span
              ref={fillRef}
              aria-hidden="true"
              style={{ transform: "scaleY(0)" }}
              className="absolute top-2 bottom-0 left-[0.4375rem] w-0.5 origin-top bg-brand-red"
            />

            {milestones.map((milestone, i) => {
              const reached = i <= active;
              const years = Number(milestone.year) - founded;
              return (
                <li
                  key={milestone.year}
                  id={`${prefix}-${milestone.year}`}
                  ref={(el) => {
                    yearRefs.current[i] = el;
                  }}
                  className="relative pb-14 pl-10 last:pb-0 sm:pl-12"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-2 left-0 size-4 rounded-full border-2 transition-all duration-500",
                      i === active
                        ? "scale-125 border-white bg-brand-red shadow-[0_0_0_6px_rgb(255_255_255/0.12)]"
                        : reached
                          ? "border-brand-red bg-brand-red"
                          : "border-white/45 bg-primary-dark",
                    )}
                  />

                  <div
                    className={cn(
                      "transition-[opacity,translate] duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none",
                      hidden(i) ? "translate-y-8 opacity-0" : "translate-y-0 opacity-100",
                    )}
                  >
                    <h3 className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span
                        className={cn(
                          "font-heading text-3xl leading-none font-bold tabular-nums transition-colors duration-500 md:text-4xl",
                          reached ? "text-white" : "text-white/55",
                        )}
                      >
                        {milestone.year}
                      </span>
                      <span className="text-sm text-white/60">{years === 0 ? "Founded" : `${years} ${years === 1 ? "year" : "years"} after founding`}</span>
                    </h3>

                    <ul className={cn("mt-5 grid gap-4", milestone.events.length > 1 && "md:grid-cols-2")}>
                      {milestone.events.map((event, j) => (
                        <li
                          key={event.title}
                          style={{ transitionDelay: hidden(i) ? undefined : `${120 + j * 90}ms` }}
                          className={cn(
                            "relative flex flex-col overflow-hidden rounded-lg bg-white p-5 text-ink shadow-card transition-[opacity,translate] duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none sm:p-6",
                            hidden(i) ? "translate-y-6 opacity-0" : "translate-y-0 opacity-100",
                          )}
                        >
                          <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-brand-red" />
                          <div className="flex items-center gap-3">
                            <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-md bg-primary/8 text-primary">
                              <Icon name={event.icon ?? "award"} className="size-[1.125rem]" />
                            </span>
                            {event.tag && <span className="text-sm font-semibold text-accent">{event.tag}</span>}
                          </div>
                          <h4 className="mt-4 font-heading text-lg leading-snug font-semibold text-primary">{event.title}</h4>
                          <p className="mt-2 flex-1 text-[0.9375rem] leading-relaxed text-muted">{event.description}</p>
                          {event.href && (
                            <a
                              href={event.href}
                              className="mt-4 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-primary transition-[gap,color] hover:gap-2.5 hover:text-accent"
                            >
                              See the documents <ArrowRight className="size-4" aria-hidden="true" />
                            </a>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}
