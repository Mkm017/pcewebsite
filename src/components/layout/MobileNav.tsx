"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button, SmartLink } from "@/components/ui";
import { cn } from "@/lib/cn";
import { groupNavLinks, isNavItemActive } from "@/lib/navigation";
import type { NavItem } from "@/types/content";

interface MobileNavProps {
  items: NavItem[];
  /** Current pathname; marks the matching item and opens its sub-menu. */
  activePath?: string;
}

/** Full-height menu for small screens. Sub-menus use native <details> for accordion behaviour. */
export function MobileNav({ items, activePath }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  // Lock page scroll while the menu is open and allow Escape to close it.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (item: NavItem) => activePath !== undefined && isNavItemActive(item, activePath);
  const rowClasses = (active: boolean) =>
    cn("flex items-center gap-3 border-l-[3px] py-3.5 pl-3 font-medium", active ? "border-highlight font-semibold" : "border-transparent");

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((value) => !value)}
        className="flex h-11 items-center gap-2 rounded-md bg-nav px-3 text-sm font-semibold text-white"
      >
        {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
        Menu
      </button>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="fixed inset-x-0 bottom-0 top-[var(--header-h,72px)] z-40 overflow-y-auto bg-nav px-4 py-4 text-white"
        >
          <ul className="divide-y divide-white/10">
            {items.map((item) => {
              const active = isActive(item);
              return item.children ? (
                <li key={item.label}>
                  <details className="group" open={active}>
                    <summary className={cn(rowClasses(active), "cursor-pointer list-none")}>
                      {item.label}
                      <ChevronDown className="ml-auto size-4 transition-transform group-open:rotate-180" aria-hidden="true" />
                    </summary>
                    <div className="mb-4 ml-3 space-y-4 border-l border-white/20 pl-4">
                      {groupNavLinks(item.children).map((group) => (
                        <div key={group.title ?? "links"}>
                          {group.title && <p className="text-sm font-bold text-white">{group.title}</p>}
                          <ul>
                            {group.links.map((link) => (
                              <li key={link.label}>
                                <SmartLink href={link.href} external={link.external} onClick={close} className="block py-2 leading-snug text-white/85">
                                  {link.label}
                                  {link.hint && <span className="block text-sm text-white/60">{link.hint}</span>}
                                </SmartLink>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </details>
                </li>
              ) : (
                <li key={item.label}>
                  <SmartLink href={item.href} onClick={close} aria-current={active ? "page" : undefined} className={rowClasses(active)}>
                    {item.label}
                  </SmartLink>
                </li>
              );
            })}
          </ul>
          {/* Wrapper closes the menu when the link inside is followed. */}
          <div onClick={close} className="mt-6">
            <Button href="/admissions" icon="graduation" className="w-full">
              Apply for 2027–28
            </Button>
          </div>
        </nav>
      )}
    </div>
  );
}
