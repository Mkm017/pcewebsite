import { MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

const actions = (phone: string) => [
  { label: "Call Now", href: `tel:${phone}`, icon: Phone, className: "bg-accent hover:bg-accent-dark" },
  {
    label: "WhatsApp",
    href: `https://wa.me/${phone.replace(/\D/g, "")}`,
    icon: MessageCircle,
    className: "bg-green-600 hover:bg-green-700",
    external: true,
  },
];

/**
 * Quick contact actions. Desktop: vertical tabs on the right edge (as on the reference site).
 * Below lg the tabs would cover content, so they become two small round buttons bottom-right.
 */
export function FloatingActions() {
  const items = actions(siteConfig.contact.phone);

  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col gap-3 lg:bottom-auto lg:right-0 lg:top-1/2 lg:-translate-y-1/2">
      {items.map(({ label, href, icon: IconComponent, className, external }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          {...(external && { target: "_blank", rel: "noopener noreferrer" })}
          className={cn(
            "flex items-center justify-center gap-2 text-white shadow-lg transition-all",
            "size-12 rounded-full",
            "lg:size-auto lg:rounded-none lg:rounded-l-lg lg:px-2.5 lg:py-4 lg:text-xs lg:font-semibold lg:[writing-mode:vertical-rl] lg:hover:pr-4",
            className,
          )}
        >
          <IconComponent className="size-5 lg:size-4 lg:rotate-90" aria-hidden="true" />
          <span className="hidden lg:inline">{label}</span>
        </a>
      ))}
    </div>
  );
}
