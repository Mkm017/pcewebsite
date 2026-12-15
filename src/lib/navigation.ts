import type { NavChild, NavItem } from "@/types/content";

/**
 * Whether a nav item represents the current page: exact match for Home, otherwise the
 * item's own section and anything below it ("/academics" covers "/academics/civil-engineering").
 * Children are deliberately ignored: a menu may cross-link to another section (Admissions →
 * Enquire → /contact), and that must not light up two items at once.
 * Links to part of a page ("/about#accreditation", "/#placements") never claim the active state:
 * the item that owns the page does.
 */
export function isNavItemActive(item: NavItem, pathname: string): boolean {
  if (item.href.includes("#")) return false;
  const path = item.href;
  return path === "/" ? pathname === "/" : pathname === path || pathname.startsWith(`${path}/`);
}

/** Splits a menu's links by `group`, keeping the order in which groups and links first appear. */
export function groupNavLinks(links: NavChild[]): { title?: string; links: NavChild[] }[] {
  const groups = new Map<string | undefined, NavChild[]>();
  for (const link of links) groups.set(link.group, [...(groups.get(link.group) ?? []), link]);
  return [...groups].map(([title, groupLinks]) => ({ title, links: groupLinks }));
}
