import Image from "next/image";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout";
import { CtaBanner, MediaGrid } from "@/components/sections";
import { Button, Card, CheckList, Section, SectionHeading } from "@/components/ui";
import { getProgram, programs, toProgramCard } from "@/content/programs";
import { images } from "@/lib/images";

/** Programme page body. Reads the route param itself so the page shell stays shareable for instant navigation. */
export async function ProgramDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const program = getProgram(slug);
  if (!program) notFound();

  const facts = [
    { label: "Degree", value: program.degree },
    { label: "Duration", value: program.duration },
    { label: "Level", value: program.level === "UG" ? "Undergraduate" : "Postgraduate" },
  ];
  const related = programs.filter((p) => p.level === program.level && p.slug !== program.slug).slice(0, 3);

  return (
    <>
      <PageHero
        title={program.name}
        description={program.summary}
        image={images.facilities.labs}
        breadcrumbs={[
          { label: "Academics", href: "/academics" },
          { label: program.name, href: `/academics/${program.slug}` },
        ]}
        sections={[
          { id: "highlights", label: "What you'll study" },
          { id: "careers", label: "Careers" },
          ...(related.length > 0 ? [{ id: "related", label: "Related programmes" }] : []),
        ]}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr]">
          <div className="space-y-12">
            <div id="highlights">
              <SectionHeading title="What you'll study" align="left" size="md" className="mb-6" />
              <CheckList items={program.highlights} columns={2} />
            </div>
            <div id="careers">
              <SectionHeading title="Where graduates work" align="left" size="md" className="mb-6" />
              <CheckList items={program.careers} columns={2} />
            </div>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-[calc(var(--header-h,0px)+var(--pagebar-h,0px)+1.5rem)] lg:self-start">
            <Card className="p-6">
              <div className="relative mb-6 aspect-video overflow-hidden rounded-lg">
                <Image src={program.image} alt="" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
              </div>
              <dl className="divide-y divide-line">
                {facts.map((fact) => (
                  <div key={fact.label} className="flex justify-between py-3">
                    <dt className="text-muted">{fact.label}</dt>
                    <dd className="font-semibold text-ink">{fact.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-6 grid gap-3">
                <Button href="/admissions" icon="graduation">
                  Apply for this programme
                </Button>
                <Button href="/contact" variant="outline">
                  Ask admissions a question
                </Button>
              </div>
            </Card>
          </aside>
        </div>
      </Section>

      {related.length > 0 && (
        <MediaGrid id="related" title="Related programmes" items={related.map(toProgramCard)} ctaLabel="See programme details" />
      )}

      <CtaBanner
        variant="standalone"
        title={`Start your ${program.degree} journey at PCE`}
        primaryAction={{ label: "See how to apply", href: "/admissions" }}
        secondaryAction={{ label: "All programmes", href: "/academics" }}
      />
    </>
  );
}
