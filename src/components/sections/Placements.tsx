import Image from "next/image";
import { Section, SectionHeading, StatCard } from "@/components/ui";
import type { Recruiter, Stat } from "@/types/content";
import type { SectionIntroProps } from "./types";

interface PlacementsProps extends SectionIntroProps {
  stats: Stat[];
  recruiters: Recruiter[];
}

/** Placement figures and a static grid of recruiter logos (readable at a glance, no motion). */
export function Placements({ id, title, description, stats, recruiters, background = "muted" }: PlacementsProps) {
  return (
    <Section id={id} background={background}>
      <SectionHeading title={title} description={description} />
      <div className="mb-14 grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3 lg:grid-cols-5">
        {recruiters.map((recruiter) => (
          <li key={recruiter.name} title={recruiter.name} className="flex h-24 items-center justify-center bg-white px-6">
            {recruiter.logo ? (
              <Image src={recruiter.logo} alt={recruiter.name} width={150} height={56} className="max-h-12 w-auto object-contain" />
            ) : (
              <span className="text-center font-heading text-base font-bold text-primary">{recruiter.name}</span>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
