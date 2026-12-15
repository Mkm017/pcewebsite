import { cn } from "@/lib/cn";
import type { Testimonial } from "@/types/content";

interface TestimonialCardProps extends Testimonial {
  /** "dark" for primary-coloured sections (testimonials); "light" for white sections (leadership messages). */
  tone?: "dark" | "light";
}

/** Quote card with an initials avatar. */
export function TestimonialCard({ quote, name, meta, tone = "dark" }: TestimonialCardProps) {
  const dark = tone === "dark";
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);

  return (
    <figure
      className={cn(
        "flex h-full flex-col rounded-lg p-7",
        dark ? "border border-white/10 bg-white/[0.06]" : "border border-line bg-white shadow-card",
      )}
    >
      <span aria-hidden="true" className={cn("font-heading text-5xl leading-none", dark ? "text-white/30" : "text-brand-red")}>
        &ldquo;
      </span>
      <blockquote className={cn("mt-1 flex-1 text-base leading-relaxed", dark ? "text-white/90" : "text-ink")}>
        {quote}
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-3">
        <span
          className={cn(
            "flex size-11 shrink-0 items-center justify-center rounded-full font-semibold",
            dark ? "bg-white text-primary" : "bg-primary text-white",
          )}
        >
          {initials}
        </span>
        <span>
          <span className={cn("block font-semibold", dark ? "text-white" : "text-ink")}>{name}</span>
          <span className={cn("block text-sm", dark ? "text-white/70" : "text-muted")}>{meta}</span>
        </span>
      </figcaption>
    </figure>
  );
}
