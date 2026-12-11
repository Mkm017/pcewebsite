"use client";

import { Search, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Container, SearchBox } from "@/components/ui";
import type { SearchEntry } from "@/types/content";

interface MobileSearchProps {
  entries: SearchEntry[];
  suggestions?: SearchEntry[];
}

/** Search for small screens: an icon button that opens a full-width search panel under the header. */
export function MobileSearch({ entries, suggestions }: MobileSearchProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label={open ? "Close search" : "Search the site"}
        aria-expanded={open}
        aria-controls="mobile-search"
        onClick={() => setOpen((value) => !value)}
        className="flex size-11 items-center justify-center rounded-md border border-line text-primary hover:bg-mist"
      >
        {open ? <X className="size-5" aria-hidden="true" /> : <Search className="size-5" aria-hidden="true" />}
      </button>

      {open && (
        <div id="mobile-search" className="fixed inset-x-0 top-[var(--header-h,72px)] z-40 border-b border-line bg-white py-3 shadow-card">
          <Container>
            <SearchBox
              entries={entries}
              suggestions={suggestions}
              placeholder="Search programmes, admissions…"
              autoFocus
              onNavigate={() => setOpen(false)}
            />
          </Container>
        </div>
      )}
    </div>
  );
}
