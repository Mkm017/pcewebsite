"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import type { KnowledgeArea, ProgrammeOutcome } from "./data";

interface OutcomeExplorerProps {
  outcomes: ProgrammeOutcome[];
  knowledge: KnowledgeArea[];
}

/**
 * The programme outcomes, filterable by knowledge area: picking a WK shows what it covers and
 * brings forward the outcomes that draw on it. The others fade but keep their place.
 */
export function OutcomeExplorer({ outcomes, knowledge }: OutcomeExplorerProps) {
  const [selected, setSelected] = useState<string>();
  const area = knowledge.find((item) => item.id === selected);
  const users = outcomes.filter((outcome) => selected && outcome.knowledge.includes(selected));

  return (
    <div>
      <div role="group" aria-label="Filter by knowledge area" className="flex flex-wrap gap-2">
        <button
          type="button"
          aria-pressed={!selected}
          onClick={() => setSelected(undefined)}
          className={cn(
            "rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-colors",
            !selected ? "border-primary bg-primary text-white" : "border-line bg-white text-ink hover:border-primary hover:text-primary",
          )}
        >
          All outcomes
        </button>
        {knowledge.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={selected === item.id}
            onClick={() => setSelected(selected === item.id ? undefined : item.id)}
            title={item.title}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-sm font-semibold tabular-nums transition-colors",
              selected === item.id ? "border-brand-red bg-brand-red text-white" : "border-line bg-white text-ink hover:border-brand-red hover:text-accent",
            )}
          >
            {item.id}
            <span className="ml-1.5 hidden font-normal xl:inline">{item.title}</span>
          </button>
        ))}
      </div>

      <div aria-live="polite" className="mt-5 min-h-[4.5rem]">
        {area ? (
          <p key={area.id} className="animate-fade-up rounded-lg border-l-4 border-brand-red bg-white p-4 leading-relaxed text-ink shadow-card motion-reduce:animate-none">
            <span className="font-heading font-bold text-primary">
              {area.id}, {area.title}.
            </span>{" "}
            {area.text}
            <span className="mt-2 block text-sm font-semibold text-accent">
              {users.length ? `Drawn on by ${users.map((outcome) => outcome.id).join(", ")}` : "No programme outcome lists this area directly."}
            </span>
          </p>
        ) : (
          <p className="p-4 text-muted">Pick a knowledge area (WK) to see what it covers and which outcomes draw on it.</p>
        )}
      </div>

      <ol className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {outcomes.map((outcome) => {
          const match = !selected || outcome.knowledge.includes(selected);
          return (
            <li
              key={outcome.id}
              className={cn(
                "flex flex-col rounded-lg border bg-white p-5 shadow-card transition-[opacity,border-color,transform] duration-300",
                match ? "border-line" : "scale-[0.98] border-transparent opacity-35",
                selected && match && "border-brand-red",
              )}
            >
              <div className="flex items-baseline gap-3">
                <span className="font-heading text-3xl leading-none font-bold text-transparent tabular-nums [-webkit-text-stroke:1.25px_var(--color-primary)]">
                  {outcome.id}
                </span>
                <h3 className="font-heading text-lg leading-snug font-semibold text-primary">{outcome.title}</h3>
              </div>
              <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-ink/85">{outcome.text}</p>
              {outcome.knowledge.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Knowledge areas">
                  {outcome.knowledge.map((id) => (
                    <li
                      key={id}
                      className={cn(
                        "rounded px-1.5 py-0.5 text-xs font-semibold tabular-nums",
                        id === selected ? "bg-brand-red text-white" : "bg-mist text-primary",
                      )}
                    >
                      {id}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
