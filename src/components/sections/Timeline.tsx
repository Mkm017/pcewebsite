"use client";

import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Container, SectionHeading } from "@/components/ui";
import { cn } from "@/lib/cn";
import { centerInStrip } from "@/lib/scroll";
import type { Milestone } from "@/types/content";

interface TimelineProps {
  id?: string;
  title: string;
  description?: string;
  /** Oldest first. */
  milestones: Milestone[];
  /** Year selected on first view; defaults to the latest. */
  initialYear?: string;
}

/**
 * Interactive timeline: a rail of years to pick from (click, arrow keys, or the previous / next
 * buttons) and, below it, what happened in the chosen year with links to the proof.
 * The rail is an ARIA tab list, so it works with a keyboard and a screen reader.
 */
export function Timeline({ id, title, description, milestones, initialYear }: TimelineProps) {
  const [index, setIndex] = useState(() => {
    const start = milestones.findIndex((m) => m.year === initialYear);
    return start === -1 ? milestones.length - 1 : start;
  });
  const railRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = milestones[index];
  const panelId = `${id ?? "timeline"}-panel`;

  // Keep the chosen year visible when the rail scrolls (phones).
  useEffect(() => {
    const rail = railRef.current;
    const tab = tabRefs.current[index];
    if (rail && tab) centerInStrip(rail, tab);
  }, [index]);

  const select = (next: number, focus = false) => {
    const clamped = Math.min(Math.max(next, 0), milestones.length - 1);
    setIndex(clamped);
    if (focus) tabRefs.current[clamped]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const moves: Record<string, number> = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: milestones.length - 1 };
    if (event.key in moves) {
      event.preventDefault();
      select(moves[event.key], true);
    }
  };

  const stepButton =
    "inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white hover:text-primary disabled:pointer-events-none disabled:opacity-30";

  return (
    <section id={id} className="relative overflow-hidden bg-primary-dark bg-dots py-14 text-white md:py-[4.5rem]">
      <Container>
        <SectionHeading title={title} description={description} tone="light" className="mb-10" />

        <div className="flex items-center gap-3">
          <button type="button" className={stepButton} onClick={() => select(index - 1)} disabled={index === 0} aria-label="Previous year">
            <ChevronLeft className="size-5" />
          </button>

          <div ref={railRef} className="relative min-w-0 flex-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div role="tablist" aria-label="Years" onKeyDown={onKeyDown} className="relative flex min-w-max justify-between gap-2 px-2 sm:gap-4">
              {/* The rail line, from the first dot to the last, filled in red up to the chosen year. */}
              <span aria-hidden="true" className="absolute inset-x-10 top-[1.0625rem] h-0.5 bg-white/20" />
              <span
                aria-hidden="true"
                className="absolute left-10 top-[1.0625rem] h-0.5 bg-brand-red transition-[width] duration-500 motion-reduce:transition-none"
                style={{ width: `calc((100% - 5rem) * ${milestones.length > 1 ? index / (milestones.length - 1) : 0})` }}
              />
              {milestones.map((milestone, i) => {
                const active = i === index;
                return (
                  <button
                    key={milestone.year}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`${panelId}-tab-${milestone.year}`}
                    aria-selected={active}
                    aria-controls={panelId}
                    tabIndex={active ? 0 : -1}
                    onClick={() => select(i)}
                    className="group relative flex w-16 flex-col items-center gap-3 rounded-md pb-1 outline-offset-4 focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <span
                      className={cn(
                        "relative mt-2 block size-5 rounded-full border-2 transition-all duration-300",
                        active
                          ? "scale-125 border-white bg-brand-red shadow-[0_0_0_6px_rgb(255_255_255/0.12)]"
                          : i < index
                            ? "border-brand-red bg-brand-red"
                            : "border-white/50 bg-primary-dark group-hover:border-white",
                      )}
                    />
                    <span
                      className={cn(
                        "font-heading text-lg tabular-nums transition-colors",
                        active ? "font-bold text-white" : "text-white/60 group-hover:text-white",
                      )}
                    >
                      {milestone.year}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            className={stepButton}
            onClick={() => select(index + 1)}
            disabled={index === milestones.length - 1}
            aria-label="Next year"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>

        <div
          id={panelId}
          role="tabpanel"
          aria-labelledby={`${panelId}-tab-${current.year}`}
          className="mt-10 grid gap-6 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-10"
        >
          <div key={current.year} className="animate-fade-up motion-reduce:animate-none">
            <p className="font-heading text-6xl font-bold leading-none tabular-nums text-white md:text-7xl">{current.year}</p>
            <p className="mt-3 text-white/70">
              {current.events.length} {current.events.length === 1 ? "milestone" : "milestones"}
            </p>
          </div>

          <ul key={`${current.year}-events`} className="grid gap-4 sm:grid-cols-2">
            {current.events.map((event, i) => (
              <li
                key={event.title}
                style={{ animationDelay: `${i * 70}ms` }}
                className="flex animate-fade-up flex-col rounded-lg border-t-4 border-brand-red bg-white p-5 text-ink shadow-card motion-reduce:animate-none"
              >
                <h3 className="font-heading text-lg font-semibold leading-snug text-primary">{event.title}</h3>
                <p className="mt-2 flex-1 text-[0.9375rem] leading-relaxed text-muted">{event.description}</p>
                {event.href && (
                  <a
                    href={event.href}
                    className="mt-4 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-accent transition-[gap] hover:gap-2.5 hover:text-accent-dark"
                  >
                    See the documents <ArrowRight className="size-4" aria-hidden="true" />
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
