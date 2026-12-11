import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

interface SmartLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href: string;
  /** Open in a new tab. Defaults to true for absolute http(s) URLs. */
  external?: boolean;
  children: ReactNode;
}

const isAbsolute = (href: string) => /^(https?:|mailto:|tel:)/.test(href);

/** Internal routes use next/link (prefetching, client navigation); everything else a plain anchor. */
export function SmartLink({ href, external, children, ...rest }: SmartLinkProps) {
  if (isAbsolute(href)) {
    const newTab = external ?? href.startsWith("http");
    return (
      <a href={href} {...(newTab && { target: "_blank", rel: "noopener noreferrer" })} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} {...rest}>
      {children}
    </Link>
  );
}
