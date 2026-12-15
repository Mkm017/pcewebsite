import type { Metadata } from "next";
import { PageHero } from "@/components/layout";
import { DocumentLibrary, Timeline } from "@/components/sections";
import { Section, StatCard } from "@/components/ui";
import { recognitionGroups, recognitionMilestones } from "@/content/documents";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Recognitions and Approvals",
  description: "UGC autonomy, AICTE approvals, RTU affiliation, NAAC accreditation, rankings and other recognitions of Poornima College of Engineering.",
};

export default function RecognitionsPage() {
  const total = recognitionGroups.reduce((sum, group) => sum + group.documents.length, 0);

  return (
    <>
      <PageHero
        title="Recognitions and approvals"
        description="Approvals, accreditation, rankings and letters of appreciation, with the original documents to view or download."
        breadcrumbs={[
          { label: "About", href: "/about" },
          { label: "Recognitions & Approvals", href: "/about/recognitions" },
        ]}
        sections={[{ id: "timeline", label: "Timeline" }, ...recognitionGroups.map((group) => ({ id: group.id, label: group.title }))]}
        image={images.campus.gate}
        imageAlt="Main gate of Poornima College of Engineering"
      />

      <Section background="muted" spacing="sm" className="border-b border-line">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <StatCard value="NAAC A+" label="Accreditation grade" icon="award" />
          <StatCard value="UGC" label="Autonomous since 2024–25" icon="landmark" />
          <StatCard value="AICTE" label="Approved every year" icon="clipboard" />
          <StatCard value={String(total)} label="Documents on this page" icon="file" />
        </div>
      </Section>

      <Timeline
        id="timeline"
        title="Milestones over the years"
        description="Scroll through the years to see what the college achieved, with links to the documents below."
        milestones={recognitionMilestones}
      />

      <DocumentLibrary groups={recognitionGroups} />
    </>
  );
}
