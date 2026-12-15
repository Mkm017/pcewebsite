import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/layout";
import { FeatureGrid } from "@/components/sections";
import {
  Card,
  CheckList,
  IconBadge,
  MediaCard,
  Section,
  SectionHeading,
  StatCard,
} from "@/components/ui";
import {
  aboutPceHero,
  aboutPceStats,
  academicAndResearchPillars,
  facilityCards,
  greenCampusItems,
  infrastructureItems,
  outcomesData,
  overviewLead,
  overviewMedia,
  overviewPoints,
} from "./data";

export const metadata: Metadata = {
  title: "About PCE",
  description:
    "About Poornima College of Engineering: establishment, UGC autonomy, NAAC A+ accreditation, academic programmes, research, infrastructure, placements and awards.",
};

export default function AboutPcePage() {
  return (
    <>
      <PageHero
        title={aboutPceHero.title}
        description={aboutPceHero.description}
        breadcrumbs={[
          { label: "About", href: "/about" },
          { label: "About PCE", href: "/about/about-pce" },
        ]}
        sections={[
          { id: "overview", label: "College overview" },
          { id: "highlights", label: "Academics & research" },
          { id: "campus", label: "Infrastructure & green campus" },
          { id: "outcomes", label: "Placements & awards" },
        ]}
        image={aboutPceHero.image}
        imageAlt={aboutPceHero.imageAlt}
      />

      {/* 4-column key highlights strip matching About PIET's top stats row, styled with PCE StatCard */}
      <Section background="muted" spacing="sm" className="border-b border-line">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {aboutPceStats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>
      </Section>

      {/* College Overview split section matching About PIET: stacked accent-border cards + right media with accreditation badge */}
      <Section id="overview" background="white">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading title="College overview" align="left" description={overviewLead} className="mb-8" />
            <div className="space-y-4">
              {overviewPoints.map((point) => (
                <div
                  key={point.label}
                  className={
                    point.tone === "accent"
                      ? "rounded-lg border border-line border-l-4 border-l-accent bg-white p-5 shadow-card"
                      : "rounded-lg border border-line border-l-4 border-l-primary bg-white p-5 shadow-card"
                  }
                >
                  <p className="text-xs font-semibold tracking-wide text-primary">{point.label}</p>
                  <p className="mt-1 text-[0.9375rem] leading-relaxed text-ink/90">{point.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line bg-mist shadow-card">
              <Image
                src={overviewMedia.image}
                alt={overviewMedia.imageAlt}
                fill
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="object-cover"
              />
              <div className="absolute right-4 top-4 flex items-center gap-3 rounded-lg border border-line bg-white/95 px-4 py-2.5 shadow-card backdrop-blur-sm">
                <IconBadge name="award" tone="accent" size="sm" />
                <div>
                  <p className="font-heading text-sm font-bold text-primary">{overviewMedia.badgeTitle}</p>
                  <p className="text-xs text-muted">{overviewMedia.badgeMeta}</p>
                </div>
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-primary-dark/90 px-4 py-3 text-xs leading-snug text-white">
                {overviewMedia.caption}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* 6-card grid matching About PIET's "Why Choose" 3x2 grid, using PCE's FeatureGrid */}
      <FeatureGrid
        id="highlights"
        title="Academics, NEP 2020 & research"
        description="Programmes, curriculum reform, research output, innovation centres, and industry collaborations."
        features={academicAndResearchPillars}
        columns={3}
        background="muted"
      />

      {/* 2-column Infrastructure & Green Campus cards + 3-column facility visual grid matching About PIET */}
      <Section id="campus" background="white">
        <SectionHeading
          title="Infrastructure & green campus"
          description="Modern learning spaces and sustainable campus systems across 5.73 acres."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg bg-primary-dark p-8 text-white md:p-10">
            <SectionHeading title="Modern infrastructure" align="left" size="md" tone="light" className="mb-6" />
            <ul className="space-y-3 text-base leading-relaxed text-white/90">
              {infrastructureItems.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-highlight" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-line bg-mist p-8 md:p-10">
            <SectionHeading title="Green campus" align="left" size="md" className="mb-6" />
            <CheckList items={greenCampusItems} />
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {facilityCards.map((card) => (
            <MediaCard key={card.title} title={card.title} description={card.description} image={card.image} />
          ))}
        </div>
      </Section>

      {/* Placements, Alumni & Awards split section matching About PIET's lower split layout */}
      <Section id="outcomes" background="muted">
        <div className="grid items-start gap-10 lg:grid-cols-3 lg:gap-12">
          <div className="flex flex-col">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line bg-white shadow-card">
              <Image
                src={outcomesData.image}
                alt={outcomesData.imageAlt}
                fill
                sizes="(min-width: 1024px) 30vw, 100vw"
                className="object-cover"
              />
            </div>
            <Card className="mt-4 p-5">
              <div className="flex items-start gap-3">
                <IconBadge name="users" tone="solid" size="sm" />
                <p className="text-sm leading-relaxed text-ink/90">{outcomesData.alumniSummary}</p>
              </div>
            </Card>
          </div>

          <div className="space-y-6 lg:col-span-2">
            <SectionHeading title="Placements & awards" align="left" className="mb-2" />

            <div className="grid gap-4 sm:grid-cols-2">
              {outcomesData.placementStats.map((stat) => (
                <StatCard key={stat.label} {...stat} />
              ))}
            </div>

            <Card className="p-6">
              <h3 className="font-heading text-xl font-semibold text-primary">Placement outcomes</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{outcomesData.recruitersText}</p>
            </Card>

            <Card className="p-6">
              <h3 className="font-heading text-xl font-semibold text-primary">Awards & recognitions</h3>
              <div className="mt-4">
                <CheckList items={outcomesData.awards} />
              </div>
            </Card>
          </div>
        </div>
      </Section>
    </>
  );
}
