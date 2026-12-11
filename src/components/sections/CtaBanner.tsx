import { Button, Container } from "@/components/ui";
import type { NavLink } from "@/types/content";

interface CtaBannerProps {
  title: string;
  description?: string;
  primaryAction: NavLink;
  secondaryAction?: NavLink;
  /** "inline" sits inside another section; "standalone" is a full section of its own. */
  variant?: "inline" | "standalone";
}

/** Call-to-action panel ("Ready to Start Your Journey?"): solid brand colour, copy left, actions right. */
export function CtaBanner({ title, description, primaryAction, secondaryAction, variant = "inline" }: CtaBannerProps) {
  const panel = (
    <div className="relative overflow-hidden rounded-lg bg-primary-dark bg-dots px-6 py-10 text-white md:px-12 md:py-12">
      <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5 bg-accent" />
      <div className="relative flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold md:text-3xl">{title}</h2>
          {description && <p className="mt-2 text-white/80">{description}</p>}
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <Button href={primaryAction.href}>
            {primaryAction.label}
          </Button>
          {secondaryAction && (
            <Button href={secondaryAction.href} variant="outlineLight">
              {secondaryAction.label}
            </Button>
          )}
        </div>
      </div>
    </div>
  );

  if (variant === "inline") return panel;

  return (
    <section className="bg-white py-16">
      <Container>{panel}</Container>
    </section>
  );
}
