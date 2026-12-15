import Image from "next/image";
import { cn } from "@/lib/cn";

/** Honorifics left out of the monogram. */
const titles = /^(prof\.?|\(dr\.\)|dr\.?|shri|sh\.|smt\.|mrs?\.|ms\.|ar\.)$/i;

/** Two initials for a name, skipping honorifics: "Prof. (Dr.) Mahesh M. Bundele" gives "MB". */
export function initials(name: string) {
  const words = name
    .replace(/\./g, ". ")
    .split(/\s+/)
    .filter((word) => word && !titles.test(word));
  const first = words[0]?.[0] ?? "";
  const last = words.length > 1 ? (words.at(-1)?.[0] ?? "") : "";
  return (first + last).toUpperCase();
}

const shapes = {
  circle: "rounded-full",
  /** 4:5 portrait card. */
  card: "aspect-[4/5] rounded-lg",
} as const;

interface PortraitProps {
  name: string;
  /** Photo; without one, the person's initials are shown. */
  src?: string;
  shape?: keyof typeof shapes;
  /** Size classes, e.g. "size-24" for a circle or "w-56" for a card. */
  className?: string;
  /** Rendered width of the photo, used to pick the image size. */
  sizes?: string;
}

/** A person's photo, or their initials on indigo while no photo is available. */
export function Portrait({ name, src, shape = "circle", className, sizes = "240px" }: PortraitProps) {
  return (
    <span className={cn("relative inline-flex shrink-0 items-center justify-center overflow-hidden bg-primary-dark", shapes[shape], className)}>
      {src ? (
        <Image src={src} alt={name} fill sizes={sizes} className="object-cover object-top" />
      ) : (
        <span aria-hidden="true" className={cn("font-heading font-bold text-white", shape === "card" ? "text-6xl" : "text-[length:inherit]")}>
          {initials(name)}
        </span>
      )}
    </span>
  );
}
