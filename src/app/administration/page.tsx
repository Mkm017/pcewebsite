import type { Metadata } from "next";
import { PageHero } from "@/components/layout";
import { Icon, Portrait, Section, SectionHeading, SmartLink } from "@/components/ui";
import { officers } from "@/content/administration";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Administration",
  description: "The officers who run Poornima College of Engineering: Principal, Vice Principal, IQAC Coordinator, Registrar, Chief Proctor and Controller of Examination.",
};

export default function AdministrationPage() {
  return (
    <>
      <PageHero
        title="Administration"
        description="The officers who run the college day to day. Open a profile to read about each of them."
        breadcrumbs={[{ label: "Administration", href: "/administration" }]}
        image={images.campus.gate}
        imageAlt="Main gate of Poornima College of Engineering"
      />
      <Section background="white">
        <SectionHeading title="College officers" align="left" description="See the full management team, with coordinators and heads of department, on the About pages." className="mb-10" />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {officers.map((officer) => (
            <li key={officer.slug}>
              <SmartLink
                href={`/administration/${officer.slug}`}
                className="group flex h-full items-center gap-5 rounded-lg border border-line bg-white p-5 shadow-card transition-shadow hover:shadow-card-hover"
              >
                <Portrait name={officer.name} src={officer.photo} sizes="80px" className="size-20 text-2xl ring-4 ring-mist" />
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-accent">{officer.office}</span>
                  <span className="mt-1 block font-heading text-lg leading-snug font-semibold text-primary">{officer.name}</span>
                  <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-ink/70 transition-colors group-hover:text-primary">
                    Read profile <Icon name="arrowRight" className="size-4" />
                  </span>
                </span>
              </SmartLink>
            </li>
          ))}
        </ul>
        <SmartLink href="/about/management-team" className="mt-8 inline-flex items-center gap-1.5 font-semibold text-primary hover:text-accent">
          Management team <Icon name="arrowRight" className="size-4" />
        </SmartLink>
      </Section>
    </>
  );
}
