import { MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

const actions = (phone: string, whatsapp: string) => [
  { label: "Call Now", href: `tel:${phone}`, icon: Phone, className: "bg-accent hover:bg-accent-dark" },
  {
    label: "WhatsApp",
    href: `https://wa.me/${whatsapp.replace(/\D/g, "")}`,
    icon: MessageCircle,
    className: "bg-green-600 hover:bg-green-700",
    external: true,
  },
];

/** Quick contact actions: two round buttons in the bottom-right corner. */
export function FloatingActions() {
  const items = actions(siteConfig.contact.phone, siteConfig.contact.whatsapp);

  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col gap-3">
      {items.map(({ label, href, icon: IconComponent, className, external }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          title={label}
          {...(external && { target: "_blank", rel: "noopener noreferrer" })}
          className={cn(
            "flex size-12 items-center justify-center rounded-full text-white shadow-lg transition-colors",
            className,
          )}
        >
          <IconComponent className="size-5" aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}
