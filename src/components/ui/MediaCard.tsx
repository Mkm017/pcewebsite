import Image from "next/image";
import type { ReactNode } from "react";
import type { MediaItem } from "@/types/content";
import { Card } from "./Card";
import { cn } from "@/lib/cn";
import { Icon, type IconName } from "./Icon";
import { IconBadge } from "./IconBadge";

interface MediaCardProps extends MediaItem {
  /** Small label over the image, e.g. "B.Tech, 4 years". */
  badge?: ReactNode;
  ctaLabel?: string;
  /** Icon tile standing on the photo's lower edge. */
  icon?: IconName;
  /** Extra line under the description, e.g. careers a programme leads to. */
  note?: string;
}

/** Image-topped card for programmes, facilities, news… */
export function MediaCard({ title, description, image, href, badge, ctaLabel = "Learn more", icon, note }: MediaCardProps) {
  return (
    <Card href={href} interactive className="flex h-full flex-col">
      <div className="relative aspect-[16/10] overflow-hidden bg-mist">
        <Image
          src={image}
          alt=""
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {badge && (
          <span className="absolute left-3 top-3 rounded-md bg-white px-2.5 py-1 text-xs font-semibold text-primary">
            {badge}
          </span>
        )}
      </div>
      <div className={cn("relative flex flex-1 flex-col p-6", icon && "pt-9")}>
        {icon && <IconBadge name={icon} tone="solid" className="absolute -top-6 left-6 ring-4 ring-white" />}
        <h3 className="text-xl font-semibold leading-snug text-ink">{title}</h3>
        <p className="mt-2 flex-1 leading-relaxed text-muted">{description}</p>
        {note && <p className="mt-4 border-t border-line pt-4 text-sm leading-relaxed text-ink">{note}</p>}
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
