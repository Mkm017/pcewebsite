import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/layout";
import { Button, Card, Container, Icon, IconBadge, Section, SectionHeading, StatCard } from "@/components/ui";
import { images } from "@/lib/images";
import { LearnMoreButton } from "./LearnMoreButton";
import {
  aboutSes,
  institutionsUnderSes,
  leadershipMessages,
  scholarshipsUnderSes,
  sesBanner,
  sesMission,
  sesVision,
  sponsoringBodyCta,
  sponsoringBodyHero,
} from "./data";

export const metadata: Metadata = {
  title: "Sponsoring Body",
  description:
    "Shanti Education Society (SES) — the sponsoring body behind Poornima College of Engineering, Poornima Institute of Engineering & Technology, and Poornima University.",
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
          { id: "shanti-education-society", label: "Shanti Education Society" },
          { id: "about-ses", label: "About SES" },
          { id: "our-foundation", label: "Our Foundation" },
          { id: "words-of-wisdom", label: "Words of Wisdom" },
        ]}
        image={sponsoringBodyHero.image}
        imageAlt={sponsoringBodyHero.imageAlt}
      />

      {/* Shanti Education Society Banner + 4 Stats matching reference page top section */}
      <section id="shanti-education-society" className="relative bg-primary-dark bg-dots py-14 text-white md:py-[4.5rem]">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">{sesBanner.title}</h2>
            <p className="mt-4 text-base leading-relaxed text-white/85 md:text-lg">{sesBanner.description}</p>
          </div>
          <div className="mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {sesBanner.stats.map((stat) => (
              <div key={stat.label} className="rounded-lg border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                <StatCard {...stat} tone="dark" />
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* About Shanti Education Society — Split Section (image left, content right on desktop) */}
      <Section id="about-ses" background="white">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="lg:order-2">
            <p className="mb-2 text-sm font-semibold text-accent">{aboutSes.subtitle}</p>
            <SectionHeading title={aboutSes.title} align="left" className="mb-6" />

            <div className="space-y-5 text-base leading-relaxed text-ink/85">
              <p>
                Founded in 1999,{" "}
                <span className="rounded bg-primary/10 px-1.5 py-0.5 font-semibold text-primary">
                  {aboutSes.highlightPhrase}
                </span>{" "}
                is a renowned non-profit organization based in Jaipur, Rajasthan, dedicated to promoting excellence in
                education. SES was established with the vision of transforming young minds into responsible citizens and
                skilled professionals who can contribute meaningfully to society.
              </p>
              <p>{aboutSes.paragraphs[1]}</p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {aboutSes.badges.map((badge) => (
                <span
                  key={badge.label}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-mist px-4 py-2 text-sm font-medium text-primary"
                >
                  <Icon name={badge.icon} className="size-4 text-accent" />
                  {badge.label}
                </span>
              ))}
            </div>

            <div className="mt-8">
              <Button href={aboutSes.exploreMoreHref} external variant="primary" size="md">
                Explore More
              </Button>
            </div>
          </div>

          <div className="relative lg:order-1">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line bg-mist shadow-card">
              <Image
                src={aboutSes.image}
                alt={aboutSes.imageAlt}
                fill
                unoptimized
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-x-4 bottom-4 rounded-lg border border-line bg-white/95 px-4 py-3 shadow-card backdrop-blur-sm">
                <p className="text-sm font-semibold text-primary">{aboutSes.imageCaption}</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Our Foundation — 2x2 Grid (Vision, Mission, Institutions Under SES, Scholarships and Financial Assistance) */}
      <Section id="our-foundation" background="muted">
        <SectionHeading
          title="Our Foundation"
          description="Discover the pillars that make Shanti Education Society a beacon of educational excellence"
        />

        <div className="grid items-stretch gap-6 lg:grid-cols-2">
          <Card className="flex h-full flex-col p-6 sm:p-8">
            <div className="mb-5 flex items-center gap-4">
              <IconBadge name="lightbulb" tone="solid" />
              <h3 className="text-xl font-bold text-ink">Vision</h3>
            </div>
            <p className="leading-relaxed text-muted">{sesVision}</p>
          </Card>

          <Card className="flex h-full flex-col p-6 sm:p-8">
            <div className="mb-5 flex items-center gap-4">
              <IconBadge name="rocket" tone="solid" />
              <h3 className="text-xl font-bold text-ink">Mission</h3>
            </div>
            <p className="leading-relaxed text-muted">{sesMission}</p>
          </Card>

          <Card className="flex h-full flex-col p-6 sm:p-8">
            <div className="mb-5 flex items-center gap-4">
              <IconBadge name="building" tone="solid" />
              <h3 className="text-xl font-bold text-ink">Institutions Under SES</h3>
            </div>
            <ul className="space-y-3 leading-relaxed text-muted">
              {institutionsUnderSes.map((inst) => (
                <li key={inst.name} className="flex items-start gap-3">
                  <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-primary" />
                  <span>
                    <strong className="text-ink">{inst.name}</strong> {inst.description}
                  </span>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="flex h-full flex-col p-6 sm:p-8">
            <div className="mb-5 flex items-center gap-4">
              <IconBadge name="award" tone="solid" />
              <h3 className="text-xl font-bold text-ink">Scholarships and Financial Assistance</h3>
            </div>
            <div className="space-y-4 leading-relaxed text-muted">
              <p>
                SES is deeply committed to rewarding academic excellence and encouraging merit through a variety of{" "}
                <span className="font-semibold text-primary">scholarship programs</span>, including:
              </p>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {scholarshipsUnderSes.items.map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm text-ink">
                    <Icon name="award" className="size-4 shrink-0 text-accent" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <p className="rounded-lg border-l-4 border-l-primary bg-mist p-3.5 text-sm text-ink/90">
                {scholarshipsUnderSes.note}
              </p>
            </div>
          </Card>
        </div>
      </Section>

      {/* Words of Wisdom — Leadership Messages */}
      <Section id="words-of-wisdom" background="white">
        <SectionHeading
          title="Words of Wisdom"
          description="Discover the vision, values, and aspirations that guide Poornima Institute through the inspiring messages from our esteemed leadership. These words reflect our commitment to excellence, innovation, and holistic development."
        />

        <div className="space-y-10">
          {leadershipMessages.map((leader, index) => (
            <Card
              key={leader.id}
              className={index % 2 === 0 ? "p-6 sm:p-8 lg:p-10" : "bg-mist/60 p-6 sm:p-8 lg:p-10"}
            >
              <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center">
                <div className="relative size-24 shrink-0 overflow-hidden rounded-lg border border-line bg-mist shadow-card">
                  <Image
                    src={leader.image}
                    alt={leader.name}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-heading text-2xl font-bold text-primary lg:text-3xl">{leader.title}</h3>
                  <p className="mt-1 text-lg font-semibold text-accent">{leader.name}</p>
                  <p className="text-sm text-muted">{leader.position}</p>
                </div>
              </div>

              <div className="space-y-4 text-[0.9375rem] leading-relaxed text-ink/85">
                {leader.paragraphs.map((paragraph, pIndex) => (
                  <p key={`${leader.id}-${pIndex}`}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 flex justify-end border-t border-line pt-6">
                <div className="rounded-lg bg-primary-dark px-5 py-2.5 text-right text-xs font-semibold tracking-wide text-white">
                  {leader.signature.map((line) => (
                    <div key={line}>{line}</div>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Join Our Educational Journey CTA: Learn More navigates to About PCE; Join Alumni Network is non-functional */}
      <section className="bg-white py-16">
        <Container>
          <div className="relative overflow-hidden rounded-lg bg-primary-dark bg-dots text-white">
            <div className="px-6 py-10 md:w-[58%] md:px-12 md:py-12">
              <h2 className="text-2xl font-bold md:text-3xl">{sponsoringBodyCta.title}</h2>
              <p className="mt-2 text-white/80">{sponsoringBodyCta.description}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <LearnMoreButton href={sponsoringBodyCta.primaryAction.href}>
                  {sponsoringBodyCta.primaryAction.label}
                </LearnMoreButton>
                <Button variant="outlineLight" aria-disabled="true">
                  {sponsoringBodyCta.secondaryLabel}
                </Button>
              </div>
            </div>
            <div className="absolute inset-y-0 right-0 hidden w-[40%] md:block">
              <div aria-hidden="true" className="absolute inset-0 -translate-x-2 bg-brand-red clip-slant" />
              <div className="absolute inset-0 bg-primary clip-slant">
                <Image src={images.hero.plaza} alt="" fill sizes="40vw" className="object-cover" />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
