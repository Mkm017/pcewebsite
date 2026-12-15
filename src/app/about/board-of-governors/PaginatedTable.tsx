"use client";

import { useMemo, useState } from "react";
import { cn } from "@/lib/cn";
import type { TableColumn, TableRow } from "./data";

const PAGE_SIZE = 8;

interface PaginatedTableProps {
  columns: TableColumn[];
  rows: TableRow[];
}

/**
 * Searchable, paginated data table matching the PIET Governing Council reference layout
 * while using PCE's colour, border, and typography tokens.
 */
export function PaginatedTable({ columns, rows }: PaginatedTableProps) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((row) =>
      columns.some(({ key }) => (row[key] ?? "").toLowerCase().includes(q)),
    );
  }, [query, rows, columns]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visibleRows = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const goTo = (next: number) => {
    if (next >= 1 && next <= totalPages) setPage(next);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <input
          type="search"
          aria-label="Search table records"
          placeholder="Search..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setPage(1);
          }}
          className="w-full max-w-xs rounded-md border border-line-strong bg-white px-4 py-2 text-sm text-ink placeholder:text-muted focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20"
        />
        <p className="text-sm text-muted">
          Page {safePage} of {totalPages}
        </p>
      </div>

      <div className="overflow-x-auto rounded-lg border border-line bg-white shadow-card">
        <table className="min-w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-line bg-mist/60">
              {columns.map((col) => (
                <th
                  key={col.key}
                  scope="col"
                  className="whitespace-nowrap px-5 py-3.5 font-heading text-sm font-bold uppercase tracking-wide text-primary"
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {visibleRows.map((row, idx) => (
              <tr
                key={`${row[columns[0]?.key] ?? idx}-${idx}`}
                className="transition-colors hover:bg-mist/70"
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className="px-5 py-3.5 align-top text-sm leading-relaxed text-ink"
                  >
                    {row[col.key] ?? ""}
                  </td>
                ))}
              </tr>
            ))}
            {visibleRows.length === 0 && (
              <tr>
                <td colSpan={columns.length} className="px-5 py-8 text-center text-sm font-medium text-primary">
                  No matching records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
        <button
          type="button"
          onClick={() => goTo(safePage - 1)}
          disabled={safePage === 1}
          className="rounded-md border border-line bg-mist px-3 py-1.5 text-sm font-medium text-ink transition-colors hover:bg-mist-deep disabled:cursor-not-allowed disabled:opacity-50"
        >
          Previous
        </button>

        {Array.from({ length: totalPages }, (_, index) => {
          const num = index + 1;
          const active = num === safePage;
          return (
            <button
              key={num}
              type="button"
              onClick={() => goTo(num)}
              aria-current={active ? "page" : undefined}
              className={cn(
                "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                active
                  ? "bg-primary text-white"
                  : "border border-line bg-white text-ink hover:bg-mist",
              )}
            >
              {num}
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => goTo(safePage + 1)}
          disabled={safePage === totalPages}
          className="rounded-md border border-line bg-mist px-3 py-1.5 text-sm font-medium text-ink transition-colors hover:bg-mist-deep disabled:cursor-not-allowed disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}
