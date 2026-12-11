import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container } from "./Container";

const backgrounds = {
  white: "bg-white",
  muted: "bg-mist",
  subtle: "bg-mist-deep",
  primary: "bg-primary text-white",
} as const;

const spacing = {
  sm: "py-10 md:py-12",
  md: "py-12 md:py-14",
  lg: "py-14 md:py-[4.5rem]",
} as const;

export type SectionBackground = keyof typeof backgrounds;

interface SectionProps {
  id?: string;
  background?: SectionBackground;
  spacing?: keyof typeof spacing;
  className?: string;
  containerClassName?: string;
  children: ReactNode;
}

/** Page section shell: consistent vertical rhythm, background and container. */
export function Section({
  id,
  background = "white",
  spacing: space = "lg",
  className,
  containerClassName,
  children,
}: SectionProps) {
  return (
    <section id={id} className={cn("relative", backgrounds[background], spacing[space], className)}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
