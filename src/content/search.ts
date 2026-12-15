/**
 * Site search index, built at build time from the same content the pages render,
 * so a new programme or section becomes searchable without extra work.
 * Swap this for a hosted search (Algolia, Pagefind, a MongoDB text index) when content grows.
 */
import { accreditations } from "@/content/about";
import { eligibility } from "@/content/admissions";
import { facilities } from "@/content/home";
import { programs } from "@/content/programs";
import type { SearchEntry } from "@/types/content";

const pages: SearchEntry[] = [
  { title: "Home", description: "Poornima College of Engineering homepage", href: "/", category: "Pages", keywords: ["pce", "poornima"] },
  {
    title: "About PCE",
    description: "History, vision, leadership and accreditation of the college",
    href: "/about",
    category: "Pages",
    keywords: ["history", "established", "2000", "college"],
  },
  { title: "Vision and mission", description: "What PCE aims to be and how", href: "/about#vision", category: "About", keywords: ["goals", "values"] },
  {
    title: "Graduate attributes",
    description: "Eight attributes every PCE graduate develops",
    href: "/about#attributes",
    category: "About",
    keywords: ["skills", "wheel", "outcomes"],
  },
  { title: "Leadership", description: "Messages from the chairperson, director and principal", href: "/about#leadership", category: "About", keywords: ["principal", "director", "chairperson", "management"] },
  {
    title: "Accreditation and recognition",
    description: "NAAC A+, autonomous status, AICTE approval, RTU affiliation",
    href: "/about#accreditation",
    category: "About",
    keywords: accreditations.map((item) => item.title),
  },
  { title: "Academic programmes", description: "All B.Tech and M.Tech programmes", href: "/academics", category: "Pages", keywords: ["courses", "branches", "departments", "degree"] },
  { title: "B.Tech programmes", description: "Four-year undergraduate engineering degrees", href: "/academics#ug", category: "Academics", keywords: ["undergraduate", "ug", "btech", "be"] },
  { title: "M.Tech programmes", description: "Two-year postgraduate engineering degrees", href: "/academics#pg", category: "Academics", keywords: ["postgraduate", "pg", "mtech", "masters"] },
  {
    title: "Admissions",
    description: "How to apply, eligibility and documents for 2027–28",
    href: "/admissions",
    category: "Pages",
    keywords: ["apply", "application", "admission", "reap", "counselling", "fees", "seat"],
  },
  { title: "How to apply", description: "Four steps from enquiry to a confirmed seat", href: "/admissions#process", category: "Admissions", keywords: ["process", "steps", "procedure"] },
  {
    title: "Eligibility",
    description: "Who can apply for B.Tech, lateral entry and M.Tech",
    href: "/admissions#eligibility",
    category: "Admissions",
    keywords: ["criteria", "jee", "gate", "12th", "diploma", ...eligibility.map((item) => item.title)],
  },
  { title: "Documents to bring", description: "Mark sheets, certificates and IDs needed at admission", href: "/admissions#documents", category: "Admissions", keywords: ["documents", "certificates", "marksheet", "aadhaar"] },
  {
    title: "Placements",
    description: "Recruiting companies and placement figures",
    href: "/#placements",
    category: "Pages",
    keywords: ["jobs", "recruiters", "companies", "package", "salary", "lpa", "career", "training"],
  },
  {
    title: "Campus life",
    description: "Labs, sports, events and workshops",
    href: "/#facilities",
    category: "Pages",
    keywords: ["facilities", "campus", "hostel", "transport", "clubs", ...facilities.map((item) => item.title)],
  },
  {
    title: "Contact admissions",
    description: "Phone, email, office hours and enquiry form",
    href: "/contact",
    category: "Pages",
    keywords: ["phone", "email", "call", "enquiry", "query", "help", "fees", "hostel"],
  },
  {
    title: "Organogram",
    description: "How the college is governed: Board of Governors, Director's office, bodies and cells",
    href: "/about/organogram",
    category: "About",
    keywords: ["organisation chart", "structure", "governance", "board of governors", "registrar", "dean", "hod", "iqac"],
  },
  {
    title: "Recognitions and approvals",
    description: "UGC autonomy, AICTE approvals, RTU affiliation, NAAC, rankings and certificates",
    href: "/about/recognitions",
    category: "About",
    keywords: ["aicte", "ugc", "rtu", "affiliation", "approval", "naac", "qs i-gauge", "iic", "idea lab", "certificate", "autonomous"],
  },
  {
    title: "Annual report",
    description: "The college's annual report, to read online or download",
    href: "/about/annual-report",
    category: "About",
    keywords: ["report", "2025-26", "achievements", "results", "pdf"],
  },
  { title: "Map and directions", description: "Find the campus in Sitapura, Jaipur", href: "/contact#map", category: "Contact", keywords: ["address", "location", "route", "sitapura", "jaipur", "riico"] },
];

const programmeEntries: SearchEntry[] = programs.map((program) => ({
  title: program.name,
  description: `${program.degree}, ${program.duration.toLowerCase()}. ${program.summary}`,
  href: `/academics/${program.slug}`,
  category: "Programmes",
  keywords: [program.degree, ...program.highlights, ...program.careers],
}));

export const searchIndex: SearchEntry[] = [...programmeEntries, ...pages];

/** Common searches offered before the visitor types anything. */
export const popularSearches: SearchEntry[] = pages.filter((entry) =>
  ["/admissions", "/academics", "/#placements", "/contact#map"].includes(entry.href),
);
