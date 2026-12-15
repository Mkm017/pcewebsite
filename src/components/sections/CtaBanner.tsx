import Image from "next/image";
import { Button, Container } from "@/components/ui";
import { cn } from "@/lib/cn";
import { images } from "@/lib/images";
import type { NavLink } from "@/types/content";

interface CtaBannerProps {
  title: string;
  description?: string;
  /** Short fact applicants need at this point, e.g. the REAP code. */
  note?: string;
  primaryAction: NavLink;
  secondaryAction?: NavLink;
  image?: string;
  /** "inline" sits inside another section; "standalone" is a full section of its own. */
  variant?: "inline" | "standalone";
}

/** Call-to-action panel: copy and actions on deep indigo, a campus photo with a slanted edge beside it. */
export function CtaBanner({
  title,
  description,
  note,
  primaryAction,
  secondaryAction,
  image = images.hero.plaza,
  variant = "inline",
}: CtaBannerProps) {
  const panel = (
    <div className="relative overflow-hidden rounded-lg bg-primary-dark bg-dots text-white">
      <div className="px-6 py-10 md:w-[58%] md:px-12 md:py-12">
        <h2 className="text-2xl font-bold md:text-3xl">{title}</h2>
        {description && <p className="mt-2 text-white/80">{description}</p>}
        {note && <p className="mt-4 inline-block rounded-md bg-white/10 px-3 py-1.5 text-sm font-semibold">{note}</p>}
        <div className={cn("flex flex-wrap gap-3", note ? "mt-5" : "mt-7")}>
          <Button href={primaryAction.href}>{primaryAction.label}</Button>
          {secondaryAction && (
            <Button href={secondaryAction.href} variant="outlineLight">
              {secondaryAction.label}
            </Button>
          )}
        </div>
      </div>
      <div className="absolute inset-y-0 right-0 hidden w-[40%] md:block">
        <div aria-hidden="true" className="absolute inset-0 -translate-x-2 bg-brand-red clip-slant" />
        <div className="absolute inset-0 bg-primary clip-slant">
          <Image src={image} alt="" fill sizes="40vw" className="object-cover" />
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
