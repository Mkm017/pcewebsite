import { ChevronRight } from "lucide-react";
import { FeatureCard, Icon, Section, SectionHeading, SmartLink } from "@/components/ui";
import type { Announcement, Feature } from "@/types/content";
import type { SectionIntroProps } from "./types";

interface QuickAccessProps extends SectionIntroProps {
  /** The most common visitor tasks, shown first. */
  links: Feature[];
  updates: Announcement[];
  /** Optional page listing every update; the "View all" link only appears when given. */
  updatesHref?: string;
}

const day = new Intl.DateTimeFormat("en-IN", { day: "2-digit", timeZone: "UTC" });
const month = new Intl.DateTimeFormat("en-IN", { month: "short", timeZone: "UTC" });

/** Task shortcuts for first-time visitors, with the latest notices alongside. */
export function QuickAccess({ id, title, description, links, updates, updatesHref, background = "white" }: QuickAccessProps) {
  return (
    <Section id={id} background={background} spacing="md">
      <SectionHeading title={title} description={description} align="left" className="mb-8" />
      <div className="grid gap-6 lg:grid-cols-5 lg:gap-8">
        <ul className="grid auto-rows-fr gap-4 sm:grid-cols-2 lg:col-span-3">
          {links.map((link) => (
            <li key={link.title}>
              <FeatureCard {...link} layout="row" className="h-full" />
            </li>
          ))}
        </ul>

        <section aria-labelledby="latest-updates" className="flex flex-col rounded-lg border border-line bg-white lg:col-span-2">
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <h3 id="latest-updates" className="flex items-center gap-2.5 text-lg font-semibold text-ink">
              <Icon name="megaphone" className="size-5 text-accent" />
              Latest updates
            </h3>
            {updatesHref && (
              <SmartLink href={updatesHref} className="text-sm font-semibold text-primary underline-offset-4 hover:underline">
                View all
              </SmartLink>
            )}
          </div>
          <ul className="flex-1 divide-y divide-line">
            {updates.map((update) => {
              const date = update.date ? new Date(update.date) : undefined;
              const body = (
                <>
                  {date && (
                    <time
                      dateTime={update.date}
                      className="flex w-12 shrink-0 flex-col items-center rounded-md bg-mist py-1.5 leading-none"
                    >
                      <span className="font-heading text-lg font-bold text-primary">{day.format(date)}</span>
                      <span className="mt-0.5 text-xs text-muted">{month.format(date)}</span>
                    </time>
                  )}
                  <span className="flex-1 leading-snug text-ink">{update.text}</span>
                  {update.href && (
                    <ChevronRight className="size-4 shrink-0 text-primary transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  )}
                </>
              );
              return (
                <li key={update.text}>
                  {update.href ? (
                    <SmartLink href={update.href} className="group flex items-center gap-4 px-5 py-3.5 transition-colors hover:bg-mist">
                      {body}
                    </SmartLink>
                  ) : (
                    <div className="flex items-center gap-4 px-5 py-3.5">{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </Section>
  );
}
