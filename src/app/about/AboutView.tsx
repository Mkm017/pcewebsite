import Image from "next/image";
import { PageHero } from "@/components/layout";
import { CtaBanner, FeatureGrid, SplitSection, Testimonials } from "@/components/sections";
import { Button, CheckList, Container, Icon, Section, SectionHeading } from "@/components/ui";
import { attributes, coreValues, leaders, mission, vision } from "@/content/about";
import { images } from "@/lib/images";
import type { NavLink } from "@/types/content";
import {
  aboutPceHero,
  awards,
  btechProgrammes,
  campusFacilities,
  campusPhotos,
  credentials,
  figures,
  greenCampus,
  infrastructure,
  mtechProgrammes,
  nepReforms,
  placements,
  profileLead,
  researchItems,
} from "./data";

export const aboutMetadata = {
  title: "About PCE",
  description:
    "About Poornima College of Engineering: founding, vision and mission, UGC autonomy, NAAC A+, programmes, research, campus, placements, awards and leadership.",
  alternates: { canonical: "/about" },
};

/**
 * The About page. It is served at /about (the menu's About item) and at /about/about-pce (the
 * About PCE link in its panel); only the breadcrumb differs.
 */
export function AboutView({ breadcrumbs }: { breadcrumbs: NavLink[] }) {
  return (
    <>
      <PageHero
        title={aboutPceHero.title}
        description={aboutPceHero.description}
        breadcrumbs={breadcrumbs}
        sections={[
          { id: "profile", label: "Profile" },
          { id: "numbers", label: "In numbers" },
          { id: "vision", label: "Vision and mission" },
          { id: "attributes", label: "Graduate attributes" },
          { id: "programmes", label: "Programmes" },
          { id: "research", label: "Research" },
          { id: "campus", label: "Campus" },
          { id: "outcomes", label: "Placements and awards" },
          { id: "leadership", label: "Leadership" },
        ]}
        image={aboutPceHero.image}
        imageAlt={aboutPceHero.imageAlt}
      />

      {/* Profile: the college's credentials as a register, beside a campus photo. */}
      <Section id="profile" background="white">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-14">
          <div>
            <SectionHeading title="College profile" align="left" className="mb-5" />
            <p className="max-w-2xl font-heading text-xl leading-relaxed text-ink md:text-2xl md:leading-relaxed">{profileLead}</p>
            <dl id="accreditation" aria-label="Approvals and accreditation" className="mt-8 divide-y divide-line border-y border-line">
              {credentials.map((item) => (
                <div key={item.label} className="grid gap-1 py-3.5 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6">
                  <dt className="text-sm font-semibold text-accent">{item.label}</dt>
                  <dd>
                    <span className="font-medium text-ink">{item.value}</span>
                    {item.detail && <span className="block text-sm text-muted">{item.detail}</span>}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative self-start">
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-mist shadow-card">
              <Image src={images.campus.gate} alt="Main gate of Poornima College of Engineering" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </div>
            <div className="absolute -bottom-5 left-5 flex items-center gap-3 rounded-lg border border-line bg-white py-3 pr-5 pl-3 shadow-card sm:left-auto sm:right-5">
              <Image src={images.brand.naac} alt="" width={48} height={48} className="size-12 object-contain" />
              <div>
                <p className="font-heading text-lg leading-tight font-bold text-primary">NAAC A+</p>
                <p className="text-xs text-muted">CGPA 3.30, valid to January 2029</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* In numbers: a ledger of figures on the indigo band. */}
      <section id="numbers" aria-labelledby="numbers-title" className="bg-primary-dark bg-dots py-14 text-white md:py-[4.5rem]">
        <Container>
          <h2 id="numbers-title" className="text-3xl font-bold md:text-4xl">
            PCE in numbers
          </h2>
          <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-white/15 lg:grid-cols-4">
            {figures.map((figure) => (
              <div key={figure.label} className="flex flex-col-reverse bg-primary-dark px-5 py-6 sm:px-6">
                <dt className="mt-2 text-sm leading-snug text-white/75">{figure.label}</dt>
                <dd className="font-heading text-4xl leading-none font-bold tabular-nums md:text-5xl">{figure.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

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

      <Section id="programmes" background="white">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-14">
          <div>
            <SectionHeading
              title="Programmes"
              align="left"
              description="Ten B.Tech programmes and two M.Tech programmes."
              className="mb-8"
            />
            <h3 className="font-heading text-lg font-semibold text-primary">
              B.Tech <span className="font-sans text-sm font-normal text-muted">10 programmes</span>
            </h3>
            <ul className="mt-3 grid gap-x-6 sm:grid-cols-2">
              {btechProgrammes.map((name) => (
                <li key={name} className="flex items-center gap-3 border-b border-line py-2.5 text-ink">
                  <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-brand-red" />
                  {name}
                </li>
              ))}
            </ul>
            <h3 className="mt-8 font-heading text-lg font-semibold text-primary">
              M.Tech <span className="font-sans text-sm font-normal text-muted">2 programmes</span>
            </h3>
            <ul className="mt-3 grid gap-x-6 sm:grid-cols-2">
              {mtechProgrammes.map((name) => (
                <li key={name} className="flex items-center gap-3 border-b border-line py-2.5 text-ink">
                  <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-brand-red" />
                  {name}
                </li>
              ))}
            </ul>
            <Button href="/academics" variant="link" trailingIcon="arrowRight" className="mt-6">
              See all programmes
            </Button>
          </div>

          <aside className="self-start rounded-lg border border-line border-t-4 border-t-brand-red bg-mist p-6 md:p-8">
            <p className="font-heading text-5xl leading-none font-bold text-primary">NEP 2020</p>
            <p className="mt-2 text-sm font-semibold text-accent">Early adopter in Rajasthan</p>
            <ul className="mt-6 space-y-4">
              {nepReforms.map((item) => (
                <li key={item} className="flex gap-3 leading-relaxed text-ink/90">
                  <Icon name="book" className="mt-1 size-4 shrink-0 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Section>

      <Section id="research" background="muted">
        <SectionHeading
          title="Research, innovation and industry"
          description="Where faculty and students take ideas from the lab to a patent, a start-up or a partner company."
          className="mb-10"
        />
        <ul className="grid gap-x-12 md:grid-cols-2">
          {researchItems.map((item) => (
            <li key={item.title} className="flex gap-4 border-t border-line-strong/40 py-6">
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-primary shadow-card">
                <Icon name={item.icon} className="size-5" />
              </span>
              <div>
                <h3 className="font-heading text-lg font-semibold text-primary">{item.title}</h3>
                <p className="mt-1.5 leading-relaxed text-muted">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="campus" background="white">
        <SectionHeading title="Campus" description="5.73 acres of teaching space, labs and sustainable systems in Sitapura." className="mb-10" />
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-10">
          <div className="grid grid-cols-2 gap-3">
            {campusPhotos.map((photo, i) => (
              <div key={photo.src} className={i === 0 ? "relative col-span-2 aspect-[16/9] overflow-hidden rounded-lg" : "relative col-span-2 aspect-[16/7] overflow-hidden rounded-lg"}>
                <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              </div>
            ))}
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {infrastructure.map((item) => (
                <div key={item.label} className="bg-white p-4">
                  <p className="font-heading text-3xl leading-none font-bold text-primary">{item.value}</p>
                  <p className="mt-2 text-sm leading-snug text-muted">{item.label}</p>
                </div>
              ))}
            </div>
            <p className="leading-relaxed text-ink/90">
              Also on campus: {campusFacilities.slice(0, -1).join(", ").toLowerCase()} and {campusFacilities.at(-1)?.toLowerCase()}.
            </p>
            <div className="rounded-lg bg-primary-dark p-6 text-white md:p-8">
              <h3 className="flex items-center gap-2 font-heading text-xl font-semibold">
                <Icon name="globe" className="size-5 text-highlight" /> Green campus
              </h3>
              <ul className="mt-4 space-y-2.5">
                {greenCampus.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-white/85">
                    <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-highlight" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      <Section id="outcomes" background="muted">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <SectionHeading title="Placements" align="left" description={`Results for the ${placements.batch}.`} className="mb-6" />
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-lg border border-line bg-white p-5 shadow-card">
                <p className="text-sm text-muted">Highest package</p>
                <p className="mt-1 font-heading text-3xl font-bold text-primary">{placements.highest}</p>
              </div>
              <div className="rounded-lg border border-line bg-white p-5 shadow-card">
                <p className="text-sm text-muted">Average package</p>
                <p className="mt-1 font-heading text-3xl font-bold text-primary">{placements.average}</p>
              </div>
            </div>
            <p className="mt-6 text-sm font-semibold text-ink">Top recruiters</p>
            <ul className="mt-3 flex flex-wrap items-center gap-3">
              {placements.recruiters.map((recruiter) => (
                <li key={recruiter.name} className="flex h-14 w-32 items-center justify-center rounded-md border border-line bg-white px-3">
                  <Image src={recruiter.logo} alt={recruiter.name} width={112} height={40} className="max-h-9 w-auto object-contain" />
                </li>
              ))}
              <li className="text-sm text-muted">and {placements.otherRecruiters}</li>
            </ul>
          </div>

          <div>
            <SectionHeading title="Awards" align="left" description="Recognition the college has received." className="mb-6" />
            <ol className="relative space-y-6 border-l-2 border-line pl-6">
              {awards.map((item) => (
                <li key={item.title} className="relative">
                  <span aria-hidden="true" className="absolute top-1.5 -left-[1.95rem] size-3.5 rounded-full border-2 border-white bg-brand-red shadow" />
                  <p className="font-heading text-sm font-bold text-accent">{item.year}</p>
                  <p className="mt-0.5 text-lg leading-snug font-semibold text-primary">{item.title}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      <Testimonials
        id="leadership"
        title="From the leadership"
        description="How the people who run PCE describe its purpose."
        items={leaders.map((leader) => ({ quote: leader.message, name: leader.name, meta: leader.role }))}
        layout="grid"
        background="white"
      />

      <CtaBanner
        variant="standalone"
        title="See the documents behind these facts"
        description="Approvals, accreditation and rankings, with the original certificates to view or download."
        primaryAction={{ label: "Recognitions and approvals", href: "/about/recognitions" }}
        secondaryAction={{ label: "Annual report", href: "/about/annual-report" }}
      />
    </>
  );
}
