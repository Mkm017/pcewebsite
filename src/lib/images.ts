/**
 * Image catalogue: the only place image URLs live.
 *
 * Local PCE photos and assets live in /public/images. Programme and facility photos still
 * point to the sister PIET website (poornimainstitute.edu.in) until PCE versions are ready;
 * swap a path here and nothing else in the codebase changes. Remove the matching hosts from
 * `images.remotePatterns` in next.config.ts once no remote URL is left.
 */
const piet = (path: string) => `https://www.poornimainstitute.edu.in/images/${path}`;

export const images = {
  brand: {
    naac: "/images/brand/naac-a-plus.png",
  },
  /** Hero slides, pre-cropped to exactly 1920×1080 (16:9) so the full-width carousel shows them uncropped. */
  hero: {
    gate: "/images/hero/gate.jpg",
    plaza: "/images/hero/plaza.jpg",
    lawn: "/images/hero/lawn.jpg",
  },
  campus: {
    gate: "/images/campus/gate.jpg",
    plaza: "/images/campus/plaza.webp",
    lawn: "/images/campus/lawn.jpg",
  },
  about: {
    attributesWheel: "/images/about/attributes-wheel.png",
  },
  /** Portraits of the college's officers, about 220 x 250 px: show them small. */
  people: {
    principal: "/images/people/principal.jpg",
    vicePrincipal: "/images/people/vice-principal.jpg",
    iqacCoordinator: "/images/people/iqac-coordinator.jpg",
    chiefProctor: "/images/people/chief-proctor.jpg",
    controllerOfExamination: "/images/people/controller-of-examination.jpg",
  },
  // TEMPORARY (PIET): replace with PCE photos.
  facilities: {
    labs: piet("fc/Labs.jpg"),
    events: piet("fc/Events.jpg"),
    sports: piet("fc/Sports.jpg"),
    technicalEvents: piet("fc/Technovation.jpg"),
    workshops: piet("fc/Workshops.jpg"),
  },
  // TEMPORARY (PIET): most source files are ~300px wide and look soft in cards; replace first.
  programs: {
    cse: piet("programs/cse.jpg"),
    cseAi: piet("programs/CS(AI).jpg"),
    cseDataScience: piet("programs/csds.jpg"),
    aiDataScience: piet("programs/cs%20&%20tech.jpg"),
    iot: piet("programs/IoT.jpg"),
    electronics: piet("programs/electronics.jpg"),
    electrical: piet("programs/electrical.jpg"),
    machineLearning: piet("programs/mach-learn.jpg"),
  },
} as const;

/** Recruiter logos, sliced from the PCE "top recruiters" sheet. */
export const recruiterLogo = (slug: string) => `/images/recruiters/${slug}.png`;
