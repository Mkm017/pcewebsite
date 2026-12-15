import { Mail, MapPin, Phone } from "lucide-react";
import { Container, Logo, SmartLink, SocialLinks } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { footerLinkGroups, legalLinks } from "@/content/navigation";
import type { LinkGroup } from "@/types/content";

function FooterLinkGroup({ title, links }: LinkGroup) {
  return (
    <div>
      <h2 className="mb-4 text-lg font-semibold">{title}</h2>
      <ul className="space-y-2.5">
        {links.map((link) => (
          <li key={link.label}>
            <SmartLink href={link.href} external={link.external} className="text-white/80 underline-offset-4 transition-colors hover:text-white hover:underline">
              {link.label}
            </SmartLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const { contact } = siteConfig;

  return (
    <footer className="border-t-4 border-brand-red bg-primary-dark text-white">
      <Container className="grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.2fr_1fr]">
        <div>
          <Logo tone="onDark" className="mb-6" />
          <ul className="space-y-3 text-white/80">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-white/60" aria-hidden="true" />
              {contact.address}
            </li>
            <li>
              <a href={`tel:${contact.phone}`} className="flex gap-3 hover:text-white hover:underline underline-offset-4">
                <Phone className="mt-0.5 size-4 shrink-0 text-white/60" aria-hidden="true" />
                {contact.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`} className="flex gap-3 hover:text-white hover:underline underline-offset-4">
                <Mail className="mt-0.5 size-4 shrink-0 text-white/60" aria-hidden="true" />
                {contact.email}
              </a>
            </li>
          </ul>
        </div>

        {footerLinkGroups.map((group) => (
          <FooterLinkGroup key={group.title} {...group} />
        ))}
      </Container>

      <div className="border-t border-white/10">
        <Container className="py-6 text-center text-sm text-white/70">
          {siteConfig.name} is committed to quality technical education and to creating skilled professionals for a better
          tomorrow.
          <SocialLinks links={siteConfig.social} className="mt-4 justify-center" />
        </Container>
      </div>

      <div className="bg-black/20">
        <Container className="flex flex-col items-center justify-between gap-3 py-5 text-sm text-white/70 sm:flex-row">
          <p>
            © {siteConfig.name}. All rights reserved.
          </p>
          <ul className="flex gap-5">
            {legalLinks.map((link) => (
              <li key={link.label}>
                <SmartLink href={link.href} className="hover:text-white">
                  {link.label}
                </SmartLink>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </footer>
  );
}
