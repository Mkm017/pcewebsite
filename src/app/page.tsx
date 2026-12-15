import { Button, Motto } from "@/components/ui";
import {
  AnnouncementTicker,
  ContactSection,
  CtaBanner,
  FeatureGrid,
  HeroSlider,
  MediaGrid,
  Placements,
  QuickAccess,
  SplitSection,
  Testimonials,
} from "@/components/sections";
import { siteConfig } from "@/config/site";
import {
  aboutSummary,
  announcements,
  facilities,
  hero,
  heroSlides,
  motto,
  placementStats,
  quickAccess,
  recruiters,
  testimonials,
  whyChoose,
} from "@/content/home";
import { images } from "@/lib/images";
import { getProgramsByLevel, toProgramCard } from "@/content/programs";

export default function HomePage() {
  return (
    <>
      <HeroSlider slides={heroSlides} {...hero} />
      <AnnouncementTicker label="Announcements" items={announcements} />

      {/* Most visitors arrive with one task in mind: put those tasks first. */}
      <QuickAccess id="start" title="Where would you like to start?" links={quickAccess} updates={announcements} background="white" />

      <SplitSection
        id="about"
        title={aboutSummary.title}
        paragraphs={aboutSummary.paragraphs}
        image={aboutSummary.image}
        imageAlt="Lawn in front of the PCE academic buildings"
        imageAspect="portrait"
        stats={aboutSummary.stats}
        badge={{ value: "Est. 2000", label: "in Sitapura, Jaipur" }}
        cta={{ label: "More about PCE", href: "/about" }}
        background="muted"
      >
        <Motto {...motto} />
      </SplitSection>

      <MediaGrid
        id="programs"
        title="Programmes"
        description="Four-year B.Tech and two-year M.Tech programmes, each with its own labs and industry projects."
        items={getProgramsByLevel("UG").map(toProgramCard)}
        ctaLabel="See programme details"
        background="white"
        footer={
          <Button href="/academics" variant="secondary">
            See all programmes, including M.Tech
          </Button>
        }
      />

      <FeatureGrid
        id="why-pce"
        title="Why students choose PCE"
        description="What sets the college apart, from accreditation to labs to placements."
        stats={whyChoose.stats}
        features={whyChoose.features}
        background="muted"
        footer={
          <CtaBanner
            title="Admissions for 2027–28 are open"
            description="See eligibility and the four steps to apply, or talk to the admissions office."
            note={`REAP code ${siteConfig.reapCode}`}
            primaryAction={{ label: "See how to apply", href: "/admissions" }}
            secondaryAction={{ label: "Contact admissions", href: "/contact" }}
          />
        }
      />

      <Placements
        id="placements"
        title="Where our students are placed"
        description="Companies that have recruited PCE graduates in recent placement seasons."
        stats={placementStats}
        recruiters={recruiters}
        background="white"
      />

      <MediaGrid
        id="facilities"
        title="Campus life"
        description="Labs, sports, events and workshops on one campus in Sitapura."
        items={facilities}
        background="muted"
      />

      <Testimonials title="What students say" description="Students and alumni on their time at PCE." items={testimonials} layout="grid" image={images.hero.lawn} />

      <ContactSection background="muted" />
    </>
  );
}
