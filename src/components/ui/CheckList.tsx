import { Check } from "lucide-react";
import { cn } from "@/lib/cn";

interface CheckListProps {
  items: string[];
  columns?: 1 | 2;
  className?: string;
}

/** Bulleted list with check marks (highlights, documents, careers). */
export function CheckList({ items, columns = 1, className }: CheckListProps) {
  return (
    <ul className={cn("grid gap-3", columns === 2 && "sm:grid-cols-2", className)}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-ink">
          <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
            <Check aria-hidden="true" className="size-3.5" strokeWidth={3} />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}
