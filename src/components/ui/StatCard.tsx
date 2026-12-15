import { cn } from "@/lib/cn";
import type { Stat } from "@/types/content";
import { IconBadge } from "./IconBadge";

interface StatCardProps extends Stat {
  /** "light": white tile with a tinted icon. "dark": no box, for use inside an indigo band. */
  tone?: "light" | "dark";
  className?: string;
}

/** A single figure ("25+ / Years since founding") beside its icon. */
export function StatCard({ value, label, icon, tone = "light", className }: StatCardProps) {
  const dark = tone === "dark";
  return (
    <div className={cn("flex items-center gap-4", !dark && "rounded-lg border border-line bg-white p-4 shadow-card sm:p-5", className)}>
      {icon && <IconBadge name={icon} tone={dark ? "light" : "accent"} className="max-sm:hidden" />}
      <div className="min-w-0">
        <p className={cn("whitespace-nowrap font-heading text-2xl font-bold leading-none tabular-nums sm:text-3xl", dark ? "text-white" : "text-primary")}>
          {value}
        </p>
        <p className={cn("mt-1.5 text-sm leading-snug", dark ? "text-white/80" : "text-muted")}>{label}</p>
      </div>
    </div>
  );
}
