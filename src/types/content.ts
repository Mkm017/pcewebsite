/**
 * Content models. Everything here is plain, serialisable data (icons are referenced
 * by name, not by component) so the same shapes can later be served from MongoDB
 * or a headless CMS without touching the UI components.
 */
import type { IconName } from "@/components/ui/Icon";

export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface NavItem extends NavLink {
  icon?: IconName;
  children?: NavLink[];
}

export interface LinkGroup {
  title: string;
  links: NavLink[];
}

export interface Stat {
  value: string;
  label: string;
  icon?: IconName;
}

export interface Feature {
  title: string;
  description: string;
  icon: IconName;
  href?: string;
}

export interface Slide {
  image: string;
  alt: string;
  /** Short visible caption naming the place, e.g. "Main gate, Sitapura". */
  caption?: string;
  /** CSS object-position keeping the subject in frame when the photo is cropped, e.g. "50% 60%". */
  focus?: string;
}

export interface Announcement {
  text: string;
  href?: string;
  /** ISO date (YYYY-MM-DD) shown as a date chip in the updates panel. */
  date?: string;
}

export interface MediaItem {
  title: string;
  description: string;
  image: string;
  href?: string;
}

export interface Recruiter {
  name: string;
  logo?: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  meta: string;
}

export type ProgramLevel = "UG" | "PG";

export interface Program {
  slug: string;
  name: string;
  level: ProgramLevel;
  degree: string;
  duration: string;
  summary: string;
  image: string;
  highlights: string[];
  careers: string[];
}

export interface Leader {
  name: string;
  role: string;
  message: string;
}

export interface Step {
  title: string;
  description: string;
}

export interface SocialLink {
  platform: "facebook" | "instagram" | "linkedin" | "youtube" | "x";
  href: string;
}

/** One searchable destination: a page, a section of a page, or a programme. */
export interface SearchEntry {
  title: string;
  description: string;
  href: string;
  /** Group heading in the results list, e.g. "Programmes". */
  category: string;
  /** Extra words people might type that don't appear in the title or description. */
  keywords?: string[];
}
