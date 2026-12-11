import { ChevronRight, Home } from "lucide-react";
import Link from "next/link";
import type { NavLink } from "@/types/content";

interface BreadcrumbsProps {
  /** Trail after "Home"; the last entry is the current page. */
  items: NavLink[];
  className?: string;
}

const linkClasses =
  "rounded-md px-2 py-1.5 font-semibold text-primary underline decoration-primary/30 decoration-2 underline-offset-[5px] transition-colors hover:bg-mist hover:decoration-primary";

/**
 * "Home › Academics › Current page". Ancestors are styled as real links (underlined, brand colour)
 * so first-time visitors recognise them as clickable. On one line: a long current label truncates.
 */
export function Breadcrumbs({ items, className }: BreadcrumbsProps) {
  const ancestors = items.slice(0, -1);
  const current = items.at(-1);

  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex min-w-0 items-center gap-1 text-base">
        <li className="shrink-0">
          <Link href="/" className={`${linkClasses} flex items-center gap-1.5`}>
            <Home className="size-[1.125rem]" aria-hidden="true" />
            <span className="sr-only sm:not-sr-only">Home</span>
          </Link>
        </li>
        {ancestors.map((crumb) => (
          <li key={crumb.href} className="flex shrink-0 items-center gap-0.5">
            <ChevronRight className="size-4 text-muted" strokeWidth={2.5} aria-hidden="true" />
            <Link href={crumb.href} className={linkClasses}>
              {crumb.label}
            </Link>
          </li>
        ))}
        {current && (
          <li className="flex min-w-0 items-center gap-0.5">
            <ChevronRight className="size-4 shrink-0 text-muted" strokeWidth={2.5} aria-hidden="true" />
            <span aria-current="page" title={current.label} className="truncate px-2 py-1.5 font-bold text-ink">
              {current.label}
            </span>
          </li>
        )}
      </ol>
    </nav>
  );
}
