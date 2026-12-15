import type { ReactNode } from "react";
import { MediaCard, Section, SectionHeading, type IconName } from "@/components/ui";
import type { MediaItem } from "@/types/content";
import type { SectionIntroProps } from "./types";

export interface MediaGridItem extends MediaItem {
  badge?: ReactNode;
  icon?: IconName;
  note?: string;
}

interface MediaGridProps extends SectionIntroProps {
  items: MediaGridItem[];
  ctaLabel?: string;
  /** Content after the grid, e.g. a "View all" button. */
  footer?: ReactNode;
}

/** Heading + responsive grid of image cards. Used for programmes and campus facilities. */
export function MediaGrid({ id, title, description, items, ctaLabel, footer, background = "muted" }: MediaGridProps) {
  return (
    <Section id={id} background={background}>
      <SectionHeading title={title} description={description} />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <MediaCard key={item.title} {...item} ctaLabel={ctaLabel} />
        ))}
      </div>
      {footer && <div className="mt-10">{footer}</div>}
    </Section>
  );
}
