import { Mail, Phone } from "lucide-react";
import { Container, SmartLink, SocialLinks } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { utilityLinks } from "@/content/navigation";

/** Thin indigo strip above the header: contact details, utility links, socials. */
export function TopBar() {
  const { phone, email } = siteConfig.contact;

  return (
    <div className="hidden whitespace-nowrap bg-primary-deeper text-[0.8125rem] text-white/85 xl:block">
      <Container className="flex h-10 items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <a href={`tel:${phone}`} className="flex items-center gap-1.5 hover:text-white hover:underline underline-offset-4">
            <Phone className="size-3.5" aria-hidden="true" />
            {phone}
          </a>
          <a href={`mailto:${email}`} className="flex items-center gap-1.5 hover:text-white hover:underline underline-offset-4">
            <Mail className="size-3.5" aria-hidden="true" />
            {email}
          </a>
          <span>REAP code {siteConfig.reapCode}</span>
        </div>

        <div className="flex items-center gap-5">
          <nav aria-label="Utility">
            <ul className="flex items-center gap-4">
              {utilityLinks.map((link) => (
                <li key={link.label}>
                  <SmartLink href={link.href} external={link.external} className="hover:text-white hover:underline underline-offset-4">
                    {link.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </nav>
          <SocialLinks links={siteConfig.social} />
        </div>
      </Container>
    </div>
  );
}
