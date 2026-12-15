import type { Metadata } from "next";
import { RotateCcw } from "lucide-react";
import { PageHero } from "@/components/layout";
import { CtaBanner } from "@/components/sections";
import { Icon, Section, SectionHeading } from "@/components/ui";
import { cn } from "@/lib/cn";
import {
  definingProcesses,
  frameworkSteps,
  knowledgeProfile,
  obeHero,
  obeIntro,
  outcomeLevels,
  programmeOutcomes,
  psoComponents,
  psoIntro,
  psoQualities,
} from "./data";
import { OutcomeExplorer } from "./OutcomeExplorer";

export const metadata: Metadata = {
  title: "Outcome-Based Education",
  description:
    "Outcome-based education at Poornima College of Engineering: course, programme and programme-specific outcomes, the OBE cycle, NBA programme outcomes and how outcomes are defined.",
};

/** Indent for each level of the outcome ladder, widest scope first. */
const steps = ["lg:ml-0", "lg:ml-10", "lg:ml-20", "lg:ml-30"];
const shades = ["bg-primary-dark", "bg-primary", "bg-primary/85", "bg-brand-red"];

export default function ObePage() {
  return (
    <>
      <PageHero
        title={obeHero.title}
        description={obeHero.description}
        breadcrumbs={[
          { label: "Administration", href: "/administration" },
          { label: "OBE", href: "/administration/obe" },
        ]}
        sections={[
          { id: "introduction", label: "Introduction" },
          { id: "framework", label: "OBE cycle" },
          { id: "pso", label: "PSOs and COs" },
          { id: "programme-outcomes", label: "Programme outcomes" },
          { id: "defining", label: "How outcomes are set" },
        ]}
        image={obeHero.image}
        imageAlt={obeHero.imageAlt}
      />

      {/* Introduction beside the ladder of outcomes, from career goals down to a single course. */}
      <Section id="introduction" background="white">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
          <div>
            <SectionHeading title="Measured by what students can do" align="left" className="mb-6" />
            <p className="font-heading text-xl leading-relaxed text-ink">{obeIntro.lead}</p>
            {obeIntro.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-5 leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}
          </div>

          <figure>
            <figcaption className="mb-4 text-sm font-semibold text-accent">From career goals to a single course</figcaption>
            <ol className="space-y-3">
              {outcomeLevels.map((level, i) => (
                <li key={level.short} className={cn("flex overflow-hidden rounded-lg border border-line bg-white shadow-card", steps[i])}>
                  <span className={cn("flex w-20 shrink-0 items-center justify-center font-heading text-2xl font-bold text-white", shades[i])}>
                    {level.short}
                  </span>
                  <div className="min-w-0 px-4 py-3">
                    <p className="font-semibold leading-snug text-primary">{level.name}</p>
                    <p className="mt-0.5 text-sm leading-snug text-muted">{level.text}</p>
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-accent">
                      <Icon name="clock" className="size-3.5" /> {level.when}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-sm text-muted">Every course outcome is mapped up the ladder, so its attainment counts towards the programme&apos;s.</p>
          </figure>
        </div>
      </Section>

      {/* The OBE cycle: three steps that loop back into the curriculum. */}
      <Section id="framework" background="muted">
        <SectionHeading title="The OBE cycle" description="Outcomes are defined, taught to and assessed, and what the assessment shows shapes the next round." className="mb-12" />
        <ol className="grid gap-5 md:grid-cols-3">
          {frameworkSteps.map((step, i) => (
            <li key={step.title} className="relative rounded-lg bg-white p-6 shadow-card">
              {i < frameworkSteps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute top-1/2 -right-5 z-10 hidden size-8 -translate-y-1/2 items-center justify-center rounded-full bg-brand-red text-white shadow md:inline-flex"
                >
                  <Icon name="arrowRight" className="size-4" />
                </span>
              )}
              <div className="flex items-center justify-between">
                <span className="inline-flex size-12 items-center justify-center rounded-full bg-primary text-white">
                  <Icon name={step.icon} className="size-5" />
                </span>
                <span className="font-heading text-5xl leading-none font-bold text-primary/10 tabular-nums">{i + 1}</span>
              </div>
              <h3 className="mt-5 font-heading text-2xl font-bold text-primary">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-ink/85">{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-5 flex items-center justify-center gap-3 rounded-lg border border-dashed border-primary/30 bg-white/60 px-5 py-4 text-center font-medium text-primary">
          <RotateCcw className="size-5 shrink-0 text-brand-red" aria-hidden="true" />
          Assessment results feed back into the curriculum for continuous improvement.
        </p>
      </Section>

      <Section id="pso" background="white">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <SectionHeading title="Programme specific and course outcomes" align="left" className="mb-6" />
            {psoIntro.map((paragraph) => (
              <p key={paragraph} className="mt-4 leading-relaxed text-ink/85 first-of-type:mt-0">
                {paragraph}
              </p>
            ))}
            <p className="mt-4 leading-relaxed text-ink/85">
              Programme educational objectives look further ahead: they describe the career and professional achievements the programme prepares graduates for
              within four years of graduating.
            </p>
          </div>
          <div className="self-start rounded-lg border border-line p-6 md:p-8">
            <p className="text-sm font-semibold text-accent">Built on three parts of behaviour</p>
            <ul className="mt-4 grid grid-cols-3 gap-3">
              {psoComponents.map((part) => (
                <li key={part.title} className="flex flex-col items-center gap-2 rounded-lg bg-mist p-4 text-center">
                  <Icon name={part.icon} className="size-6 text-primary" />
                  <span className="font-heading font-semibold text-primary">{part.title}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm font-semibold text-accent">And always</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {psoQualities.map((quality) => (
                <li key={quality} className="flex items-center gap-1.5 rounded-full border border-line px-3 py-1 text-sm font-medium text-ink">
                  <Icon name="shield" className="size-3.5 text-brand-red" />
                  {quality}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section id="programme-outcomes" background="muted">
        <SectionHeading
          title="Programme outcomes"
          description="NBA defines eleven outcomes, in line with the Washington Accord's graduate attributes, for what students should know and be able to do by graduation. Each draws on areas of NBA's knowledge and attitude profile (WK)."
          className="mb-10"
        />
        <OutcomeExplorer outcomes={programmeOutcomes} knowledge={knowledgeProfile} />
      </Section>

      <Section id="defining" background="white">
        <SectionHeading title="How outcomes are set" description="Both kinds of outcome start with the people the programme serves." className="mb-10" />
        <div className="grid gap-6 lg:grid-cols-2">
          {definingProcesses.map((process) => (
            <section key={process.title} className="flex flex-col rounded-lg border border-line bg-white p-6 shadow-card md:p-8">
              <p className="text-sm font-semibold text-accent">{process.title}</p>
              <h3 className="mt-1 font-heading text-2xl font-bold text-primary">{process.outcome}</h3>
              <p className="mt-3 leading-relaxed text-muted">{process.text}</p>

              <ol className="mt-6 flex flex-1 flex-col gap-3">
                <li className="rounded-lg bg-mist p-4">
                  <p className="text-xs font-semibold text-muted">Stakeholders</p>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {process.stakeholders.map((who) => (
                      <li key={who} className="rounded-full bg-white px-2.5 py-1 text-sm font-medium text-primary shadow-sm">
                        {who}
                      </li>
                    ))}
                  </ul>
                </li>
                <li aria-hidden="true" className="flex justify-center text-brand-red">
                  <Icon name="chevronDown" className="size-5" />
                </li>
                <li className="rounded-lg bg-primary/8 p-4">
                  <p className="text-xs font-semibold text-muted">Brainstorming and review by</p>
                  <p className="mt-1 font-semibold text-primary">{process.decidedBy}</p>
                </li>
                <li aria-hidden="true" className="flex justify-center text-brand-red">
                  <Icon name="chevronDown" className="size-5" />
                </li>
                <li className="rounded-lg bg-primary-dark p-4 text-white">
                  <p className="text-xs font-semibold text-white/70">Result</p>
                  <p className="mt-1 font-heading text-lg font-semibold">{process.outcome}</p>
                </li>
              </ol>
            </section>
          ))}
        </div>
      </Section>

      <CtaBanner
        variant="standalone"
        title="Outcomes in every programme"
        description="See the B.Tech and M.Tech programmes these outcomes shape, or read how the college follows NEP 2020."
        primaryAction={{ label: "See all programmes", href: "/academics" }}
        secondaryAction={{ label: "NEP 2020", href: "/administration/nep-2020" }}
      />
    </>
  );
}
