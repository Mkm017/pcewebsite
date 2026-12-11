import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { SmartLink } from "./SmartLink";

interface CardProps {
  /** When set, the whole card becomes a link. */
  href?: string;
  /** Hover feedback (border + shadow). Defaults to true for linked cards, so hover means "clickable". */
  interactive?: boolean;
  className?: string;
  children: ReactNode;
}

/** Base white surface: flat with a hairline border. Every card-like component builds on this. */
export function Card({ href, interactive = Boolean(href), className, children }: CardProps) {
  const classes = cn(
    "block overflow-hidden rounded-lg border border-line bg-white shadow-card",
    interactive && "group transition-[border-color,box-shadow] duration-200 hover:border-primary/40 hover:shadow-card-hover",
    className,
  );

  if (href) {
    return (
      <SmartLink href={href} className={classes}>
        {children}
      </SmartLink>
    );
  }

  return <div className={classes}>{children}</div>;
}
