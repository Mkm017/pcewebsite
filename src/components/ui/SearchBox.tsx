"use client";

import { CornerDownLeft, Search, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Fragment, useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { searchEntries } from "@/lib/search";
import type { SearchEntry } from "@/types/content";

interface SearchBoxProps {
  /** Everything that can be found. */
  entries: SearchEntry[];
  /** Shown before anything is typed. */
  suggestions?: SearchEntry[];
  placeholder?: string;
  autoFocus?: boolean;
  /** Focus the box when "/" is pressed anywhere on the page. Enable on one instance only. */
  shortcut?: boolean;
  /** Called after a result is opened, e.g. to close a surrounding panel. */
  onNavigate?: () => void;
  className?: string;
}

/** Wraps the parts of `text` that match a query word in <mark>. */
function highlight(text: string, query: string): ReactNode {
  const words = query.trim().split(/\s+/).filter(Boolean).map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  if (words.length === 0) return text;
  const parts = text.split(new RegExp(`(${words.join("|")})`, "gi"));
  return parts.map((part, index) =>
    index % 2 === 1 ? (
      <mark key={index} className="rounded-sm bg-highlight/70 text-ink">
        {part}
      </mark>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    ),
  );
}

/**
 * Site search as an accessible combobox: type to filter, ↑/↓ to move, Enter to open, Esc to close.
 * Searches a local index (content/search.ts), so it works without a backend.
 */
export function SearchBox({ entries, suggestions = [], placeholder = "Search the site", autoFocus, shortcut, onNavigate, className }: SearchBoxProps) {
  const router = useRouter();
  const id = useId();
  const listId = `${id}-results`;
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const results = useMemo(() => (query.trim() ? searchEntries(entries, query) : suggestions), [entries, query, suggestions]);
  const showList = open && (results.length > 0 || query.trim() !== "");

  // Close when clicking anywhere outside the box.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  // "/" focuses the search, unless the visitor is already typing somewhere.
  useEffect(() => {
    if (!shortcut) return;
    const onKey = (event: globalThis.KeyboardEvent) => {
      const target = event.target as HTMLElement;
      const typing = target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName);
      if (event.key === "/" && !typing) {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [shortcut]);

  const reset = () => {
    setQuery("");
    setOpen(false);
    setActiveIndex(-1);
    inputRef.current?.blur();
    onNavigate?.();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      setOpen(true);
      if (results.length === 0) return;
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActiveIndex((index) => (index + step + results.length) % results.length);
    } else if (event.key === "Enter") {
      const target = results[activeIndex] ?? (query.trim() ? results[0] : undefined);
      if (target) {
        event.preventDefault();
        router.push(target.href);
        reset();
      }
    } else if (event.key === "Escape") {
      if (query) setQuery("");
      else setOpen(false);
      setActiveIndex(-1);
    }
  };

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <div className="relative">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 size-[1.125rem] -translate-y-1/2 text-muted" aria-hidden="true" />
        <input
          ref={inputRef}
          type="search"
          role="combobox"
          aria-label="Search the site"
          aria-expanded={showList}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={activeIndex >= 0 ? `${id}-option-${activeIndex}` : undefined}
          autoFocus={autoFocus}
          autoComplete="off"
          enterKeyHint="search"
          placeholder={placeholder}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
            setActiveIndex(-1);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          className="peer h-11 w-full rounded-full border border-line-strong/60 bg-mist pl-10 pr-10 text-[0.9375rem] text-ink placeholder:text-muted/80 transition-colors focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 [&::-webkit-search-cancel-button]:hidden"
        />
        {query ? (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => {
              setQuery("");
              inputRef.current?.focus();
            }}
            className="absolute right-2.5 top-1/2 flex size-7 -translate-y-1/2 items-center justify-center rounded-full text-muted hover:bg-line hover:text-ink"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        ) : (
          shortcut && (
            <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded border border-line bg-white px-1.5 text-xs font-medium text-muted peer-focus:hidden sm:block">
              /
            </kbd>
          )
        )}
      </div>

      {showList && (
        // Wider than the input on larger screens so full titles fit.
        <div className="absolute inset-x-0 top-full z-50 mt-2 overflow-hidden rounded-lg border border-line bg-white shadow-card-hover sm:left-auto sm:w-[28rem]">
          {!query.trim() && <p className="px-4 pb-1 pt-3 text-xs font-semibold text-muted">Popular searches</p>}
          <ul id={listId} role="listbox" aria-label="Search results" className="max-h-[22rem] overflow-y-auto py-1.5">
            {results.map((entry, index) => {
              const active = index === activeIndex;
              return (
                <li key={entry.href} id={`${id}-option-${index}`} role="option" aria-selected={active}>
                  <Link
                    href={entry.href}
                    tabIndex={-1}
                    onClick={reset}
                    onMouseEnter={() => setActiveIndex(index)}
                    className={cn("flex items-start gap-3 px-4 py-2.5", active && "bg-mist")}
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-semibold text-ink">{highlight(entry.title, query)}</span>
                      <span className="block truncate text-sm text-muted">{entry.description}</span>
                    </span>
                    <span className="mt-0.5 shrink-0 rounded bg-mist px-2 py-0.5 text-xs text-muted">{entry.category}</span>
                    {active && <CornerDownLeft className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />}
                  </Link>
                </li>
              );
            })}
          </ul>
          {query.trim() && results.length === 0 && (
            <div className="px-4 py-4 text-sm">
              <p className="font-semibold text-ink">No results for “{query.trim()}”</p>
              <p className="mt-1 text-muted">
                Try a branch name such as “civil” or “AI”, or{" "}
                <Link href="/contact" onClick={reset} className="font-semibold text-primary underline underline-offset-4">
                  ask admissions
                </Link>
                .
              </p>
            </div>
          )}
          <p className="sr-only" role="status" aria-live="polite">
            {query.trim() ? `${results.length} results` : ""}
          </p>
        </div>
      )}
    </div>
  );
}
