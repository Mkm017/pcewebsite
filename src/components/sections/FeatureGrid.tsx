import type { ReactNode } from "react";
import { FeatureCard, Section, SectionHeading, StatCard } from "@/components/ui";
import { cn } from "@/lib/cn";
import type { Feature, Stat } from "@/types/content";
import type { SectionIntroProps } from "./types";

const columnClasses = {
  2: "md:grid-cols-2",
  3: "md:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
} as const;

interface FeatureGridProps extends SectionIntroProps {
  features: Feature[];
  /** Optional row of figures above the features. */
  stats?: Stat[];
  columns?: keyof typeof columnClasses;
  /** Extra content after the grid, e.g. a CtaBanner. */
  footer?: ReactNode;
}

/**
 * Heading + optional stats row + grid of FeatureCards.
 * Powers "Why Choose PCE", core values, accreditations and eligibility.
 */
export function FeatureGrid({
  id,
  title,
  description,
  features,
  stats,
  columns = 3,
  footer,
  background = "white",
}: FeatureGridProps) {
  return (
    <Section id={id} background={background}>
      <SectionHeading title={title} description={description} />
      {stats && (
        <div className="mb-12 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>
      )}
      <div className={cn("grid gap-6", columnClasses[columns])}>
        {features.map((feature) => (
          <FeatureCard key={feature.title} {...feature} />
        ))}
      </div>
      {footer && <div className="mt-16">{footer}</div>}
    </Section>
  );
}
