import { Icon, Section, SectionHeading, type SectionBackground } from "@/components/ui";
import { cn } from "@/lib/cn";
import type { OrgUnit } from "@/types/content";

interface OrgStructureProps {
  id?: string;
  title: string;
  description?: string;
  /** The chain at the top, highest first (e.g. Board of Governors, then the Director's office). */
  leadership: OrgUnit[];
  /** Bodies that sit beside the head of the college, shown as one row. */
  bodies: OrgUnit[];
  /** Offices and cells under the head of the college, each with its own units. */
  units: OrgUnit[];
  background?: SectionBackground;
}

/** Thin vertical line joining two levels of the chart. */
const Connector = () => <span aria-hidden="true" className="mx-auto block h-8 w-px bg-primary/30" />;

/**
 * The organogram as real text: readable on a phone, searchable and accessible,
 * next to the official chart. Leadership is drawn as a chain, then the bodies, then the offices.
 */
export function OrgStructure({ id, title, description, leadership, bodies, units, background = "muted" }: OrgStructureProps) {
  return (
    <Section id={id} background={background}>
      <SectionHeading title={title} description={description} />

      <ol aria-label="Leadership" className="mx-auto max-w-md text-center">
        {leadership.map((unit, index) => (
          <li key={unit.title}>
            {index > 0 && <Connector />}
            <div
              className={cn(
                "rounded-lg px-6 py-4",
                index === 0 ? "bg-primary-dark text-white" : "border-2 border-primary bg-white text-primary",
              )}
            >
              <p className="font-heading text-xl font-bold">{unit.title}</p>
              {unit.note && <p className={cn("mt-1 text-sm", index === 0 ? "text-white/75" : "text-muted")}>{unit.note}</p>}
            </div>
          </li>
        ))}
      </ol>

      <Connector />
      <ul aria-label="Statutory bodies" className="grid gap-3 border-t-2 border-primary/20 pt-6 sm:grid-cols-2 lg:grid-cols-4">
        {bodies.map((body) => (
          <li key={body.title} className="rounded-lg border border-line border-t-brand-red border-t-4 bg-white px-4 py-3 text-center">
            <p className="font-semibold text-ink">{body.title}</p>
            {body.note && <p className="mt-0.5 text-sm text-muted">{body.note}</p>}
          </li>
        ))}
      </ul>

      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {units.map((unit) => (
          <li key={unit.title} className="rounded-lg border border-line bg-white p-5 shadow-card">
            <div className="flex items-center gap-3">
              {unit.icon && (
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-md bg-primary text-white">
                  <Icon name={unit.icon} className="size-5" />
                </span>
              )}
              <div className="min-w-0">
                <h3 className="font-heading text-lg font-semibold leading-tight text-primary">{unit.title}</h3>
                {unit.note && <p className="text-sm text-muted">{unit.note}</p>}
              </div>
            </div>
            {unit.members && (
              <ul className="mt-4 space-y-1.5 border-t border-line pt-4 text-[0.9375rem] text-ink/85">
                {unit.members.map((member) => (
                  <li key={member} className="flex gap-2.5">
                    <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-red" />
                    {member}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
