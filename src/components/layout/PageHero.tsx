import Image from "next/image";
import { images } from "@/lib/images";
import type { NavLink } from "@/types/content";
import { PageBar, type PageSection } from "./PageBar";

interface PageHeroProps {
  title: string;
  description?: string;
  /** Trail after "Home"; the last entry is the current page. */
  breadcrumbs: NavLink[];
  /** In-page sections shown as jump links in the page bar. */
  sections?: PageSection[];
  image?: string;
  imageAlt?: string;
}

/**
 * Top of every inner page: the sticky page bar (breadcrumb + sections), then a split banner.
 * The title sits on solid indigo next to the photo, never on top of it, so it is always legible.
 */
export function PageHero({ title, description, breadcrumbs, sections, image = images.campus.gate, imageAlt = "" }: PageHeroProps) {
  return (
    <>
      <PageBar breadcrumbs={breadcrumbs} sections={sections} />
      <section className="grid overflow-hidden bg-primary-dark bg-dots text-white lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div className="relative aspect-[16/7] lg:order-2 lg:aspect-auto">
          {/* Red strip showing along the photo's slanted edge. */}
          <div aria-hidden="true" className="absolute inset-0 hidden -translate-x-2.5 bg-brand-red clip-slant lg:block" />
          <div className="absolute inset-0 bg-primary lg:clip-slant">
            <Image src={image} alt={imageAlt} fill priority sizes="(min-width: 1024px) 46vw, 100vw" className="object-cover" />
          </div>
        </div>
        <div className="flex flex-col justify-center px-4 py-10 sm:px-6 lg:min-h-80 lg:py-14 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-12">
          <span aria-hidden="true" className="mb-5 block h-1 w-10 bg-brand-red" />
          <h1 className="max-w-2xl text-3xl font-bold leading-[1.15] sm:text-4xl lg:text-[2.75rem]">{title}</h1>
          {description && <p className="mt-4 max-w-xl text-base leading-relaxed text-white/80 md:text-lg">{description}</p>}
        </div>
      </section>
    </>
  );
}
