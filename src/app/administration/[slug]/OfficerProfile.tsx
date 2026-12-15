import { notFound } from "next/navigation";
import { PageBar, type PageSection } from "@/components/layout";
import { Container, Icon, Portrait, Section, SmartLink } from "@/components/ui";
import { getOfficer, officers, type Officer } from "@/content/administration";
import { cn } from "@/lib/cn";

/** Small titled panel in the profile's side column. */
function Panel({ title, icon, children }: { title: string; icon: "graduation" | "lightbulb" | "users"; children: React.ReactNode }) {
  return (
    <section className="rounded-lg border border-line bg-white p-5 shadow-card">
      <h3 className="flex items-center gap-2.5 font-heading text-lg font-semibold text-primary">
        <span className="inline-flex size-8 items-center justify-center rounded-md bg-accent/8 text-accent">
          <Icon name={icon} className="size-4" />
        </span>
        {title}
      </h3>
      <div className="mt-4">{children}</div>
    </section>
  );
}

/** Banner: the portrait on a red offset block, the name, and three headline figures. */
function ProfileBanner({ officer }: { officer: Officer }) {
  return (
    <section className="relative overflow-hidden bg-primary-dark bg-dots text-white">
      {/* The office name, set large and faint behind the banner. */}
      <p
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 bottom-0 hidden translate-y-[22%] font-heading text-[9rem] leading-none font-bold whitespace-nowrap text-transparent select-none [-webkit-text-stroke:1px_rgb(255_255_255/0.12)] lg:block"
      >
        {officer.office}
      </p>
      <Container className="relative grid items-end gap-10 py-12 md:grid-cols-[auto_minmax(0,1fr)] md:gap-14 lg:py-16">
        <div className="relative w-44 justify-self-start sm:w-52 lg:w-60">
          <span aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 rounded-lg bg-brand-red" />
          <Portrait
            name={officer.name}
            src={officer.photo}
            shape="card"
            sizes="(min-width: 1024px) 240px, 208px"
            className="relative w-full ring-4 ring-white"
          />
        </div>

        <div className="min-w-0 pb-1">
          <span className="inline-block rounded-full bg-brand-red px-3 py-1 text-sm font-semibold">{officer.office}</span>
          <h1 className="mt-4 text-4xl leading-[1.1] font-bold sm:text-5xl">{officer.name}</h1>
          <p className="mt-3 text-lg text-white/85">{officer.designation}</p>
          <p className="mt-1 flex items-center gap-2 text-sm text-white/65">
            <Icon name="mapPin" className="size-4" /> Poornima College of Engineering, Jaipur
          </p>

          {officer.highlights && (
            <dl className="mt-8 grid max-w-2xl grid-cols-3 border-t border-white/15 pt-6">
              {officer.highlights.map((item, i) => (
                <div key={item.label} className={cn("flex flex-col px-3 first:pl-0 sm:px-5", i > 0 && "border-l border-white/15")}>
                  <dt className="order-last mt-1.5 text-xs leading-snug text-white/70 sm:text-sm">{item.label}</dt>
                  <dd className="font-heading text-3xl leading-none font-bold tabular-nums sm:text-4xl">{item.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </Container>
    </section>
  );
}

/** An officer's page: banner, profile with education and expertise, career path, and the other offices. */
export async function OfficerProfile({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const officer = getOfficer(slug);
  if (!officer) notFound();

  const [lead, ...rest] = officer.paragraphs;
  const others = officers.filter((item) => item.slug !== officer.slug);
  const sections: PageSection[] = [
    { id: "profile", label: "Profile" },
    ...(officer.career ? [{ id: "career", label: "Career" }] : []),
    { id: "offices", label: "Other offices" },
  ];

  return (
    <>
      <PageBar
        breadcrumbs={[
          { label: "Administration", href: "/administration" },
          { label: officer.office, href: `/administration/${officer.slug}` },
        ]}
        sections={sections}
      />
      <ProfileBanner officer={officer} />

      <Section id="profile" background="white">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-16">
          <article className="max-w-3xl">
            <h2 className="flex items-center gap-3 text-sm font-semibold text-accent">
              <span aria-hidden="true" className="h-0.5 w-8 bg-brand-red" />
              Profile
            </h2>
            {lead ? (
              <>
                <p className="mt-5 border-l-4 border-primary pl-5 text-lg leading-relaxed text-ink">{lead}</p>
                <div className="mt-7 space-y-5 leading-relaxed text-ink/85">
                  {rest.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </>
            ) : (
              <div className="mt-5 flex items-start gap-4 rounded-lg border border-dashed border-line-strong bg-mist p-6">
                <Icon name="clock" className="mt-0.5 size-5 shrink-0 text-muted" />
                <div>
                  <p className="font-semibold text-ink">Profile coming soon</p>
                  <p className="mt-1 text-muted">
                    The {officer.office.toLowerCase()}&apos;s photo and profile will be published here. For anything urgent, contact the college office.
                  </p>
                  <SmartLink href="/contact" className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-accent">
                    Contact the college <Icon name="arrowRight" className="size-4" />
                  </SmartLink>
                </div>
              </div>
            )}
          </article>

          {(officer.education || officer.expertise || officer.memberships) && (
            <aside className="space-y-5 lg:sticky lg:top-[calc(var(--header-h,0px)+var(--pagebar-h,0px)+1.5rem)] lg:self-start">
              {officer.education && (
                <Panel title="Education" icon="graduation">
                  <ol className="relative space-y-5 before:absolute before:top-2 before:bottom-2 before:left-[0.3125rem] before:w-px before:bg-line">
                    {officer.education.map((item) => (
                      <li key={item.degree} className="relative pl-6">
                        <span aria-hidden="true" className="absolute top-1.5 left-0 size-2.5 rounded-full border-2 border-white bg-brand-red ring-1 ring-brand-red" />
                        {item.year && <span className="text-xs font-semibold text-accent tabular-nums">{item.year}</span>}
                        <p className="font-semibold leading-snug text-ink">{item.degree}</p>
                        {item.institution && <p className="mt-0.5 text-sm text-muted">{item.institution}</p>}
                      </li>
                    ))}
                  </ol>
                </Panel>
              )}
              {officer.expertise && (
                <Panel title="Areas of expertise" icon="lightbulb">
                  <ul className="flex flex-wrap gap-2">
                    {officer.expertise.map((item) => (
                      <li key={item} className="rounded-full border border-primary/15 bg-primary/5 px-3 py-1 text-sm font-medium text-primary">
                        {item}
                      </li>
                    ))}
                  </ul>
                </Panel>
              )}
              {officer.memberships && (
                <Panel title="Memberships" icon="users">
                  <ul className="space-y-2.5">
                    {officer.memberships.map((item) => (
                      <li key={item} className="flex gap-2.5 text-sm leading-snug text-ink">
                        <Icon name="award" className="mt-0.5 size-4 shrink-0 text-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </Panel>
              )}
            </aside>
          )}
        </div>
      </Section>

      {officer.career && (
        <Section id="career" background="muted">
          <h2 className="text-3xl font-bold text-primary md:text-4xl">Career</h2>
          <p className="mt-3 max-w-2xl text-muted">The path to the office, from first post to the present.</p>
          <ol className="relative mt-10 grid gap-8 lg:auto-cols-fr lg:grid-flow-col lg:gap-5">
            {/* The line joining the steps: down the side on phones, across on wide screens. */}
            <span aria-hidden="true" className="absolute top-2 bottom-2 left-[0.4375rem] w-0.5 bg-line-strong/50 lg:top-[0.4375rem] lg:right-0 lg:bottom-auto lg:left-0 lg:h-0.5 lg:w-auto" />
            {officer.career.map((step, i) => {
              const now = i === officer.career!.length - 1;
              return (
                <li key={step.role + step.place} className="relative pl-9 lg:pt-10 lg:pl-0">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-0 left-0 size-4 rounded-full border-2",
                      now ? "border-white bg-brand-red shadow-[0_0_0_4px_rgb(237_50_55/0.2)]" : "border-primary bg-mist",
                    )}
                  />
                  <p className={cn("font-heading text-2xl font-bold tabular-nums", now ? "text-accent" : "text-primary")}>
                    {step.year ?? (now ? "Now" : "Earlier")}
                  </p>
                  <p className="mt-1.5 font-semibold leading-snug text-ink">{step.role}</p>
                  <p className="mt-1 text-sm leading-snug text-muted">{step.place}</p>
                </li>
              );
            })}
          </ol>
        </Section>
      )}

      <Section id="offices" background={officer.career ? "white" : "muted"}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-3xl font-bold text-primary md:text-4xl">Other offices</h2>
          <SmartLink href="/about/management-team" className="inline-flex items-center gap-1.5 font-semibold text-primary hover:text-accent">
            Full management team <Icon name="arrowRight" className="size-4" />
          </SmartLink>
        </div>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {others.map((item) => (
            <li key={item.slug}>
              <SmartLink
                href={`/administration/${item.slug}`}
                className="group flex h-full items-center gap-4 rounded-lg border border-line bg-white p-4 shadow-card transition-shadow hover:shadow-card-hover lg:flex-col lg:items-start"
              >
                <Portrait name={item.name} src={item.photo} sizes="64px" className="size-16 text-xl ring-4 ring-mist" />
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-accent">{item.office}</span>
                  <span className="mt-0.5 block font-heading leading-snug font-semibold text-primary group-hover:underline">{item.name}</span>
                </span>
              </SmartLink>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
