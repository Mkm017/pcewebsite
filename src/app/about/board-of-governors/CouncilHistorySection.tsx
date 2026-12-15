"use client";

import { useState, type KeyboardEvent } from "react";
import { cn } from "@/lib/cn";
import type { GoverningCouncilYear } from "./data";

interface CouncilHistorySectionProps {
  /** Newest first. */
  years: GoverningCouncilYear[];
}

/**
 * Governing Council lists by academic year: a row of year tabs, then the full member list of the
 * chosen year in a table whose header stays in view while it scrolls.
 */
export function CouncilHistorySection({ years }: CouncilHistorySectionProps) {
  const [index, setIndex] = useState(0);
  const current = years[index];

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const moves: Record<string, number> = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: years.length - 1 };
    if (!(event.key in moves)) return;
    event.preventDefault();
    const next = Math.min(Math.max(moves[event.key], 0), years.length - 1);
    setIndex(next);
    event.currentTarget.querySelectorAll<HTMLButtonElement>("[role=tab]")[next]?.focus();
  };

  return (
    <div className="overflow-hidden rounded-lg border border-line bg-white shadow-card">
      <div className="flex flex-col gap-3 border-b border-line px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <h3 id="council-year" className="font-heading text-xl font-bold text-primary">
          Governing Council {current.year.replace("-", "–")}
        </h3>
        <div
          role="tablist"
          aria-label="Academic year"
          onKeyDown={onKeyDown}
          className="-mx-1 flex gap-1 overflow-x-auto px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {years.map((item, i) => {
            const active = i === index;
            return (
              <button
                key={item.year}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls="council-table"
                tabIndex={active ? 0 : -1}
                onClick={() => setIndex(i)}
                className={cn(
                  "shrink-0 rounded-full px-3.5 py-1.5 text-sm font-semibold tabular-nums transition-colors",
                  active ? "bg-primary text-white" : "text-primary hover:bg-mist",
                )}
              >
                {item.year.replace("-", "–")}
              </button>
            );
          })}
        </div>
      </div>

      <div id="council-table" role="tabpanel" aria-labelledby="council-year" className="max-h-[36rem] overflow-auto">
        <table className="min-w-full border-collapse text-left text-sm">
          <thead className="sticky top-0 z-10 bg-mist">
            <tr>
              {current.columns.map((column) => (
                <th key={column.key} scope="col" className="whitespace-nowrap px-4 py-3 font-semibold text-primary sm:px-6">
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {current.rows.map((row, i) => (
              <tr key={`${current.year}-${i}`} className="align-top transition-colors hover:bg-mist/60">
                {current.columns.map((column) => (
                  <td
                    key={column.key}
                    className={cn(
                      "px-4 py-3 leading-relaxed sm:px-6",
                      column.key === "name" ? "font-semibold text-ink" : "text-muted",
                      column.key === "sno" && "tabular-nums",
                    )}
                  >
                    {row[column.key] ?? ""}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
