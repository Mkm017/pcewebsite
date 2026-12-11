import { Navigation } from "lucide-react";
import { Button, Container, IconBadge, Section, SectionHeading, SocialLinks } from "@/components/ui";
import type { IconName } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { ContactForm } from "./ContactForm";
import type { SectionIntroProps } from "./types";

interface ContactSectionProps extends Partial<SectionIntroProps> {
  /** Show the campus map under the form. */
  showMap?: boolean;
  /** Anchor id of the map, so pages can link to it. */
  mapId?: string;
}

/** Contact details, enquiry form and (optionally) the campus map. Used on Home and Contact. */
export function ContactSection({
  id = "contact",
  title = "Contact admissions",
  description = "Questions about programmes, fees, hostels or campus visits? Call, write or send the form and the admissions office will reply.",
  background = "subtle",
  showMap = true,
  mapId = "map",
}: ContactSectionProps) {
  const { contact } = siteConfig;
  const details: { icon: IconName; label: string; lines: string[]; href?: string }[] = [
    { icon: "mapPin", label: "Address", lines: [contact.address] },
    { icon: "phone", label: "Phone", lines: [contact.phone], href: `tel:${contact.phone}` },
    { icon: "mail", label: "Email", lines: [contact.email], href: `mailto:${contact.email}` },
    { icon: "clock", label: "Office hours", lines: [...contact.hours] },
  ];

  return (
    <>
      <Section id={id} background={background} spacing="md">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <SectionHeading title={title} description={description} align="left" className="mb-8" />
            <ul className="space-y-5">
              {details.map((detail) => (
                <li key={detail.label} className="flex gap-4">
                  <IconBadge name={detail.icon} tone="solid" size="sm" />
                  <div>
                    <h3 className="font-sans font-semibold text-ink">{detail.label}</h3>
                    {detail.lines.map((line) =>
                      detail.href ? (
                        <a key={line} href={detail.href} className="block text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary">
                          {line}
                        </a>
                      ) : (
                        <p key={line} className="text-muted">
                          {line}
                        </p>
                      ),
                    )}
                  </div>
                </li>
              ))}
            </ul>
            <Button href={contact.directionsUrl} variant="outline" icon="mapPin" className="mt-7">
              Get directions
            </Button>
            <h3 className="mb-3 mt-8 font-sans font-semibold text-ink">Follow PCE</h3>
            <SocialLinks links={siteConfig.social} variant="filled" />
          </div>

          <div className="rounded-lg border border-line bg-white p-6 md:p-8">
            <h3 className="mb-1 text-2xl font-semibold text-ink">Send a question</h3>
            <p className="mb-6 text-muted">All fields are required. We usually reply within one working day.</p>
            <ContactForm />
          </div>
        </div>
      </Section>

      {showMap && (
        <section id={mapId} aria-labelledby={`${mapId}-title`} className="relative bg-mist-deep">
          <iframe
            src={contact.mapEmbedUrl}
            title={`Map showing ${siteConfig.name}, ${contact.address}`}
            className="block h-[26rem] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          {/* Label card: says plainly which building the pin is, since PIET is next door. */}
          <Container className="pointer-events-none absolute inset-x-0 top-4 sm:top-6">
            <div className="pointer-events-auto ml-auto max-w-xs rounded-lg border border-line bg-white p-4 shadow-card">
              <h2 id={`${mapId}-title`} className="text-lg font-semibold text-ink">
                Find us in Sitapura
              </h2>
              <p className="mt-1 text-sm text-muted">{contact.address}</p>
              <a
                href={contact.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary"
              >
                <Navigation className="size-4" aria-hidden="true" />
                Open in Google Maps
              </a>
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
