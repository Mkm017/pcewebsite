"use client";

import { useEffect, useRef, useState } from "react";
import { Breadcrumbs, Container } from "@/components/ui";
import { cn } from "@/lib/cn";
import { centerInStrip } from "@/lib/scroll";
import type { NavLink } from "@/types/content";
import { ReportHeight } from "./ReportHeight";

export interface PageSection {
  id: string;
  label: string;
}

interface PageBarProps {
  breadcrumbs: NavLink[];
  /** In-page sections, listed as jump links that highlight the one being read. */
  sections?: PageSection[];
}

/**
 * Sticky wayfinding bar directly under the header on every inner page:
 * where you are (breadcrumb) and what's on this page (section links).
 */
export function PageBar({ breadcrumbs, sections = [] }: PageBarProps) {
  const [activeId, setActiveId] = useState<string>();
  const listRef = useRef<HTMLUListElement>(null);
  const [pill, setPill] = useState<{ left: number; top: number; width: number; height: number }>();

  // Scroll-spy: the active section is the last one whose top has passed the sticky bars.
  useEffect(() => {
    if (sections.length === 0) return;
    const targets = sections
      .map((section) => document.getElementById(section.id))
      .filter((element): element is HTMLElement => element !== null);

    const update = () => {
      const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      let current: string | undefined;
      for (const target of targets) {
        if (target.getBoundingClientRect().top - offset <= 8) current = target.id;
      }
      setActiveId(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [sections]);

  // Keep the highlighted link in view when the list is wider than the bar, gliding to it, and
  // move the highlight pill under it. The pill is re-measured when the list changes size (fonts, resize).
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      const active = list.querySelector<HTMLElement>("[aria-current]")?.parentElement;
      setPill(active ? { left: active.offsetLeft, top: active.offsetTop, width: active.offsetWidth, height: active.offsetHeight } : undefined);
      return active;
    };
    const active = measure();
    if (active) centerInStrip(list, active);
    const observer = new ResizeObserver(() => measure());
    observer.observe(list);
    return () => observer.disconnect();
  }, [activeId]);

  return (
    <div data-page-bar className="sticky top-[var(--header-h,0px)] z-40 border-b border-line bg-white/95 shadow-[0_8px_20px_-16px_rgb(26_28_58/0.35)] backdrop-blur">
      <Container className="flex flex-col gap-2 py-2.5 lg:min-h-16 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:py-3">
        <Breadcrumbs items={breadcrumbs} className="min-w-0 lg:max-w-[55%] lg:shrink-0" />

        {sections.length > 0 && (
          <nav aria-label="On this page" className="-mx-1 flex min-w-0 items-center gap-3 lg:flex-1 lg:justify-end">
            <span className="hidden shrink-0 text-sm font-semibold text-ink xl:inline">On this page</span>
            <ul ref={listRef} className="relative flex gap-1 overflow-x-auto px-1 pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {/* Highlight behind the current link; it slides from one link to the next. */}
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute left-0 top-0 rounded-full bg-primary transition-[transform,width,opacity] duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none",
                  pill ? "opacity-100" : "opacity-0",
                )}
                style={pill && { transform: `translate(${pill.left}px, ${pill.top}px)`, width: pill.width, height: pill.height }}
              />
              {sections.map((section) => {
                const active = section.id === activeId;
                return (
                  <li key={section.id} className="relative shrink-0">
                    <a
                      href={`#${section.id}`}
                      aria-current={active ? "location" : undefined}
                      className={cn(
                        "block rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-colors duration-300",
                        active
                          ? "border-transparent text-white"
                          : "border-line-strong/50 text-primary hover:border-primary hover:bg-mist",
                      )}
                    >
                      {section.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </Container>
      <ReportHeight selector="[data-page-bar]" variable="--pagebar-h" />
    </div>
  );
}
