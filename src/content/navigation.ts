import type { LinkGroup, NavItem, NavLink } from "@/types/content";

export const utilityLinks: NavLink[] = [
  { label: "AICTE Scholarships", href: "https://www.aicte.gov.in/schemes/students-development-schemes", external: true },
  { label: "Autonomous Institute", href: "/about#accreditation" },
  { label: "Alumni", href: "/about#alumni" },
  { label: "Gallery", href: "/#facilities" },
  { label: "Admissions", href: "/admissions" },
  { label: "Contact", href: "/contact" },
];

export const mainNav: NavItem[] = [
  { label: "Home", href: "/", icon: "home" },
  {
    label: "About",
    href: "/about",
    icon: "info",
    children: [
      { label: "Overview", href: "/about" },
      { label: "Vision & Mission", href: "/about#vision" },
      { label: "Leadership", href: "/about#leadership" },
      { label: "Accreditation", href: "/about#accreditation" },
    ],
  },
  {
    label: "Academics",
    href: "/academics",
    icon: "book",
    children: [
      { label: "All Programmes", href: "/academics" },
      { label: "Undergraduate (B.Tech)", href: "/academics#ug" },
      { label: "Postgraduate (M.Tech)", href: "/academics#pg" },
    ],
  },
  {
    label: "Admissions",
    href: "/admissions",
    icon: "graduation",
    children: [
      { label: "Admission Process", href: "/admissions#process" },
      { label: "Eligibility", href: "/admissions#eligibility" },
      { label: "Enquire Now", href: "/contact" },
    ],
  },
  { label: "Placements", href: "/#placements", icon: "briefcase" },
  { label: "Campus Life", href: "/#facilities", icon: "building" },
  { label: "Contact", href: "/contact", icon: "phone" },
];

export const footerLinkGroups: LinkGroup[] = [
  {
    title: "Quick Links",
    links: [
      { label: "About PCE", href: "/about" },
      { label: "Admissions", href: "/admissions" },
      { label: "Placements", href: "/#placements" },
      { label: "Campus Facilities", href: "/#facilities" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Departments",
    links: [
      { label: "Computer Science & Engineering", href: "/academics/computer-science-engineering" },
      { label: "Artificial Intelligence & Data Science", href: "/academics/artificial-intelligence-data-science" },
      { label: "Electronics & Communication", href: "/academics/electronics-communication-engineering" },
      { label: "Electrical Engineering", href: "/academics/electrical-engineering" },
      { label: "Mechanical Engineering", href: "/academics/mechanical-engineering" },
      { label: "Civil Engineering", href: "/academics/civil-engineering" },
    ],
  },
  {
    title: "Compliance & Policies",
    links: [
      { label: "Accreditation", href: "/about#accreditation" },
      { label: "Admission Eligibility", href: "/admissions#eligibility" },
      { label: "Grievance Cell", href: "/contact" },
      { label: "Anti-Ragging", href: "/contact" },
    ],
  },
];

export const legalLinks: NavLink[] = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Use", href: "#" },
];
