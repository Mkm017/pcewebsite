import { cn } from "@/lib/cn";
import { Icon, type IconName } from "./Icon";

const tones = {
  primary: "bg-primary/8 text-primary ring-1 ring-inset ring-primary/10 group-hover:bg-primary group-hover:text-white group-hover:ring-primary",
  accent: "bg-accent/8 text-accent ring-1 ring-inset ring-accent/10 group-hover:bg-accent group-hover:text-white group-hover:ring-accent",
  solid: "bg-primary text-white group-hover:bg-accent",
  light: "bg-white/10 text-white ring-1 ring-inset ring-white/15",
} as const;

const sizes = {
  sm: { box: "size-10 rounded-lg", icon: "size-5" },
  md: { box: "size-12 rounded-lg", icon: "size-6" },
  lg: { box: "size-14 rounded-lg", icon: "size-7" },
} as const;

interface IconBadgeProps {
  name: IconName;
  tone?: keyof typeof tones;
  size?: keyof typeof sizes;
  className?: string;
}

/** Icon inside a tinted rounded square. */
export function IconBadge({ name, tone = "primary", size = "md", className }: IconBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center transition-colors duration-300",
        sizes[size].box,
        tones[tone],
        className,
      )}
    >
      <Icon name={name} className={sizes[size].icon} />
    </span>
  );
}
