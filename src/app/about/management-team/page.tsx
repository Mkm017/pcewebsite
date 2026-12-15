import type { Metadata } from "next";
import { PageHero } from "@/components/layout";
import { Icon, Portrait, Section, SectionHeading, SmartLink } from "@/components/ui";
import { collegeLeadership, coordinators, departments, officers } from "@/content/administration";
import { cn } from "@/lib/cn";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Management Team",
  description:
    "Management team of Poornima College of Engineering: Principal, Vice Principal, Registrar, Controller of Examination, Chief Proctor, coordinators and heads of department.",
};

/** The officer whose profile page a leader links to, for the photo. */
const photoFor = (href?: string) => officers.find((officer) => href === `/administration/${officer.slug}`)?.photo;

export default function ManagementTeamPage() {
  return (
    <>
      <PageHero
        title="Management Team"
        description="The people who run the college: its officers, the coordinators of its cells and bodies, and the heads of its departments."
        breadcrumbs={[
          { label: "About", href: "/about" },
          { label: "Management Team", href: "/about/management-team" },
        ]}
        sections={[
          { id: "leadership", label: "College leadership" },
          { id: "coordinators", label: "Coordinators" },
          { id: "departments", label: "Heads of department" },
        ]}
        image={images.campus.lawn}
        imageAlt="Lawn in front of the PCE academic buildings"
      />

      <Section id="leadership" background="white">
        <SectionHeading title="College leadership" align="left" description="Open a profile to read about each officer." className="mb-10" />
        <ul className="grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-3 lg:grid-cols-5">
          {collegeLeadership.map((member) => (
            <li key={member.name}>
              <SmartLink href={member.href ?? "#"} className="group block">
                <Portrait
                  name={member.name}
                  src={photoFor(member.href)}
                  shape="card"
                  sizes="(min-width: 1024px) 220px, 45vw"
                  className="w-full shadow-card ring-1 ring-line transition-shadow group-hover:shadow-card-hover"
                />
                <span className="mt-4 block border-l-4 border-brand-red pl-3">
                  <span className="block font-heading text-lg leading-snug font-semibold text-primary group-hover:underline">{member.name}</span>
                  <span className="mt-1 block text-sm leading-snug text-muted">{member.role}</span>
                </span>
              </SmartLink>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="coordinators" background="muted">
        <SectionHeading title="Coordinators" align="left" description="Faculty who coordinate the college's cells, labs, systems and student bodies." className="mb-10" />
        <ul className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {coordinators.map((member) => (
            <li key={`${member.name}-${member.role}`} className="flex items-center gap-4 bg-white p-5">
              <Portrait name={member.name} src={photoFor(member.href)} sizes="44px" className="size-11 text-sm" />
              <span className="min-w-0">
                {member.href ? (
                  <SmartLink href={member.href} className="block font-heading text-lg leading-snug font-semibold text-primary hover:underline">
                    {member.name}
                  </SmartLink>
                ) : (
                  <span className="block font-heading text-lg leading-snug font-semibold text-primary">{member.name}</span>
                )}
                <span className="mt-0.5 block text-sm text-muted">{member.role}</span>
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="departments" background="white">
        <SectionHeading title="Heads of department" align="left" description="Each department's head, and its deputy heads where it has them." className="mb-8" />
        <div className="overflow-x-auto rounded-lg border border-line shadow-card">
          <table className="min-w-full border-collapse text-left">
            <thead className="bg-primary-dark text-sm text-white">
              <tr>
                <th scope="col" className="px-5 py-3.5 font-semibold">Department</th>
                <th scope="col" className="px-5 py-3.5 font-semibold">Name</th>
                <th scope="col" className="px-5 py-3.5 font-semibold">Designation</th>
              </tr>
            </thead>
            {departments.map((department) => (
              <tbody key={department.code} className="border-t border-line first-of-type:border-t-0">
                {department.members.map((member, i) => (
                  <tr key={member.role + member.name} className={i > 0 ? "bg-mist/60" : undefined}>
                    {i === 0 && (
                      <th scope="rowgroup" rowSpan={department.members.length} className="w-[40%] border-r border-line px-5 py-4 align-top font-normal">
                        <span className="flex items-center gap-3">
                          <span className="inline-flex min-w-12 justify-center rounded-md bg-primary/8 px-2 py-1 text-xs font-bold text-primary">{department.code}</span>
                          {department.name !== department.code && <span className="text-ink">{department.name}</span>}
                        </span>
                      </th>
                    )}
                    <td className={cn("px-5 py-3.5 whitespace-nowrap", i === 0 ? "font-heading text-lg font-semibold text-primary" : "text-ink")}>{member.name}</td>
                    <td className="px-5 py-3.5 whitespace-nowrap text-muted">{member.role}</td>
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
        <SmartLink href="/about/organogram" className="mt-8 inline-flex items-center gap-1.5 font-semibold text-primary hover:text-accent">
          See the organisation chart <Icon name="arrowRight" className="size-4" />
        </SmartLink>
      </Section>
    </>
  );
}
