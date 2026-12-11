/**
 * About page content.
 * TODO: confirm leadership names and messages with the college office.
 */
import type { Feature, Leader } from "@/types/content";

/** The eight graduate attributes from the Poornima Group "Our attributes" wheel. */
export const attributes = {
  title: "What a PCE graduate leaves with",
  paragraphs: [
    "Every activity on campus feeds one or more of eight attributes. Seminars and paper presentations build communication; live projects and summer training build teamwork; expert talks and industrial visits build global awareness.",
    "The wheel shows which activities feed which attribute.",
  ],
  list: [
    "Problem solving",
    "Information literacy",
    "Global awareness",
    "Sustainability",
    "Ethical behaviour",
    "Discipline",
    "Work practice and teamwork",
    "Communication and personal skills",
  ],
};

export const vision =
  "To be a centre of excellence in technical education that nurtures innovative, ethical and globally competent engineers.";

export const mission: string[] = [
  "Deliver outcome-based education through an industry-aligned curriculum and experiential learning.",
  "Foster research, innovation and entrepreneurship among students and faculty.",
  "Build strong partnerships with industry, academia and society.",
  "Develop professionals with integrity, leadership and a commitment to lifelong learning.",
];

export const coreValues: Feature[] = [
  { title: "Excellence", description: "High standards in teaching, learning and research.", icon: "award" },
  { title: "Integrity", description: "Honesty, transparency and ethics in everything we do.", icon: "shield" },
  { title: "Innovation", description: "Curiosity and creativity that turn ideas into impact.", icon: "lightbulb" },
  { title: "Inclusivity", description: "A welcoming campus where every student can thrive.", icon: "users" },
];

export const leaders: Leader[] = [
  {
    name: "Chairperson",
    role: "Poornima Group",
    message:
      "Our goal is to create an ecosystem where students discover their potential and grow into responsible engineers and leaders.",
  },
  {
    name: "Director",
    role: "Poornima College of Engineering",
    message:
      "We combine academic rigour with practical exposure so our graduates are ready for industry, research and entrepreneurship.",
  },
  {
    name: "Principal",
    role: "Poornima College of Engineering",
    message:
      "Every student at PCE is mentored to excel academically while building the character and skills that last a lifetime.",
  },
];

export const accreditations: Feature[] = [
  { title: "NAAC A+", description: "Accredited by the National Assessment and Accreditation Council.", icon: "award" },
  { title: "Autonomous status", description: "Granted autonomy by UGC, enabling an industry-relevant curriculum.", icon: "landmark" },
  { title: "AICTE approved", description: "All programmes approved by the All India Council for Technical Education.", icon: "clipboard" },
  { title: "Affiliated to RTU", description: "Affiliated to Rajasthan Technical University, Kota.", icon: "graduation" },
];
