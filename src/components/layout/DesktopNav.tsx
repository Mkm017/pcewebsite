import { ChevronDown } from "lucide-react";
import { SmartLink } from "@/components/ui";
import { cn } from "@/lib/cn";
import { groupNavLinks, isNavItemActive } from "@/lib/navigation";
import type { NavItem } from "@/types/content";

interface DesktopNavProps {
  items: NavItem[];
  /** Current pathname; marks the matching item. Omitted while the path is unknown (prerender). */
  activePath?: string;
  /** Label of an item whose panel is held shut, even while hovered (set after one of its links is clicked). */
  dismissed?: string;
  /** Called with the item's label when a link in it is clicked. */
  onNavigate?: (label: string) => void;
  /** Called with the item's label when the pointer leaves it. */
  onLeave?: (label: string) => void;
}

/** Panel width and columns by number of groups. */
const layouts: Record<number, { panel: string; grid: string }> = {
  1: { panel: "w-80", grid: "grid-cols-1" },
  2: { panel: "w-[34rem]", grid: "grid-cols-2" },
  3: { panel: "w-[46rem]", grid: "grid-cols-3" },
};

/** Panels open rightwards at the start of the bar, centred in the middle and leftwards at the end. */
function alignment(index: number, count: number) {
  const position = index / count;
  if (position < 0.5) return "left-0";
  return position < 0.8 ? "left-1/2 -translate-x-1/2" : "right-0";
}

/**
 * Primary navigation bar. The open item turns white and joins its panel, which repeats the section
 * name and lists the links in titled groups, so it is always clear what a link belongs to.
 * Opens on hover and on keyboard focus with CSS alone; the optional handlers only close a panel after a click.
 */
export function DesktopNav({ items, activePath, dismissed, onNavigate, onLeave }: DesktopNavProps) {
  return (
    <nav aria-label="Main" className="hidden lg:block">
      <ul className="flex items-stretch justify-between">
        {items.map((item, index) => {
          const active = activePath !== undefined && isNavItemActive(item, activePath);
          const groups = item.children ? groupNavLinks(item.children) : [];
          const layout = layouts[Math.min(groups.length, 3)];

          return (
            <li
              key={item.label}
              // Without the group class none of the group-hover styles apply, so the panel stays shut.
              className={cn("relative", dismissed !== item.label && "group")}
              onClick={onNavigate && ((event) => (event.target as Element).closest("a") && onNavigate(item.label))}
              onPointerLeave={onLeave && (() => onLeave(item.label))}
            >
              <SmartLink
                href={item.href}
                aria-current={active ? "page" : undefined}
                aria-haspopup={item.children ? "true" : undefined}
                className={cn(
                  "relative flex h-full items-center gap-1 whitespace-nowrap px-1.5 py-3.5 text-[0.8125rem] text-white xl:px-3 xl:text-[0.9375rem]",
                  active ? "bg-white/10 font-semibold" : "font-medium text-white/90",
                  item.children
                    ? "group-hover:bg-white group-hover:text-primary group-has-[:focus-visible]:bg-white group-has-[:focus-visible]:text-primary"
                    : "hover:bg-white/10 focus-visible:outline-highlight",
                )}
              >
                {item.label}
                {item.children && (
                  <ChevronDown className="size-3.5 opacity-70 transition-transform group-hover:rotate-180" aria-hidden="true" />
                )}
                {active && <span aria-hidden="true" className="absolute inset-x-1.5 bottom-0 h-[3px] rounded-t bg-highlight group-hover:hidden xl:inset-x-3" />}
              </SmartLink>

              {item.children && (
                <div
                  className={cn(
                    "invisible absolute top-full z-50 overflow-hidden rounded-b-lg bg-white shadow-card-hover ring-1 ring-ink/5 group-hover:visible group-has-[:focus-visible]:visible",
                    layout.panel,
                    alignment(index, items.length),
                  )}
                >
                  <div className="border-b border-line bg-mist px-6 py-4">
                    <p className="font-heading text-xl font-bold text-primary">{item.label}</p>
                    {item.summary && <p className="text-sm text-muted">{item.summary}</p>}
                  </div>
                  <div className={cn("grid gap-x-6 px-6 py-5", layout.grid)}>
                    {groups.map((group) => (
                      <div key={group.title ?? "links"}>
                        {group.title && <p className="mb-1.5 border-b-2 border-brand-red pb-1.5 text-sm font-bold text-ink">{group.title}</p>}
                        <ul>
                          {group.links.map((link) => (
                            <li key={link.label}>
                              <SmartLink
                                href={link.href}
                                external={link.external}
                                className="-mx-2 block rounded-md px-2 py-1.5 text-[0.9375rem] leading-snug text-ink transition-colors hover:bg-mist hover:text-primary"
                              >
                                {link.label}
                                {link.hint && <span className="block text-xs text-muted">{link.hint}</span>}
                              </SmartLink>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
