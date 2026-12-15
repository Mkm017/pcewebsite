import type { Metadata } from "next";
import { PageHero } from "@/components/layout";
import { Section, SectionHeading } from "@/components/ui";
import { CouncilHistorySection } from "./CouncilHistorySection";
import { PaginatedTable } from "./PaginatedTable";
import {
  boardOfGovernorsColumns,
  boardOfGovernorsHero,
  boardOfGovernorsMembers,
  governingCouncilSubtitle,
  governingCouncilYears,
  officeOrderInfo,
} from "./data";

export const metadata: Metadata = {
  title: "Board of Governors",
  description:
    "Board of Governors (Office Order dated 24/08/2024) and Governing Council member lists (2017–18 to 2022–23) of Poornima College of Engineering.",
};

export default function BoardOfGovernorsPage() {
  return (
    <>
      <PageHero
        title={boardOfGovernorsHero.title}
        description={boardOfGovernorsHero.description}
        breadcrumbs={[
          { label: "About", href: "/about" },
          { label: "Board of Governors", href: "/about/board-of-governors" },
        ]}
        sections={[
          { id: "board-of-governors", label: "Board of Governors (2024)" },
          { id: "governing-council", label: "Governing Council (2017–23)" },
        ]}
        image={boardOfGovernorsHero.image}
        imageAlt={boardOfGovernorsHero.imageAlt}
      />

      {/* Board of Governors (Office Order 24/08/2024) */}
      <Section id="board-of-governors" background="white">
        <SectionHeading
          title="Board of Governors"
          description={officeOrderInfo.body}
        />

        <PaginatedTable columns={boardOfGovernorsColumns} rows={boardOfGovernorsMembers} />
      </Section>

      {/* Historical Lists of Members of Governing Council (2017-18 to 2022-23) */}
      <Section id="governing-council" background="muted">
        <SectionHeading
          title="List of Members of Governing Council"
          description={governingCouncilSubtitle}
        />

        <CouncilHistorySection years={governingCouncilYears} />
      </Section>
    </>
  );
}
