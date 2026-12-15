import type { Metadata } from "next";
import { PageHero } from "@/components/layout";
import { DocumentActions, Icon, initials, Section, SectionHeading } from "@/components/ui";
import { governanceDocuments } from "@/content/documents";
import { cn } from "@/lib/cn";
import { CouncilHistorySection } from "./CouncilHistorySection";
import { boardOfGovernors, boardOfGovernorsHero, governingCouncilYears, officeOrder, type Governor } from "./data";

export const metadata: Metadata = {
  title: "Board of Governors",
  description:
    "Board of Governors of Poornima College of Engineering (office order of 24 August 2024), Governing Council member lists from 2017–18 to 2022–23, and the official orders.",
};

const memberCount = boardOfGovernors.reduce((sum, group) => sum + group.members.length, 0);

function GovernorCard({ member }: { member: Governor }) {
  const lead = member.designation !== "Member";
  const pending = !member.role && member.name === "Nomination awaited";

  return (
    <li
      className={cn(
        "relative flex gap-4 overflow-hidden rounded-lg border p-5",
        lead && "border-primary-dark bg-primary-dark text-white shadow-card-hover",
        pending && "border-dashed border-line-strong bg-mist",
        !lead && !pending && "border-line border-l-4 border-l-primary bg-white shadow-card",
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "inline-flex size-12 shrink-0 items-center justify-center rounded-full font-heading text-lg font-bold",
          lead && "bg-white text-primary-dark ring-4 ring-white/15",
          pending && "border-2 border-dashed border-line-strong text-muted",
          !lead && !pending && "bg-primary/8 text-primary",
        )}
      >
        {pending ? <Icon name="clock" className="size-5" /> : initials(member.name)}
      </span>
      <div className="flex min-w-0 flex-1 flex-col">
        {lead && <span className="mb-2 self-start rounded-full bg-brand-red px-2.5 py-0.5 text-xs font-semibold text-white">{member.designation}</span>}
        <p className={cn("font-heading text-lg leading-snug font-semibold", lead ? "text-white" : pending ? "text-muted italic" : "text-primary")}>
          {member.name}
        </p>
        {member.role && <p className={cn("mt-1 text-sm leading-relaxed", lead ? "text-white/75" : "text-muted")}>{member.role}</p>}
        <p
          className={cn(
            "mt-auto self-start pt-3 text-xs font-semibold",
            lead ? "text-highlight" : "text-accent",
          )}
        >
          {member.seat}
        </p>
      </div>
    </li>
  );
}

export default function BoardOfGovernorsPage() {
  const [order] = governanceDocuments;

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
          { id: "board", label: "Board of Governors" },
          { id: "governing-council", label: "Governing Council" },
          { id: "orders", label: "Official orders" },
        ]}
        image={boardOfGovernorsHero.image}
        imageAlt={boardOfGovernorsHero.imageAlt}
      />

      <Section id="board" background="white">
        <div className="grid gap-10 lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-14">
          <div className="lg:sticky lg:top-[calc(var(--header-h,0px)+var(--pagebar-h,0px)+2rem)] lg:self-start">
            <SectionHeading title="Board of Governors" align="left" className="mb-5" />
            <p className="leading-relaxed text-muted">{officeOrder.body}</p>
            <dl className="mt-6 grid grid-cols-3 divide-x divide-white/15 overflow-hidden rounded-lg bg-primary-dark bg-dots text-center text-white">
              {[
                { label: "Constituted", value: "2024", icon: "calendarCheck" as const },
                { label: "Term", value: officeOrder.term, icon: "clock" as const },
                { label: "Members", value: String(memberCount), icon: "users" as const },
              ].map((fact) => (
                <div key={fact.label} className="flex flex-col items-center px-2 py-4">
                  <Icon name={fact.icon} className="size-4 text-highlight" />
                  <dt className="order-last text-xs text-white/70">{fact.label}</dt>
                  <dd className="mt-1.5 font-heading text-xl font-bold">{fact.value}</dd>
                </div>
              ))}
            </dl>
            <DocumentActions drive={order.drive} title={order.title} className="mt-6" />
          </div>

          <div className="space-y-10">
            {boardOfGovernors.map((group) => (
              <section key={group.title} aria-labelledby={`bog-${group.title}`}>
                <div className="mb-5 flex items-start gap-4 border-b border-line pb-4">
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent/8 text-accent">
                    <Icon name={group.icon} className="size-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 id={`bog-${group.title}`} className="flex flex-wrap items-center gap-x-3 gap-y-1 font-heading text-xl font-bold text-primary">
                      {group.title}
                      <span className="rounded-full bg-mist px-2.5 py-0.5 font-sans text-xs font-semibold text-muted">
                        {group.members.length} {group.members.length === 1 ? "seat" : "seats"}
                      </span>
                    </h3>
                    <p className="mt-1 text-sm text-muted">{group.description}</p>
                  </div>
                </div>
                <ul className="grid gap-4 sm:grid-cols-2">
                  {group.members.map((member, i) => (
                    <GovernorCard key={`${member.name}-${i}`} member={member} />
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </Section>

      <Section id="governing-council" background="muted">
        <SectionHeading
          title="Governing Council, 2017–18 to 2022–23"
          align="left"
          description="Until it became autonomous, the college was run by a Governing Council under the Shanti Education Society, as an institute affiliated to RTU and approved by AICTE."
          className="mb-8"
        />
        <CouncilHistorySection years={governingCouncilYears} />
      </Section>

      {/* The signed orders close the page, as the source for everything above. */}
      <Section id="orders" background="white">
        <div className="grid gap-8 lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-14">
          <SectionHeading
            title="Official orders"
            align="left"
            description="The signed orders behind the Board of Governors and the last Governing Council, to view or download."
          />
          <ul className="grid gap-4 md:grid-cols-2">
            {governanceDocuments.map((doc) => (
              <li key={doc.title} className="flex flex-col rounded-lg border border-line border-t-4 border-t-primary bg-white p-5 shadow-card">
                <div className="flex items-start gap-4">
                  <span className="relative inline-flex h-14 w-11 shrink-0 items-end justify-center rounded-sm border border-line bg-mist pb-1.5">
                    <span aria-hidden="true" className="absolute top-0 right-0 size-3 border-b border-l border-line bg-white" />
                    <span className="rounded-sm bg-brand-red px-1 text-[0.625rem] leading-4 font-bold text-white">PDF</span>
                  </span>
                  <div className="min-w-0">
                    <p className="font-heading text-lg leading-snug font-semibold text-primary">{doc.title}</p>
                    {doc.year && <p className="mt-1 text-sm text-muted">Dated {doc.year}</p>}
                  </div>
                </div>
                <DocumentActions drive={doc.drive} title={doc.title} className="mt-5 border-t border-line pt-4" />
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </>
  );
}
