import type { Metadata } from "next";
import { PageHero } from "@/components/layout";
import { CtaBanner } from "@/components/sections";
import { Container, Icon, Section, SectionHeading } from "@/components/ui";
import {
  commitment,
  digitalInitiatives,
  iks,
  implementation,
  keyFeatures,
  nepHero,
  nepOverview,
  pceSteps,
  reformAreas,
  saarthi,
  studentBenefits,
} from "./data";

export const metadata: Metadata = {
  title: "NEP 2020",
  description:
    "National Education Policy 2020 at Poornima College of Engineering: the credit framework, Indian Knowledge System, NEP SAARTHI and digital initiatives.",
};

export default function NepPage() {
  return (
    <>
      <PageHero
        title={nepHero.title}
        description={nepHero.description}
        breadcrumbs={[
          { label: "Administration", href: "/administration" },
          { label: "NEP 2020", href: "/administration/nep-2020" },
        ]}
        sections={[
          { id: "overview", label: "Overview" },
          { id: "features", label: "Key features" },
          { id: "iks", label: "Indian Knowledge System" },
          { id: "at-pce", label: "At PCE" },
          { id: "saarthi", label: "NEP SAARTHI" },
          { id: "digital", label: "Digital initiatives" },
        ]}
        image={nepHero.image}
        imageAlt={nepHero.imageAlt}
      />

      {/* Overview: the policy in a sentence, beside what PCE has already done. */}
      <Section id="overview" background="white">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <SectionHeading title="A learner-centred system" align="left" className="mb-6" />
            <p className="font-heading text-xl leading-relaxed text-ink md:text-2xl md:leading-relaxed">{nepOverview.lead}</p>
            {nepOverview.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-5 leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}
          </div>

          <aside className="self-start overflow-hidden rounded-lg bg-primary-dark bg-dots text-white shadow-card-hover">
            <div className="flex items-baseline justify-between gap-4 border-b border-white/15 px-6 py-5">
              <p className="font-heading text-2xl font-bold">Already in place</p>
              <span className="rounded-full bg-brand-red px-2.5 py-0.5 text-xs font-semibold">Since 2021</span>
            </div>
            <ul className="divide-y divide-white/10">
              {pceSteps.map((step) => (
                <li key={step.text} className="flex gap-4 px-6 py-4">
                  <Icon name="calendarCheck" className="mt-0.5 size-5 shrink-0 text-highlight" />
                  <p className="leading-relaxed text-white/90">
                    {step.year && <span className="mr-1.5 font-heading font-bold text-white">{step.year}.</span>}
                    {step.text}
                  </p>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Section>

      {/* Key features, then the full list of reform areas. */}
      <Section id="features" background="muted">
        <SectionHeading title="What the policy changes" description="Five ideas run through NEP 2020, and the college works on them in thirteen areas." className="mb-10" />
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {keyFeatures.map((feature) => (
            <li key={feature.title} className="flex flex-col items-start gap-4 rounded-lg border-t-4 border-brand-red bg-white p-5 shadow-card">
              <span className="inline-flex size-11 items-center justify-center rounded-full bg-primary text-white">
                <Icon name={feature.icon} className="size-5" />
              </span>
              <span className="font-heading text-lg leading-snug font-semibold text-primary">{feature.title}</span>
            </li>
          ))}
        </ul>

        <h3 className="mt-14 font-heading text-2xl font-bold text-primary">Areas of work</h3>
        <ul className="mt-5 flex flex-wrap gap-2.5">
          {reformAreas.map((area) => (
            <li key={area.title} className="flex items-center gap-2.5 rounded-full border border-line bg-white py-2 pr-4 pl-2.5 shadow-sm">
              <span className="inline-flex size-7 items-center justify-center rounded-full bg-accent/8">
                <Icon name={area.icon} className="size-4 text-accent" />
              </span>
              <span className="font-medium leading-snug text-ink">{area.title}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* The Indian Knowledge System: the page's one dark, editorial band. */}
      <section id="iks" aria-labelledby="iks-title" className="relative overflow-hidden bg-primary-dark bg-dots py-16 text-white md:py-20">
        <p
          aria-hidden="true"
          className="pointer-events-none absolute -top-6 right-0 font-heading text-[14rem] leading-none font-bold text-transparent select-none [-webkit-text-stroke:1px_rgb(255_255_255/0.1)] md:text-[20rem]"
        >
          18
        </p>
        <Container className="relative">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16">
            <div>
              <h2 id="iks-title" className="text-3xl font-bold md:text-4xl">
                A thrust on the Indian Knowledge System
              </h2>
              <p className="mt-6 border-l-4 border-brand-red pl-5 font-heading text-xl leading-relaxed text-white/95">{iks.thrust}</p>
              <div className="mt-8 flex items-center gap-4 rounded-lg border border-white/15 bg-white/5 p-5">
                <span className="font-heading text-5xl leading-none font-bold text-highlight">18</span>
                <p className="text-sm leading-relaxed text-white/80">
                  Vidya Sthanas, the classical centres of learning, whose curriculum spanned the sciences, arts and philosophy.
                </p>
              </div>
            </div>
            <div>
              <h3 className="font-heading text-2xl font-semibold">What is IKS?</h3>
              <div className="mt-4 space-y-4 leading-relaxed text-white/80">
                {iks.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <ul className="mt-6 flex flex-wrap gap-2">
                {iks.branches.map((branch) => (
                  <li key={branch} className="rounded-full border border-white/25 px-3.5 py-1.5 text-sm font-medium">
                    {branch}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <Section id="at-pce" background="white">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-16">
          <div>
            <SectionHeading title="NEP 2020 at PCE" align="left" className="mb-5" />
            <p className="leading-relaxed text-muted">{implementation}</p>
          </div>
          <div>
            <h3 className="font-heading text-xl font-semibold text-primary">What students gain</h3>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {studentBenefits.map((benefit) => (
                <li key={benefit.title} className="flex items-center gap-3 rounded-lg border border-line bg-mist/60 px-4 py-3">
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-md bg-white text-accent shadow-card">
                    <Icon name={benefit.icon} className="size-[1.125rem]" />
                  </span>
                  <span className="font-medium leading-snug text-ink">{benefit.title}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section id="saarthi" background="muted">
        <div className="grid gap-6 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-12">
          <div>
            <p className="font-heading text-4xl font-bold text-primary">NEP SAARTHI</p>
            <p className="mt-1 text-sm font-semibold text-accent">Student ambassadors for the policy</p>
            <p className="mt-5 leading-relaxed text-muted">{saarthi.intro}</p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {saarthi.groups.map((group) => (
              <section key={group.title} className="rounded-lg bg-white p-6 shadow-card">
                <h3 className="flex items-center gap-2.5 font-heading text-lg font-semibold text-primary">
                  <Icon name={group.icon} className="size-5 text-accent" />
                  {group.title}
                </h3>
                <ul className="mt-4 space-y-3">
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-2.5 text-[0.9375rem] leading-snug text-ink/85">
                      <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-red" />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </Section>

      <Section id="digital" background="white">
        <SectionHeading title="Digital initiatives" description="The tools and platforms that make flexible, technology-led learning possible." className="mb-10" />
        <div className="grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-3">
          {digitalInitiatives.map((group) => (
            <section key={group.title} className="bg-white p-6 md:p-8">
              <span className="inline-flex size-12 items-center justify-center rounded-full bg-accent/8 text-accent">
                <Icon name={group.icon} className="size-6" />
              </span>
              <h3 className="mt-5 font-heading text-xl font-semibold text-primary">{group.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {group.items.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-ink/85">
                    <Icon name="arrowRight" className="size-4 shrink-0 text-brand-red" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </Section>

      <CtaBanner
        variant="standalone"
        title="Our commitment"
        description={commitment}
        primaryAction={{ label: "Outcome-based education", href: "/administration/obe" }}
        secondaryAction={{ label: "See all programmes", href: "/academics" }}
      />
    </>
  );
}
