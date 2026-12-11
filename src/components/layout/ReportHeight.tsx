"use client";

import { useEffect } from "react";

interface ReportHeightProps {
  /** CSS selector of the element(s) to measure. */
  selector: string;
  /** CSS custom property set on <html>, e.g. "--header-h". */
  variable: `--${string}`;
}

/**
 * Publishes the combined height of the matching elements that are currently sticky
 * (hidden or static ones count as 0) as a CSS variable. Sticky elements stack under it,
 * and anchor links scroll past it (see scroll-padding-top in globals.css).
 */
export function ReportHeight({ selector, variable }: ReportHeightProps) {
  useEffect(() => {
    const elements = [...document.querySelectorAll<HTMLElement>(selector)];
    if (elements.length === 0) return;
    const root = document.documentElement;

    const update = () => {
      const height = elements
        .filter((element) => getComputedStyle(element).position === "sticky")
        .reduce((sum, element) => sum + element.getBoundingClientRect().height, 0);
      root.style.setProperty(variable, `${Math.round(height)}px`);
    };

    const observer = new ResizeObserver(update);
    elements.forEach((element) => observer.observe(element));
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
      root.style.removeProperty(variable);
    };
  }, [selector, variable]);

  return null;
}
