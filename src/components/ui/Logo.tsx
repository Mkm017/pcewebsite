import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

interface LogoProps {
  /** "onDark" uses the white-lettered logo (footer). */
  tone?: "default" | "onDark";
  priority?: boolean;
  className?: string;
}

/**
 * The full college logo, including its "An autonomous institution…" line.
 * In the header below lg there isn't room for that line to be readable, so the emblem and
 * wordmark are shown on their own there.
 */
export function Logo({ tone = "default", priority, className }: LogoProps) {
  const { brand, name } = siteConfig;

  return (
    <Link href="/" aria-label={`${name} home`} className={cn("inline-flex shrink-0 items-center rounded-md", className)}>
      {tone === "onDark" ? (
        <Image src={brand.logoWhite} alt={name} width={319} height={80} className="h-auto w-72" />
      ) : (
        <>
          <Image src={brand.logo} alt={name} width={319} height={80} priority={priority} className="hidden h-20 w-auto lg:block" />
          <span className="flex items-center gap-2.5 sm:gap-3 lg:hidden">
            <Image src={brand.emblem} alt="" width={60} height={64} loading="eager" className="h-11 w-auto sm:h-14" />
            <Image src={brand.wordmark} alt={name} width={185} height={48} loading="eager" className="h-8 w-auto sm:h-11" />
          </span>
        </>
      )}
    </Link>
  );
}
