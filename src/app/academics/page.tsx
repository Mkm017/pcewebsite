import type { Metadata } from "next";
import { PageHero } from "@/components/layout";
import { CtaBanner, MediaGrid } from "@/components/sections";
import { getProgramsByLevel, toProgramCard } from "@/content/programs";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Academic Programmes",
  description: "B.Tech and M.Tech programmes offered at Poornima College of Engineering, Jaipur.",
};

export default function AcademicsPage() {
  return (
    <>
      <PageHero
        title="Academic Programmes"
        description="Industry-aligned undergraduate and postgraduate programmes taught by experienced faculty in modern labs."
        breadcrumbs={[{ label: "Academics", href: "/academics" }]}
        sections={[
          { id: "ug", label: "B.Tech (undergraduate)" },
          { id: "pg", label: "M.Tech (postgraduate)" },
        ]}
        image={images.facilities.labs}
      />

      <MediaGrid
        id="ug"
        title="B.Tech programmes"
        description="Four-year B.Tech programmes that build strong fundamentals and hands-on engineering skills."
        items={getProgramsByLevel("UG").map(toProgramCard)}
        ctaLabel="See programme details"
        background="white"
      />

      <MediaGrid
        id="pg"
        title="M.Tech programmes"
        description="Two-year M.Tech programmes focused on advanced study and research."
        items={getProgramsByLevel("PG").map(toProgramCard)}
        ctaLabel="See programme details"
      />

      <CtaBanner
        variant="standalone"
        title="Not sure which programme fits you?"
        description="Talk to our admissions counsellors for guidance on choosing the right branch."
        primaryAction={{ label: "Contact admissions", href: "/contact" }}
        secondaryAction={{ label: "See how to apply", href: "/admissions" }}
      />
    </>
  );
}
