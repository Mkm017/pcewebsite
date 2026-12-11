import { ChevronDown } from "lucide-react";
import { Icon, SmartLink } from "@/components/ui";
import { cn } from "@/lib/cn";
import { isNavItemActive } from "@/lib/navigation";
import type { NavItem } from "@/types/content";

interface DesktopNavProps {
  items: NavItem[];
  /** Current pathname; marks the matching item. Omitted while the path is unknown (prerender). */
  activePath?: string;
}

/**
 * Primary navigation bar. Dropdowns open on hover and on keyboard focus (focus-within), no JS.
 * The current section gets a yellow bar (the emblem's globe colour) and aria-current.
 */
export function DesktopNav({ items, activePath }: DesktopNavProps) {
  return (
    <nav aria-label="Main" className="hidden lg:block">
      <ul className="flex items-stretch justify-between">
        {items.map((item) => {
          const active = activePath !== undefined && isNavItemActive(item, activePath);
          return (
            <li key={item.label} className="group relative">
              <SmartLink
                href={item.href}
                aria-current={active ? "page" : undefined}
                aria-haspopup={item.children ? "true" : undefined}
                className={cn(
                  "relative flex h-full items-center gap-2 px-3 py-3.5 text-[0.9375rem] text-white transition-colors hover:bg-white/10 group-focus-within:bg-white/10",
                  active ? "bg-white/10 font-semibold" : "font-medium text-white/90",
                )}
              >
                {item.icon && <Icon name={item.icon} className="size-4 opacity-80" />}
                {item.label}
                {item.children && (
                  <ChevronDown className="size-4 opacity-70 transition-transform group-hover:rotate-180" aria-hidden="true" />
                )}
                {active && <span aria-hidden="true" className="absolute inset-x-3 bottom-0 h-[3px] rounded-t bg-highlight" />}
              </SmartLink>

              {item.children && (
                <ul className="invisible absolute left-0 top-full z-50 min-w-64 translate-y-1 rounded-b-lg border border-t-0 border-line bg-white py-2 opacity-0 shadow-card-hover transition-all duration-150 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  {item.children.map((child) => (
                    <li key={child.label}>
                      <SmartLink
                        href={child.href}
                        external={child.external}
                        className="block border-l-[3px] border-transparent px-5 py-2.5 text-[0.9375rem] text-ink transition-colors hover:border-accent hover:bg-mist focus-visible:border-accent focus-visible:bg-mist"
                      >
                        {child.label}
                      </SmartLink>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
