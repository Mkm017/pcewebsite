import type { SocialLink } from "@/types/content";

/**
 * Institution-wide facts used across the layout (header, footer, contact, SEO).
 * Phone, WhatsApp, email, REAP code and social links are the ones published on poornima.org.
 * TODO: confirm them with the college office before launch.
 */
export const siteConfig = {
  name: "Poornima College of Engineering",
  shortName: "PCE",
  tagline: "An autonomous institution approved by RTU, AICTE and UGC, accredited NAAC A+",
  description:
    "Poornima College of Engineering, Jaipur — an autonomous, NAAC A+ accredited engineering college offering B.Tech and M.Tech programmes with strong industry connect and placements.",
  url: "https://www.poornima.org",
  established: 2000,
  /** Rajasthan engineering admissions (REAP) code applicants enter to choose PCE. */
  reapCode: "1023",
  contact: {
    phone: "+91-9928555222",
    whatsapp: "+91-9928666222",
    email: "info@poornima.org",
    admissionsEmail: "admissions@poornima.org",
    address: "ISI-6, RIICO Institutional Area, Sitapura, Jaipur, Rajasthan 302022",
    hours: ["Monday – Saturday: 9:00 AM – 5:00 PM", "Sunday: Closed"],
    /** Google Maps listing for PCE (ISI-6, RIICO Institutional Area), not PIET next door. */
    coordinates: { lat: 26.765574, lng: 75.853643 },
    /** "!5e1" in the link is satellite view; "!5e0" is the road map. */
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d700!2d75.853643!3d26.765574!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396c1c7f8fffffff%3A0x7ee5a5f5b127bb8d!2sPoornima%20College%20of%20Engineering!5e1!3m2!1sen!2sin!4v1765400000000!5m2!1sen!2sin",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Poornima%20College%20of%20Engineering&destination_place_id=ChIJ____j38cbDkRjbsnsfWl5X4",
  },
  social: [
    { platform: "facebook", href: "https://www.facebook.com/Poornima.College.Engineering" },
    { platform: "x", href: "https://x.com/poornimacollege" },
    { platform: "instagram", href: "https://www.instagram.com/poornimacollege" },
    { platform: "linkedin", href: "https://www.linkedin.com/school/poornima-college-of-engineering-jaipur" },
    { platform: "youtube", href: "https://www.youtube.com/@poornimauniversitytv" },
  ] satisfies SocialLink[],
  brand: {
    emblem: "/images/brand/pce-emblem.png",
    wordmark: "/images/brand/pce-wordmark.png",
    /** Full logo with the "An autonomous institution…" line; the white one is for dark backgrounds. */
    logo: "/images/brand/pce-logo-full.png",
    logoWhite: "/images/brand/pce-logo-full-white.png",
  },
} as const;
