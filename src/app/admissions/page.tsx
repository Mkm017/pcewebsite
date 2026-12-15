import type { Metadata } from "next";
import { PageHero } from "@/components/layout";
import { CtaBanner, FeatureGrid, ProcessSteps } from "@/components/sections";
import { CheckList, Section, SectionHeading } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { admissionSteps, documentsRequired, eligibility } from "@/content/admissions";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Admissions",
  description: "Admission process, eligibility criteria and documents required for B.Tech and M.Tech at Poornima College of Engineering.",
};

export default function AdmissionsPage() {
  return (
    <>
      <PageHero
        title="Admissions"
        description="Four steps from first enquiry to a confirmed seat, who is eligible, and the documents to bring."
        breadcrumbs={[{ label: "Admissions", href: "/admissions" }]}
        sections={[
          { id: "process", label: "How to apply" },
          { id: "eligibility", label: "Eligibility" },
          { id: "documents", label: "Documents" },
        ]}
        image={images.facilities.events}
      />

      <ProcessSteps
        id="process"
        title="How to apply"
        description="Four steps from enquiry to a confirmed seat."
        steps={admissionSteps}
        note={`REAP code for PCE: ${siteConfig.reapCode}`}
      />

      <FeatureGrid
        id="eligibility"
        title="Who can apply"
        description="Admissions follow AICTE and RTU norms. Criteria may be updated each session."
        features={eligibility}
      />

      <Section id="documents" background="white" spacing="md">
        <div className="mx-auto max-w-3xl">
          <SectionHeading title="Documents to bring" align="left" size="md" className="mb-6" />
          <CheckList items={documentsRequired} columns={2} />
        </div>
      </Section>

      <CtaBanner
        variant="standalone"
        title="Questions about admission?"
        description="Our admissions team is happy to help with eligibility, fees, scholarships and hostel queries."
        primaryAction={{ label: "Contact admissions", href: "/contact" }}
        secondaryAction={{ label: "Explore programmes", href: "/academics" }}
      />
    </>
  );
}
