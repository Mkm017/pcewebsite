import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface SectionHeadingProps {
  title: string;
  description?: ReactNode;
  align?: "center" | "left";
  tone?: "dark" | "light";
  as?: "h1" | "h2";
  /** "lg" for section titles, "md" for headings inside a card or panel. */
  size?: "md" | "lg";
  className?: string;
}

/** Section title with the red underline bar used throughout the site. */
export function SectionHeading({
  title,
  description,
  align = "center",
  tone = "dark",
  as: Tag = "h2",
  size = "lg",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("mb-12 max-w-3xl", align === "center" ? "mx-auto text-center" : "text-left", className)}>
      <Tag className={cn("font-bold", size === "lg" ? "text-3xl md:text-4xl" : "text-2xl", tone === "dark" ? "text-primary" : "text-white")}>
        {title}
      </Tag>
      <span
        aria-hidden="true"
        className={cn("mt-4 block h-1 w-12 bg-brand-red", align === "center" && "mx-auto")}
      />
      {description && (
        <p className={cn("mt-5 text-base leading-relaxed", tone === "dark" ? "text-muted" : "text-white/80")}>
          {description}
        </p>
      )}
    </div>
  );
}
