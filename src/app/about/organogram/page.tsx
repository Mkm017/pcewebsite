import type { Metadata } from "next";
import { PageHero } from "@/components/layout";
import { OrgStructure } from "@/components/sections";
import { DocumentViewer, Section, SectionHeading } from "@/components/ui";
import { organisation, organogram } from "@/content/documents";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Organogram",
  description: "How Poornima College of Engineering is governed and organised, from the Board of Governors to its departments, offices and cells.",
};

export default function OrganogramPage() {
  return (
    <>
      <PageHero
        title="Organogram"
        description="How the college is governed and organised, from the Board of Governors to each department, office and cell."
        breadcrumbs={[
          { label: "About", href: "/about" },
          { label: "Organogram", href: "/about/organogram" },
        ]}
        sections={[
          { id: "chart", label: "Official chart" },
          { id: "structure", label: "Offices and bodies" },
        ]}
        image={images.campus.lawn}
        imageAlt="Lawn in front of the PCE academic buildings"
      />

      <Section id="chart" background="white">
        <SectionHeading
          title="Official chart"
          description="The organogram approved by the college. Use the zoom buttons to read the smaller boxes, or download a copy."
        />
        <DocumentViewer title={organogram.title} meta="1 page, PDF" drive={organogram.drive} shape="landscape" display="page" />
      </Section>

      <OrgStructure
        id="structure"
        title="Offices and bodies"
        description="The same structure as text. The Board of Governors oversees the Director's office, which is advised by four statutory bodies and runs the offices below."
        {...organisation}
      />
    </>
  );
}
