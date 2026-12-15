"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import type { GoverningCouncilYear } from "./data";
import { PaginatedTable } from "./PaginatedTable";

interface CouncilHistorySectionProps {
  years: GoverningCouncilYear[];
}

export function CouncilHistorySection({ years }: CouncilHistorySectionProps) {
  const [selectedYear, setSelectedYear] = useState(years[0].year);
  const current = years.find((item) => item.year === selectedYear) ?? years[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Academic year">
        {years.map((item) => {
          const active = item.year === current.year;
          return (
            <button
              key={item.year}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedYear(item.year)}
              className={cn(
                "rounded-md px-4 py-2 text-sm font-semibold transition-colors",
                active
                  ? "bg-primary text-white shadow-sm"
                  : "border border-line bg-white text-ink hover:bg-mist",
              )}
            >
              {item.year}
            </button>
          );
        })}
      </div>

      <h3 className="font-heading text-xl font-bold text-primary">{current.title}</h3>

      <PaginatedTable key={current.year} columns={current.columns} rows={current.rows} />
    </div>
  );
}
