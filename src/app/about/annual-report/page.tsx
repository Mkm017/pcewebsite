import type { Metadata } from "next";
import { PageHero } from "@/components/layout";
import { DocumentLibrary } from "@/components/sections";
import { Card, DocumentActions, DocumentViewer, Section, SectionHeading, StatCard } from "@/components/ui";
import { annualReportChapters, annualReportHighlights, annualReports } from "@/content/documents";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Annual Report",
  description: "Annual reports of Poornima College of Engineering: governance, results, placements, research and student life.",
};

export default function AnnualReportPage() {
  const [latest, ...earlier] = annualReports;

  return (
    <>
      <PageHero
        title="Annual report"
        description={`What the college did in ${latest.year}: results, placements, research and student life, in its own report.`}
        breadcrumbs={[
          { label: "About", href: "/about" },
          { label: "Annual Report", href: "/about/annual-report" },
        ]}
        sections={[
          { id: "report", label: `Report ${latest.year}` },
          { id: "highlights", label: "Highlights" },
          ...(earlier.length > 0 ? [{ id: "earlier", label: "Earlier reports" }] : []),
        ]}
        image={images.campus.plaza}
        imageAlt="Central plaza and academic blocks of the PCE campus"
      />

      <Section id="report" background="white">
        <div className="grid items-start gap-8 lg:grid-cols-[20rem_minmax(0,1fr)]">
          <Card className="p-6 lg:p-7">
            <p className="text-sm font-semibold text-accent">Annual report</p>
            <h2 className="mt-1 font-heading text-4xl font-bold text-primary">{latest.year}</h2>
            <p className="mt-2 text-sm text-muted">{latest.pages} pages, PDF</p>
            <DocumentActions drive={latest.drive} title={latest.title} size="md" className="mt-5" />

            <h3 className="mt-8 border-t border-line pt-6 font-heading text-lg font-semibold text-ink">What it covers</h3>
            <ol className="mt-3 space-y-2.5">
              {annualReportChapters.map((chapter, index) => (
                <li key={chapter} className="flex gap-3 text-[0.9375rem] leading-snug text-ink/85">
                  <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/8 text-xs font-bold text-primary">
                    {index + 1}
                  </span>
                  {chapter}
                </li>
              ))}
            </ol>
          </Card>

          <DocumentViewer title={latest.title} meta="Scroll inside the frame to read every page" drive={latest.drive} />
        </div>
      </Section>

      <Section id="highlights" background="muted">
        <SectionHeading title={`${latest.year} at a glance`} description="A few of the figures in the report." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {annualReportHighlights.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>
      </Section>

      {earlier.length > 0 && (
        <div id="earlier">
          <DocumentLibrary
            groups={[{ id: "earlier-reports", title: "Earlier reports", description: "Reports from previous years.", icon: "file", documents: earlier }]}
          />
        </div>
      )}
    </>
  );
}
