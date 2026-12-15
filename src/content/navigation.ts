import type { LinkGroup, NavItem, NavLink } from "@/types/content";

export const utilityLinks: NavLink[] = [
  { label: "AICTE Scholarships", href: "https://www.aicte.gov.in/schemes/students-development-schemes", external: true },
  { label: "Autonomous Institute", href: "/about#accreditation" },
  { label: "Alumni", href: "/about#alumni" },
  { label: "Gallery", href: "/#facilities" },
  { label: "Admissions", href: "/admissions" },
  { label: "Contact", href: "/contact" },
];

/**
 * Main menu. To add a link, add a line to `children`; `group` puts it under that heading in the
 * dropdown and `hint` explains a short form. Both are optional.
 */
export const mainNav: NavItem[] = [
  { label: "Home", href: "/", icon: "home" },
  {
    label: "About",
    summary: "Who runs the college, its approvals and its reports",
    href: "/about",
    icon: "info",
    children: [
      { label: "Sponsoring Body", href: "/about/sponsoring-body", group: "Governance" },
      { label: "Board of Governors", href: "/about/board-of-governors", group: "Governance" },
      { label: "About PCE", href: "/about/about-pce", group: "The college" },
      { label: "Organogram", href: "/about/organogram", group: "Governance", hint: "Organisation chart" },
      { label: "Management Team", href: "/about/management-team", group: "Governance" },
      { label: "Recognitions & Approvals", href: "/about/recognitions", group: "The college" },
      { label: "Annual Report", href: "/about/annual-report", group: "Reports" },
    ],
  },
  {
    label: "Administration",
    summary: "Offices, committees and college policies",
    href: "/administration",
    children: [
      { label: "Principal", href: "/administration/principal", group: "Offices" },
      { label: "Vice Principal", href: "/administration/vice-principal", group: "Offices" },
      { label: "IQAC Coordinator", href: "/administration/iqac-coordinator", group: "Offices", hint: "Internal Quality Assurance Cell" },
      { label: "Registrar", href: "/administration/registrar", group: "Offices" },
      { label: "Chief Proctor", href: "/administration/chief-proctor", group: "Offices" },
      { label: "Controller of Examination", href: "/administration/controller-of-examination", group: "Offices" },
      { label: "Internal Complaints Committee", href: "#", group: "Committees and complaints" },
      { label: "Grievance Redressal Form", href: "#", group: "Committees and complaints" },
      { label: "Cells & Committees", href: "#", group: "Committees and complaints" },
      { label: "NEP 2020", href: "/administration/nep-2020", group: "Policies and process", hint: "National Education Policy" },
      { label: "OBE", href: "/administration/obe", group: "Policies and process", hint: "Outcome-based education" },
      { label: "Rules and Regulations", href: "#", group: "Policies and process" },
      { label: "Teaching Learning Process", href: "#", group: "Policies and process" },
    ],
  },
  {
    label: "Academics",
    summary: "Departments, calendar and partner institutions",
    href: "/academics",
    icon: "book",
    children: [
      { label: "Academic Calendar", href: "#", group: "Calendar and partners" },
      { label: "Departement of Applied Sciences", href: "#", group: "Departments" },
      { label: "Departement of AI & DS", href: "/academics/artificial-intelligence-data-science", group: "Departments", hint: "Artificial intelligence and data science" },
      { label: "Departement of Computer Engg.", href: "/academics/computer-science-engineering", group: "Departments" },
      { label: "Departement of Internet of Things", href: "#", group: "Departments" },
      { label: "Academic Collaborations", href: "#", group: "Calendar and partners" },
    ],
  },
  {
    label: "Research",
    summary: "Research centres, funding and published work",
    href: "#",
    children: [
      { label: "R&D Cell", href: "#", group: "Centres and labs", hint: "Research and development" },
      { label: "Poornima Business Incubation Center(PBIC)", href: "#", group: "Centres and labs" },
      { label: "AICTE IDEA Lab", href: "#", group: "Centres and labs", hint: "Idea development, evaluation and application" },
      { label: "Conference", href: "#", group: "Research work" },
      { label: "Fundings", href: "#", group: "Research work" },
      { label: "Publications", href: "#", group: "Research work" },
    ],
  },
  {
    label: "Accreditation",
    summary: "Approvals, rankings and certificates",
    href: "/about#accreditation",
    children: [
      { label: "ISO Certificate", href: "#", group: "Accreditation" },
      { label: "NAAC Grade 'A'", href: "#", group: "Accreditation", hint: "National Assessment and Accreditation Council" },
      { label: "NBA", href: "#", group: "Accreditation", hint: "National Board of Accreditation" },
      { label: "NIRF", href: "#", group: "Rankings", hint: "National Institutional Ranking Framework" },
      { label: "QS I-Gauge", href: "#", group: "Rankings", hint: "Rating for Indian colleges" },
      { label: "QIV Ranking", href: "#", group: "Rankings", hint: "RTU Quality Index Value" },
      { label: "Times Ranking", href: "#", group: "Rankings" },
      { label: "AISHE", href: "#", group: "Surveys and safety", hint: "All India Survey on Higher Education" },
      { label: "Fire & Food Safety Certificates", href: "#", group: "Surveys and safety" },
    ],
  },
  {
    label: "Chapters",
    summary: "Student chapters and student bodies at PCE",
    href: "#",
    children: [
      { label: "PCE-IEEE Chapter", href: "#", group: "Professional societies", hint: "Electrical and electronics engineers" },
      { label: "PCE-ACM Chapter", href: "#", group: "Professional societies", hint: "Computing" },
      { label: "PCE-IETE Chapter", href: "#", group: "Professional societies", hint: "Electronics and telecom engineers" },
      { label: "PCE-ISTE Chapter", href: "#", group: "Professional societies", hint: "Technical education" },
      { label: "Student Council", href: "#", group: "Student bodies" },
      { label: "Electoral Literacy Forum", href: "#", group: "Student bodies" },
    ],
  },
  {
    label: "Innovation",
    summary: "Ideas, patents and work with industry",
    href: "#",
    children: [
      { label: "IIC", href: "#", hint: "Institution's Innovation Council" },
      { label: "IPR Cell", href: "#", hint: "Intellectual property rights" },
      { label: "Industry Institute Interaction", href: "#" },
      { label: "Hackathons", href: "#" },
    ],
  },
  { label: "Admission & Fees", href: "/admissions", icon: "graduation" },
  {
    label: "Student Life",
    summary: "Clubs, support services and campus facilities",
    href: "/#facilities",
    icon: "building",
    children: [
      { label: "Sports Zone", href: "#", group: "Clubs and activities" },
      { label: "NSS Unit", href: "#", group: "Clubs and activities", hint: "National Service Scheme" },
      { label: "Red Ribbon Club", href: "#", group: "Clubs and activities", hint: "Health and HIV awareness" },
      { label: "SEDG Cell", href: "#", group: "Support and safety", hint: "Socio-economically disadvantaged groups" },
      { label: "Hostel Life", href: "#", group: "On campus" },
      { label: "Placements", href: "/#placements", group: "On campus" },
      { label: "Grievance Cell/Anti Ragging", href: "#", group: "Support and safety" },
      { label: "Health Care", href: "#", group: "Support and safety" },
      { label: "Equal Rights", href: "#", group: "Support and safety" },
      { label: "Disabled Friendly Campus", href: "#", group: "Support and safety" },
      { label: "Annual Events", href: "#", group: "Clubs and activities" },
      { label: "Campus Facilities", href: "/#facilities", group: "On campus" },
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
