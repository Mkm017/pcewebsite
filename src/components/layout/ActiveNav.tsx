"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import type { NavItem } from "@/types/content";
import { DesktopNav } from "./DesktopNav";
import { MobileNav } from "./MobileNav";

/*
 * Route-aware wrappers. They read the pathname on the client and pass it down, so the nav
 * components themselves stay pure. Render them inside <Suspense> with the plain nav as the
 * fallback: the pathname isn't known while a dynamic route is prerendered.
 */

export function ActiveDesktopNav({ items }: { items: NavItem[] }) {
  // The panels open on hover, so after a click the pointer is still over the panel and it would
  // stay open on the new page. The clicked item is closed until the pointer leaves it.
  const [dismissed, setDismissed] = useState<string>();

  return (
    <DesktopNav
      items={items}
      activePath={usePathname()}
      dismissed={dismissed}
      onNavigate={(label) => {
        setDismissed(label);
        if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
      }}
      onLeave={(label) => setDismissed((current) => (current === label ? undefined : current))}
    />
  );
}

export function ActiveMobileNav({ items }: { items: NavItem[] }) {
  return <MobileNav items={items} activePath={usePathname()} />;
}
