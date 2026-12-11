import Image from "next/image";
import type { ReactNode } from "react";
import { Button, Section, SectionHeading, StatCard } from "@/components/ui";
import { cn } from "@/lib/cn";
import type { NavLink, Stat } from "@/types/content";
import type { SectionIntroProps } from "./types";

interface SplitSectionProps extends SectionIntroProps {
  paragraphs: string[];
  image: string;
  imageAlt?: string;
  /** "cover" crops a photo to fill the frame; "contain" shows a diagram or artwork whole. */
  imageFit?: "cover" | "contain";
  /** Frame shape. Match it to the photo: a portrait photo in a landscape frame gets cropped to a sliver. */
  imageAspect?: "landscape" | "portrait" | "square";
  /** Put the image on the left instead of the right (desktop). */
  reverse?: boolean;
  stats?: Stat[];
  /** Small card overlapping the photo, e.g. "Est. 2000". */
  badge?: Stat;
  cta?: NavLink;
  /** Extra content under the paragraphs, e.g. a CheckList. */
  children?: ReactNode;
}

/** Text on one side, an image on the other. Used for the college intro, graduate attributes and similar. */
export function SplitSection({
  id,
  title,
  paragraphs,
  image,
  imageAlt = "",
  imageFit = "cover",
  imageAspect = "landscape",
  reverse = false,
  stats,
  badge,
  cta,
  children,
  background = "muted",
}: SplitSectionProps) {
  const contain = imageFit === "contain";
  const portrait = imageAspect === "portrait";
  const aspect = { landscape: "aspect-[4/3]", portrait: "aspect-[4/5]", square: "aspect-square" }[imageAspect];

  return (
    <Section id={id} background={background}>
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className={cn(reverse && "lg:order-2")}>
          <SectionHeading title={title} align="left" className="mb-6" />
          <div className="max-w-prose space-y-4 text-base leading-relaxed text-muted">
            {paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
          {children && <div className="mt-6">{children}</div>}
          {stats && (
            <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8">
              {stats.map((stat) => (
                <StatCard key={stat.label} {...stat} />
              ))}
            </div>
          )}
          {cta && (
            <Button href={cta.href} variant="secondary" className="mt-10">
              {cta.label}
            </Button>
          )}
        </div>

        {/* Portrait photos get a narrower column so they don't tower over the text. */}
        <div className={cn("relative w-full", portrait && "mx-auto max-w-[30rem]", reverse && "lg:order-1")}>
          <div className={cn("relative overflow-hidden rounded-lg", aspect)}>
            <Image
              src={image}
              alt={imageAlt}
              fill
              sizes={portrait ? "(min-width: 640px) 30rem, 100vw" : "(min-width: 1024px) 50vw, 100vw"}
              className={contain ? "object-contain" : "object-cover"}
            />
          </div>
          {badge && (
            <p className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-lg border border-line bg-white px-5 py-3 shadow-card">
              <span className="font-heading text-2xl font-bold text-primary">{badge.value}</span>
              <span className="max-w-28 text-xs leading-tight text-muted">{badge.label}</span>
            </p>
          )}
        </div>
      </div>
    </Section>
  );
}
