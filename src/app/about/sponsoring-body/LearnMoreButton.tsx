"use client";

import Link from "next/link";
import type { ReactNode } from "react";

interface LearnMoreButtonProps {
  href: string;
  children: ReactNode;
}

/**
 * Page-specific primary CTA link for Sponsoring Body that resets scroll to the top
 * immediately before Next.js client navigation (overriding smooth-scroll delay).
 */
export function LearnMoreButton({ href, children }: LearnMoreButtonProps) {
  return (
    <Link
      href={href}
      scroll
      onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}
      className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-accent-dark hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {children}
    </Link>
  );
}
