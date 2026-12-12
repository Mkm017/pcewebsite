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
      { label: "Sponsoring Body", href: "#" },
      { label: "Board of Governors", href: "#" },
      { label: "About PIET", href: "/about" },
      { label: "Organogram", href: "#" },
      { label: "Management Team", href: "/about#leadership" },
      { label: "Recognization & Approvals", href: "/about#accreditation" },
      { label: "Institutional Development Plan", href: "#" },
      { label: "Institutional OutReach Plan", href: "#" },
      { label: "Annual Report", href: "#" },
    ],
  },
  {
    label: "Administration",
    href: "#",
    children: [
      { label: "Principal", href: "#" },
      { label: "Registrar/Ombudsperson", href: "#" },
      { label: "Controller of Examination", href: "#" },
      { label: "Internal Complaints Committee", href: "#" },
      { label: "Submit Complaint", href: "#" },
      { label: "Cells & Committees", href: "#" },
      { label: "New Education Policy 2020", href: "#" },
      { label: "Process of OBE", href: "#" },
      { label: "Rules & Regulation", href: "#" },
      { label: "Teaching Learning Process", href: "#" },
    ],
  },
  {
    label: "Academics",
    href: "/academics",
    icon: "book",
    children: [
      { label: "Academic Calendar", href: "#" },
      { label: "Departement of Applied Sciences", href: "#" },
      { label: "Departement of AI & DS", href: "/academics/artificial-intelligence-data-science" },
      { label: "Departement of Computer Engg.", href: "/academics/computer-science-engineering" },
      { label: "Departement of Internet of Things", href: "#" },
      { label: "Academic Collaborations", href: "#" },
    ],
  },
  {
    label: "Research",
    href: "#",
    children: [
      { label: "R&D Cell", href: "#" },
      { label: "Poornima Business Incubation Center(PBIC)", href: "#" },
      { label: "AICTE IDEA Lab", href: "#" },
      { label: "Conference", href: "#" },
      { label: "Fundings", href: "#" },
      { label: "Publications", href: "#" },
    ],
  },
  {
    label: "Accreditation",
    href: "/about#accreditation",
    children: [
      { label: "AISHE", href: "#" },
      { label: "ISO Certificate", href: "#" },
      { label: "NAAC Grade 'A'", href: "#" },
      { label: "NBA", href: "#" },
      { label: "NIRF", href: "#" },
      { label: "QS I-Gauge", href: "#" },
      { label: "QIV Ranking", href: "#" },
      { label: "Times Ranking", href: "#" },
      { label: "Fire & Food Safety Certificates", href: "#" },
    ],
  },
  {
    label: "Chapters",
    href: "#",
    children: [
      { label: "PCE-IEEE Chapter", href: "#" },
      { label: "PCE-ACM Chapter", href: "#" },
      { label: "PCE-IETE Chapter", href: "#" },
      { label: "PCE-ISTE Chapter", href: "#" },
      { label: "Student Council", href: "#" },
      { label: "Electoral Literacy Forum", href: "#" },
    ],
  },
  {
    label: "Innovation",
    href: "#",
    children: [
      { label: "IIC", href: "#" },
      { label: "IPR Cell", href: "#" },
      { label: "Industry Institute Interaction", href: "#" },
      { label: "Hackathons", href: "#" },
    ],
  },
  { label: "Admission & Fees", href: "/admissions", icon: "graduation" },
  {
    label: "Student Life",
    href: "/#facilities",
    icon: "building",
    children: [
      { label: "Sports Zone", href: "#" },
      { label: "NSS Unit", href: "#" },
      { label: "Red Ribbon Club", href: "#" },
      { label: "SEDG Cell", href: "#" },
      { label: "Hostel Life", href: "#" },
      { label: "Placements", href: "/#placements" },
      { label: "Grievance Cell/Anti Ragging", href: "#" },
      { label: "Health Care", href: "#" },
      { label: "Equal Rights", href: "#" },
      { label: "Disabled Friendly Campus", href: "#" },
      { label: "Annual Events", href: "#" },
      { label: "Campus Facilities", href: "/#facilities" },
    ],
  },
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
