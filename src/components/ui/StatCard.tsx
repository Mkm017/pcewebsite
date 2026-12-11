import { cn } from "@/lib/cn";
import type { Stat } from "@/types/content";
import { Icon } from "./Icon";

interface StatCardProps extends Stat {
  /** "light" for white/mist sections, "dark" for indigo ones. */
  tone?: "light" | "dark";
  className?: string;
}

/** A single figure ("25+ / Years since founding"): big serif number, plain label, red rule. No box. */
export function StatCard({ value, label, icon, tone = "light", className }: StatCardProps) {
  const dark = tone === "dark";
  return (
    <div className={cn("border-l-2 border-brand-red pl-4", className)}>
      {icon && <Icon name={icon} className={cn("mb-2 size-5", dark ? "text-white/60" : "text-muted")} strokeWidth={1.75} />}
      <p className={cn("font-heading text-3xl font-bold leading-none tabular-nums sm:text-4xl", dark ? "text-white" : "text-primary")}>
        {value}
      </p>
      <p className={cn("mt-2 text-sm leading-snug", dark ? "text-white/75" : "text-muted")}>{label}</p>
    </div>
  );
}
