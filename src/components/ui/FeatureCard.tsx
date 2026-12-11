import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";
import type { Feature } from "@/types/content";
import { Card } from "./Card";
import { IconBadge } from "./IconBadge";

interface FeatureCardProps extends Feature {
  /**
   * "stacked": icon above text, for describing features (default).
   * "row": icon, text and a chevron in one line, for task links people should click.
   */
  layout?: "stacked" | "row";
  className?: string;
}

/**
 * Icon + title + description. Used for features, values, eligibility and quick tasks.
 * Only linked cards react to hover, so hover always means "this is clickable".
 */
export function FeatureCard({ title, description, icon, href, layout = "stacked", className }: FeatureCardProps) {
  if (layout === "row") {
    return (
      <Card href={href} className={cn("flex items-center gap-4 p-5 sm:p-6", className)}>
        <IconBadge name={icon} tone="solid" size="lg" />
        <span className="min-w-0 flex-1">
          <span className="block font-heading text-xl font-semibold leading-snug text-ink">{title}</span>
          <span className="mt-1 block text-muted">{description}</span>
        </span>
        {href && (
          <ChevronRight className="size-5 shrink-0 text-primary transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        )}
      </Card>
    );
  }

  return (
    <Card href={href} className={cn("p-6 sm:p-7", className)}>
      <IconBadge name={icon} tone="solid" className="mb-5" />
      <h3 className="text-xl font-semibold text-ink">{title}</h3>
      <p className="mt-2 leading-relaxed text-muted">{description}</p>
    </Card>
  );
}
