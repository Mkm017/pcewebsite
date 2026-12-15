import type { Metadata } from "next";
import { PageHero } from "@/components/layout";
import { CtaBanner, FeatureGrid, SplitSection, Testimonials } from "@/components/sections";
import { CheckList, Section, SectionHeading } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { accreditations, attributes, coreValues, leaders, mission, vision } from "@/content/about";
import { aboutSummary } from "@/content/home";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "About Us",
  description: "History, vision, mission, leadership and accreditations of Poornima College of Engineering, Jaipur.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Poornima College of Engineering"
        description="Teaching engineering in Sitapura, Jaipur since 2000. Autonomous, and accredited A+ by NAAC."
        breadcrumbs={[{ label: "About", href: "/about" }]}
        sections={[
          { id: "overview", label: "Who we are" },
          { id: "vision", label: "Vision and mission" },
          { id: "attributes", label: "Graduate attributes" },
          { id: "leadership", label: "Leadership" },
          { id: "accreditation", label: "Accreditation" },
        ]}
        image={images.campus.plaza}
        imageAlt="Central plaza and academic blocks of the PCE campus"
      />

      <SplitSection
        id="overview"
        title="Who we are"
        paragraphs={aboutSummary.paragraphs}
        image={aboutSummary.image}
        imageAlt="Lawn in front of the PCE academic buildings"
        imageAspect="portrait"
        stats={aboutSummary.stats}
        background="white"
      />

      <Section id="vision" background="muted">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg bg-primary-dark p-8 text-white md:p-10">
            <SectionHeading title="Our vision" align="left" size="md" tone="light" className="mb-6" />
            <p className="font-heading text-2xl leading-snug">{vision}</p>
          </div>
          <div className="rounded-lg border border-line bg-white p-8 md:p-10">
            <SectionHeading title="Our mission" align="left" size="md" className="mb-6" />
            <CheckList items={mission} />
          </div>
        </div>
      </Section>

      <SplitSection
        id="attributes"
        title={attributes.title}
        paragraphs={attributes.paragraphs}
        image={images.about.attributesWheel}
        imageAlt="Poornima Group attributes wheel: eight graduate attributes in the centre, linked to the campus activities that build them"
        imageFit="contain"
        imageAspect="square"
        reverse
        background="white"
      >
        <CheckList items={attributes.list} columns={2} />
      </SplitSection>

      <FeatureGrid title="Core values" features={coreValues} columns={4} background="muted" />

      <Testimonials
        id="leadership"
        title="From the leadership"
        description="How the people who run PCE describe its purpose."
        items={leaders.map((leader) => ({ quote: leader.message, name: leader.name, meta: leader.role }))}
        layout="grid"
        background="white"
      />

      <FeatureGrid id="accreditation" title="Accreditation and recognition" features={accreditations} columns={4} background="muted" />

      <CtaBanner
        variant="standalone"
        title="Admissions for 2027–28 are open"
        description="Check eligibility, see the four steps to apply, or talk to the admissions office."
        note={`REAP code ${siteConfig.reapCode}`}
        primaryAction={{ label: "See how to apply", href: "/admissions" }}
        secondaryAction={{ label: "Contact admissions", href: "/contact" }}
      />
    </>
  );
}
