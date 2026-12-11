import type { NavItem } from "@/types/content";

/** Path part of an href ("/academics#ug" → "/academics"). */
const pathOf = (href: string) => href.split("#")[0] || "/";

/**
 * Whether a nav item represents the current page: exact match for Home, otherwise the
 * item's own section and anything below it ("/academics" covers "/academics/civil-engineering").
 * Children are deliberately ignored: a menu may cross-link to another section (Admissions →
 * Enquire → /contact), and that must not light up two items at once.
 * In-page links on the homepage ("/#placements") never claim the active state.
 */
export function isNavItemActive(item: NavItem, pathname: string): boolean {
  if (item.href.includes("#") && pathOf(item.href) === "/") return false;
  const path = pathOf(item.href);
  return path === "/" ? pathname === "/" : pathname === path || pathname.startsWith(`${path}/`);
}
