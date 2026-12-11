"use client";

import { usePathname } from "next/navigation";
import type { NavItem } from "@/types/content";
import { DesktopNav } from "./DesktopNav";
import { MobileNav } from "./MobileNav";

/*
 * Route-aware wrappers. They read the pathname on the client and pass it down, so the nav
 * components themselves stay pure. Render them inside <Suspense> with the plain nav as the
 * fallback: the pathname isn't known while a dynamic route is prerendered.
 */

export function ActiveDesktopNav({ items }: { items: NavItem[] }) {
  return <DesktopNav items={items} activePath={usePathname()} />;
}

export function ActiveMobileNav({ items }: { items: NavItem[] }) {
  return <MobileNav items={items} activePath={usePathname()} />;
}
