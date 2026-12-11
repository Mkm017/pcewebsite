import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

const sizes = {
  md: { emblem: "h-12", wordmark: "h-9" },
  lg: { emblem: "h-12 sm:h-16", wordmark: "h-9 sm:h-12" },
} as const;

interface LogoProps {
  size?: keyof typeof sizes;
  /** "onDark" swaps in the white wordmark; the emblem is transparent and works on both. */
  tone?: "default" | "onDark";
  priority?: boolean;
  className?: string;
}

/**
 * Logo lockup: emblem + wordmark, laid out as two transparent images.
 * The flattened logo also contains a tagline that becomes unreadable at header size,
 * so the parts are composed separately and stay sharp and legible at every width.
 * width/height are the largest rendered size, so next/image serves 1x/2x files of that size.
 */
export function Logo({ size = "lg", tone = "default", priority, className }: LogoProps) {
  const s = sizes[size];
  const wordmark = tone === "onDark" ? siteConfig.brand.wordmarkWhite : siteConfig.brand.wordmark;

  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} home`}
      className={cn("inline-flex shrink-0 items-center gap-2.5 rounded-md sm:gap-3", className)}
    >
      <Image src={siteConfig.brand.emblem} alt="" width={60} height={64} priority={priority} className={cn("w-auto", s.emblem)} />
      <Image src={wordmark} alt={siteConfig.name} width={185} height={48} priority={priority} className={cn("w-auto", s.wordmark)} />
    </Link>
  );
}
