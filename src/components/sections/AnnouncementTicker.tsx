import { Megaphone } from "lucide-react";
import { Button, SmartLink } from "@/components/ui";
import type { Announcement } from "@/types/content";

interface AnnouncementTickerProps {
  label?: string;
  items: Announcement[];
}

/** Scrolling news strip under the hero. Pure CSS marquee; pauses on hover. */
export function AnnouncementTicker({ label = "Announcements", items }: AnnouncementTickerProps) {
  // Duplicated once so the -50% translate loops seamlessly.
  const loop = [...items, ...items];

  return (
    <section aria-label={label} className="flex items-stretch border-b border-line bg-mist-deep text-ink">
      <p className="flex shrink-0 items-center gap-2 bg-primary px-4 py-3.5 text-sm font-semibold text-white md:px-6">
        <Megaphone className="size-4" aria-hidden="true" />
        <span className="hidden sm:inline">{label}</span>
      </p>
      <div className="group relative flex-1 overflow-hidden">
        <ul className="flex w-max animate-marquee items-center gap-12 py-3.5 pl-8 group-hover:[animation-play-state:paused]">
          {loop.map((item, index) => (
            <li key={index} aria-hidden={index >= items.length} className="flex items-center gap-3 whitespace-nowrap text-sm">
              <span className="size-1.5 rounded-full bg-accent-light" aria-hidden="true" />
              {item.href ? (
                <SmartLink href={item.href} tabIndex={index >= items.length ? -1 : undefined} className="underline-offset-4 hover:underline">
                  {item.text}
                </SmartLink>
              ) : (
                item.text
              )}
            </li>
          ))}
        </ul>
      </div>
      {/* Right padding keeps the button clear of the floating contact buttons. */}
      <div className="hidden shrink-0 items-center pl-4 pr-20 md:flex">
        <Button href="/contact" variant="secondary" size="sm">
          Enquire Now
        </Button>
      </div>
    </section>
  );
}
