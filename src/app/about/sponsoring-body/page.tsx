import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/layout";
import { CtaBanner } from "@/components/sections";
import { Button, Icon, Portrait, Section, SectionHeading } from "@/components/ui";
import { cn } from "@/lib/cn";
import {
  aboutSes,
  institutionsUnderSes,
  leadershipMessages,
  scholarshipsUnderSes,
  sesFounded,
  sesMission,
  sesVision,
  sponsoringBodyCta,
  sponsoringBodyHero,
} from "./data";

export const metadata: Metadata = {
  title: "Sponsoring Body",
  description:
    "Shanti Education Society (SES), the sponsoring body of Poornima College of Engineering, Poornima Institute of Engineering & Technology and Poornima University.",
};

export default function SponsoringBodyPage() {
  return (
    <>
      <PageHero
        title={sponsoringBodyHero.title}
        description={sponsoringBodyHero.description}
        breadcrumbs={[
          { label: "About", href: "/about" },
          { label: "Sponsoring Body", href: "/about/sponsoring-body" },
        ]}
        sections={[
          { id: "society", label: "The society" },
          { id: "institutions", label: "Institutions" },
          { id: "vision", label: "Vision and mission" },
          { id: "scholarships", label: "Scholarships" },
          { id: "messages", label: "Words of wisdom" },
        ]}
        image={sponsoringBodyHero.image}
        imageAlt={sponsoringBodyHero.imageAlt}
      />

      {/* The society: its story beside a photo, then its figures as one ruled row. */}
      <Section id="society" background="white">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="mb-2 text-sm font-semibold text-accent">{aboutSes.subtitle}</p>
            <SectionHeading title={aboutSes.title} align="left" className="mb-5" />
            <p className="font-heading text-xl leading-relaxed text-ink md:text-2xl md:leading-relaxed">{aboutSes.tagline}</p>
            {aboutSes.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-5 leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}
            <Button href={aboutSes.exploreMoreHref} external variant="primary" trailingIcon="external" className="mt-8">
              Explore more
            </Button>
          </div>

          <figure className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-mist shadow-card">
              <Image src={aboutSes.image} alt={aboutSes.imageAlt} fill sizes="(min-width: 1024px) 46vw, 100vw" className="object-cover" />
            </div>
            <figcaption className="absolute -bottom-5 left-5 flex items-center gap-3 rounded-lg border border-line bg-white px-4 py-3 text-sm font-semibold text-primary shadow-card">
              <Icon name="award" className="size-5 shrink-0 text-accent" />
              {aboutSes.imageCaption}
            </figcaption>
          </figure>
        </div>

        <dl className="mt-16 grid grid-cols-2 border-y border-line lg:grid-cols-4">
          {aboutSes.stats.map((stat, i) => (
            <div
              key={stat.label}
              className={cn(
                "flex items-center gap-4 px-2 py-6 sm:px-6",
                i % 2 === 1 && "border-l border-line",
                i >= 2 && "border-t border-line lg:border-t-0",
                i === 2 && "lg:border-l",
              )}
            >
              <span className="hidden size-12 shrink-0 items-center justify-center rounded-full bg-accent/8 text-accent sm:inline-flex">
                <Icon name={stat.icon} className="size-5" />
              </span>
              <div className="flex flex-col-reverse">
                <dt className="text-sm text-muted">{stat.label}</dt>
                <dd className="font-heading text-3xl leading-tight font-bold text-primary tabular-nums">{stat.value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </Section>

      {/* A family tree: the Society at the root, joined to each institution it founded. */}
      <Section id="institutions" background="muted">
        <SectionHeading
          title="Institutions under SES"
          description="Three institutions, each founded and sponsored by the Society. Poornima College of Engineering was the first."
          className="mb-12"
        />

        <div className="mx-auto max-w-md rounded-lg bg-primary-dark bg-dots p-6 text-center text-white shadow-card-hover">
          <p className="font-heading text-4xl font-bold">SES</p>
          <p className="mt-1 font-heading text-lg">Shanti Education Society</p>
          <p className="mt-3 text-sm text-white/70">
            Founded {sesFounded.year} in {sesFounded.place}. {sesFounded.type}.
          </p>
        </div>

        <ol className="relative mt-10 grid gap-10 lg:grid-cols-3 lg:gap-6">
          {/* The branch joining the three cards (desktop); each card's own stem rises to it. */}
          <span aria-hidden="true" className="absolute -top-10 left-1/2 hidden h-10 w-0.5 -translate-x-1/2 bg-line-strong lg:block" />
          <span aria-hidden="true" className="absolute top-0 right-[calc((100%-3rem)/6)] left-[calc((100%-3rem)/6)] hidden h-0.5 bg-line-strong lg:block" />
          {institutionsUnderSes.map((item) => (
            <li
              key={item.short}
              className={cn(
                "relative flex flex-col rounded-lg border bg-white p-6 shadow-card lg:mt-10",
                item.current ? "border-brand-red ring-1 ring-brand-red" : "border-line",
              )}
            >
              <span aria-hidden="true" className="absolute bottom-full left-1/2 h-10 w-0.5 -translate-x-1/2 bg-line-strong" />
              <div className="flex items-start justify-between gap-4">
                <p className="font-heading text-5xl leading-none font-bold text-primary">{item.short}</p>
                <span
                  className={cn(
                    "rounded-full px-3 py-1 text-sm font-semibold tabular-nums",
                    item.current ? "bg-brand-red text-white" : "bg-mist text-primary",
                  )}
                >
                  Est. {item.year}
                </span>
              </div>
              <h3 className="mt-4 font-heading text-xl leading-snug font-semibold text-ink">{item.name}</h3>
              <p className="mt-2 flex-1 leading-relaxed text-muted">{item.description}</p>
              {item.current && (
                <p className="mt-5 flex items-center gap-2 border-t border-line pt-4 text-sm font-semibold text-accent">
                  <Icon name="mapPin" className="size-4" /> You are on this college&apos;s website
                </p>
              )}
            </li>
          ))}
        </ol>
      </Section>

      <Section id="vision" background="white">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <figure>
            <figcaption className="text-sm font-semibold text-accent">Vision</figcaption>
            <blockquote className="mt-4 border-l-4 border-brand-red pl-6 font-heading text-2xl leading-snug text-primary md:text-3xl md:leading-snug">
              {sesVision}
            </blockquote>
          </figure>
          <div className="lg:pt-9">
            <h2 className="text-sm font-semibold text-accent">Mission</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink/85">{sesMission}</p>
          </div>
        </div>
      </Section>

      <Section id="scholarships" background="muted">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-16">
          <div>
            <SectionHeading title="Scholarships and financial assistance" align="left" description={scholarshipsUnderSes.intro} className="mb-5" />
            <p className="leading-relaxed text-muted">{scholarshipsUnderSes.note}</p>
          </div>
          <ul className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
            {scholarshipsUnderSes.items.map((item) => (
              <li key={item.title} className="flex items-center gap-4 bg-white p-5">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-accent/8 text-accent">
                  <Icon name={item.icon} className="size-5" />
                </span>
                <span className="font-heading text-lg leading-snug font-semibold text-primary">{item.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Messages: the author stays in view on the left while the letter is read on the right. */}
      <Section id="messages" background="white">
        <SectionHeading
          title="Words of wisdom"
          description="The vision, values and aspirations that guide Poornima College of Engineering, in the words of its leadership."
          className="mb-12"
        />
        <div className="space-y-14">
          {leadershipMessages.map((message) => (
            <article
              key={message.id}
              aria-labelledby={`${message.id}-title`}
              className="grid gap-8 border-t-4 border-primary pt-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-14"
            >
              <header className="flex items-center gap-5 lg:sticky lg:top-[calc(var(--header-h,0px)+var(--pagebar-h,0px)+1.5rem)] lg:flex-col lg:items-start lg:self-start">
                {/* No portrait yet, so the Portrait shows initials. */}
                <Portrait name={message.name} className="size-24 text-3xl ring-4 ring-mist lg:size-28" />
                <div>
                  <h3 id={`${message.id}-title`} className="text-sm font-semibold text-accent">
                    {message.title}
                  </h3>
                  <p className="mt-1 font-heading text-2xl leading-tight font-bold text-primary">{message.name}</p>
                  <p className="mt-1 text-sm text-muted">{message.position}</p>
                </div>
              </header>

              <div className="max-w-3xl">
                <Icon name="quote" className="size-10 text-brand-red/30" />
                <div className="mt-3 space-y-5 leading-relaxed text-ink/85">
                  {message.paragraphs.map((paragraph, i) => (
                    <p key={paragraph} className={i === 0 ? "text-lg leading-relaxed text-ink" : undefined}>
                      {paragraph}
                    </p>
                  ))}
                </div>
                <p className="mt-8 border-t border-line pt-5 text-right font-heading text-sm font-semibold tracking-wide text-primary">
                  {message.signature.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <CtaBanner
        variant="standalone"
        title={sponsoringBodyCta.title}
        description={sponsoringBodyCta.description}
        primaryAction={sponsoringBodyCta.primaryAction}
        secondaryAction={sponsoringBodyCta.secondaryAction}
      />
    </>
  );
}
