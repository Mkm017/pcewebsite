import Image from "next/image";
import type { ReactNode } from "react";
import type { MediaItem } from "@/types/content";
import { Card } from "./Card";
import { Icon } from "./Icon";

interface MediaCardProps extends MediaItem {
  /** Small label over the image, e.g. "B.Tech, 4 years". */
  badge?: ReactNode;
  ctaLabel?: string;
}

/** Image-topped card for programmes, facilities, news… */
export function MediaCard({ title, description, image, href, badge, ctaLabel = "Learn more" }: MediaCardProps) {
  return (
    <Card href={href} interactive className="flex h-full flex-col">
      <div className="relative aspect-[16/10] overflow-hidden bg-mist">
        <Image
          src={image}
          alt=""
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
        {badge && (
          <span className="absolute left-3 top-3 rounded-md bg-white px-2.5 py-1 text-xs font-semibold text-primary">
            {badge}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold leading-snug text-ink">{title}</h3>
        <p className="mt-2 flex-1 leading-relaxed text-muted">{description}</p>
        {href && (
          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline decoration-primary/30 underline-offset-4 group-hover:decoration-primary">
            {ctaLabel}
            <Icon name="arrowRight" className="size-4" />
          </span>
        )}
      </div>
    </Card>
  );
}
