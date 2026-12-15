/**
 * Documents the college publishes: organogram, annual reports, recognitions and approvals.
 * Files live on Google Drive. To publish one, paste its share link into `drive`
 * (sharing must be "Anyone with the link"). Until then its buttons show as "coming soon".
 */
import type { DocumentGroup, DriveDocument, Milestone, OrgUnit, Stat } from "@/types/content";

export const organogram: DriveDocument = {
  title: "PCE organogram",
  drive: "https://drive.google.com/file/d/13GHnICCeVWWpu3tFCd8SYCGmM5uqMPEO/view",
  file: "PCE-ORGANORGRAM.pdf",
};

/** Text version of the organogram, grouped by function. The PDF above is the official chart. */
export const organisation: { leadership: OrgUnit[]; bodies: OrgUnit[]; units: OrgUnit[] } = {
  leadership: [
    { title: "Board of Governors", note: "BoG" },
    { title: "Office of the Director", note: "Director, Principal and Vice-Principal" },
  ],
  bodies: [
    { title: "Academic Council", note: "With Boards of Studies" },
    { title: "Finance Committee" },
    { title: "Examination Cell" },
    { title: "IQAC", note: "Internal Quality Assurance Cell" },
  ],
  units: [
    {
      title: "Academic departments",
      note: "Heads of department and programme coordinators",
      icon: "graduation",
      members: [
        "Dean, First Year",
        "Computer Engineering",
        "Advanced Computing",
        "Information Technology",
        "Electronics & Communication Engineering",
        "Electrical Engineering",
        "Mechanical Engineering",
        "Civil Engineering",
        "Department Advisory Boards",
      ],
    },
    {
      title: "Boards of Studies",
      note: "Under the Academic Council",
      icon: "book",
      members: [
        "Computer Science & Engineering",
        "Information Technology",
        "Electronics & Communication Engineering",
        "Electrical Engineering",
        "Mechanical Engineering",
        "Civil Engineering",
        "Humanities and Applied Sciences",
      ],
    },
    {
      title: "Registrar",
      note: "Administration and finance",
      icon: "building",
      members: [
        "Accounts & Payroll",
        "Procurement Cell",
        "Establishment & HR",
        "Transport Officer",
        "Maintenance: civil, electrical, computer, housekeeping",
        "Recreation",
      ],
    },
    {
      title: "Dean, Training & Placement",
      icon: "briefcase",
      members: ["Training", "Internship", "Placement"],
    },
    {
      title: "Dean, Student Welfare",
      icon: "users",
      members: [
        "Hostel Warden and Guest House",
        "Mess, Canteen & Provision Store",
        "Sports & Gym",
        "Student Council and Clubs",
        "SUPW Cell",
        "Infirmary & Ambulance",
        "Professional Society Chapters",
      ],
    },
    {
      title: "Proctor",
      note: "Discipline and safety",
      icon: "shield",
      members: ["Anti-Ragging", "Security Officer", "Student / Staff Grievance Redressal"],
    },
    {
      title: "Institutional bodies",
      icon: "landmark",
      members: [
        "Internal Complaints Committee (ICC)",
        "SC/ST/OBC Student / Staff Monitoring Cell",
        "Poornima College Alumni Society (PCAS)",
        "Poornima Innovation & Incubation Cell (PIIC)",
        "Intellectual Property Rights (IPR) Cell",
        "R&D Cell",
        "Centres of Excellence",
      ],
    },
    { title: "Dean, Admissions", icon: "clipboard" },
    { title: "Librarian", note: "Central Library", icon: "library" },
  ],
};

/** Newest first. The first report is shown in the page viewer. */
export const annualReports: (DriveDocument & { pages?: number })[] = [
  {
    title: "Annual Report 2025–26",
    year: "2025–26",
    pages: 11,
    drive: "https://drive.google.com/file/d/1FWD23Gt45WIAkNbHKagPFnX7GBT9KFPQ/view",
    file: "ANNUAL REPORT 25-26.pdf",
  },
];

/** Chapters of the latest report, in order. */
export const annualReportChapters = [
  "Institutional profile and governance",
  "Academic programmes and infrastructure",
  "Academic performance and student recognition",
  "Training, placements and corporate relations",
  "Research, innovation, patents and conferences",
  "Departmental highlights",
  "Student welfare, outreach and alumni",
];

/** Figures quoted in the 2025–26 report. */
export const annualReportHighlights: Stat[] = [
  { value: "2,690", label: "Students in 2025–26", icon: "users" },
  { value: "144", label: "Full-time faculty", icon: "graduation" },
  { value: "720", label: "Sanctioned intake", icon: "clipboard" },
  { value: "3.30", label: "NAAC CGPA, grade A+", icon: "award" },
  { value: "70", label: "ISO 9001 certified labs", icon: "flask" },
  { value: "52,585", label: "Books in the library", icon: "library" },
  { value: "5.73 acres", label: "Green campus", icon: "globe" },
  { value: "184 kW", label: "Rooftop solar plant", icon: "zap" },
];

const doc = (title: string, year: string | undefined, file: string): DriveDocument => ({ title, year, file });

/** First four-digit year in a label ("2024–25" → 2024, "10 July 2024" → 2024); undated sorts last. */
const yearOf = (doc: DriveDocument) => Number(doc.year?.match(/\d{4}/)?.[0] ?? 0);

/** Newest first; documents from the same year keep the order they are listed in. */
const newestFirst = (docs: DriveDocument[]) => [...docs].sort((a, b) => yearOf(b) - yearOf(a));

/**
 * Recognitions and approvals, one group per issuing body or theme. Order inside a group
 * does not matter: each group is sorted newest first.
 * `file` is the name of the scanned original, to match each entry with its Drive upload.
 */
const groups: DocumentGroup[] = [
  {
    id: "autonomy",
    title: "Autonomy and affiliation",
    description: "Autonomous status from UGC, and affiliation to Rajasthan Technical University, Kota.",
    icon: "landmark",
    documents: [
      doc("UGC letter conferring autonomous status", "10 July 2024", "SR3_UGC Autonomous Status Letter_10-07-2024.pdf"),
      doc("RTU affiliation", "2023–24", "SR3_RTU_Affiliation_2023-24.pdf"),
      doc("RTU affiliation", "2022–23", "SR3_RTU_Affiliation_2022-23.pdf"),
      // Also received as "SR3_RTU Affiliation_2021-22.pdf"; check both scans before linking.
      doc("RTU affiliation", "2021–22", "SR3_RTU_Affiliation_2021-22.pdf"),
      doc("RTU Quality Index Value (QIV)", "2023–24", "SR3_RTU-QIV_2023-24.pdf"),
      doc("RTU Quality Index Value (QIV)", "2022–23", "SR3_RTU_QIV_2022-23.pdf"),
      doc("RTU Quality Index Value (QIV)", "2021–22", "SR3_RTU_QIV_2021-22.pdf"),
    ],
  },
  {
    id: "aicte",
    title: "AICTE approvals",
    description: "Yearly approval of the college and its programmes by the All India Council for Technical Education.",
    icon: "clipboard",
    documents: [
      doc("AICTE approval", "2025–26", "SR3_AICTE Approval_2025-26.PDF"),
      doc("AICTE approval", "2024–25", "SR3_AICTE Approval_2024-25.PDF"),
      doc("AICTE approval", "2023–24", "SR3_AICTE Approval_2023-24.PDF"),
      doc("AICTE approval", "2022–23", "SR3_AICTE Approval_2022-23.PDF"),
      doc("AICTE approval", "2021–22", "SR3_AICTE Approval_2021-22.pdf"),
      doc("AICTE letter on NEP 2020", "2021", "SR3_NEP_AICTE_2021.pdf"),
    ],
  },
  {
    id: "accreditation",
    title: "Accreditation and rankings",
    description: "NAAC accreditation, QS I-GAUGE ratings and national engineering rankings.",
    icon: "award",
    documents: [
      doc("NAAC accreditation certificate and quality profile", "Valid until 3 January 2029", "SR3_NAAC Accreditation Certificate and Quality Profile.pdf"),
      doc("NAAC grade sheet: A+, CGPA 3.30", "Valid until 3 January 2029", "SR3_PCE_NAAC_Grade_Sheet.pdf"),
      doc("QS I-GAUGE Institution of Happiness", "2025–26", "SR3_IOH 2025-26.jpeg"),
      doc("QS I-GAUGE rating certificate", "2024", "SR3_QS I-Gauge Certificate_PCE 2024.pdf"),
      doc("Times Engineering Ranking", "2026", "SR3_Times Engg. Ranking_2026.pdf"),
      doc("Times Engineering Ranking", "2021", "SR3_Times Engg. Ranking_2021.pdf"),
    ],
  },
  {
    id: "innovation",
    title: "Innovation and research",
    description: "Innovation council, AICTE IDEA Lab, ISRO START, centres of excellence and virtual labs.",
    icon: "lightbulb",
    documents: [
      // Also received as "SR3_IDEA Lab_2025 Offer Letter_2025.pdf"; check both scans before linking.
      doc("AICTE IDEA Lab offer letter", "2025", "SR3_AICTE-IDEA Lab-Offer Letter_2025.pdf"),
      doc("AICTE IDEA Lab sanction letter", "2025", "SR3_AICTE-IDEA Lab-Sanction Letter_2025.pdf"),
      doc("AICTE IDEA Lab", "2025", "SR3_IDEA Lab_2025.pdf"),
      doc("Virtual Lab, IIT Bombay (NCID-446)", "2025", "SR3_Virtual Lab, IIT-Bombay_(NCID-446)_2025.pdf"),
      doc("ISRO START", "2024", "SR3_ISRO START_2024.pdf"),
      doc("Institution's Innovation Council (IIC)", "2023–24", "SR3_IIC_2023.24.pdf"),
      doc("Institution's Innovation Council (IIC)", "2022–23", "SR3_IIC_2022-23.pdf"),
      doc("Institution's Innovation Council (IIC)", "2021–22", "SR3_IIC_2021-22.pdf"),
      doc("Centre of Excellence in AI & Big Data", "2021", "SR3_COE_AI & Big Data_2021.pdf"),
    ],
  },
  {
    id: "industry",
    title: "Industry recognition",
    description: "Recognition from the companies that hire and train PCE students.",
    icon: "handshake",
    documents: [
      doc("TCS priority college accreditation process", undefined, "SR3_TCS Priority College Accreditation Process.pdf"),
      doc("TCS priority college accreditation: communication", undefined, "SR3_TCS Priority College Accreditation Process – Communication.pdf"),
      doc("VVDN Technologies Top Educator Award", "2022", "SR3_VVDN Technologies_Top Educator Award_2022.pdf"),
    ],
  },
  {
    id: "community",
    title: "Community service",
    description: "Appreciation for blood donation drives and social work by students and staff.",
    icon: "heartHandshake",
    documents: [
      doc("Blood donation appreciation letter", "2025", "SR3_Blood Donation Appreciation Letter_2025.pdf"),
      doc("Blood donation appreciation letter", "2024–25", "SR3_Blood Donation Appreciation Letter_2024-25.pdf"),
      doc("Blood donation appreciation letter", "2024", "SR3_Blood Donation Appreciation Letter_2024.pdf"),
      doc("Blood donation appreciation letter", "2023–24", "SR3_Blood Donation Appreciation Letter_2023-24.pdf"),
      doc("Blood donation appreciation letter", "2023", "SR3_Blood Donation Appreciation Letter_2023.pdf"),
      doc("Blood donation appreciation letter", "2022", "SR3_Blood Donation Appreciation Letter_2022.pdf"),
      doc("Blood donation appreciation letter", "2021", "SR3_Blood Donation Appreciation Letter_2021.pdf"),
      doc("Appreciation letter from Suman Blood Bank", undefined, "SR3_Appreciation Letter from Suman Blood Bank.pdf"),
      doc("Appreciation certificates from SDMH", undefined, "SR3_Appreciation Certificates from SDMH.pdf"),
      doc("Jay Education and Social Welfare Foundation (JESWF)", "2025", "SR3_JESWF 2025.pdf"),
      doc("Jay Education and Social Welfare Foundation (JESWF)", "2024", "SR3_JESWF 2024.pdf"),
      doc("Jay Education and Social Welfare Foundation (JESWF)", "2023", "SR3_JESWF 2023.pdf"),
      doc("Jay Education and Social Welfare Foundation (JESWF)", "2022", "SR3_JESWF 2022.pdf"),
      doc("Jay Education and Social Welfare Foundation (JESWF)", "2021", "SR3_JESWF 2021.pdf"),
      doc("Manav Seva Trust certificate", "2024", "SR3_Manav Seva Trust-2024.pdf"),
      doc("Manav Seva Trust certificate", "2022", "SR3_Manav Seva Trust-2022.pdf"),
      doc("Manav Seva Trust certificate", "2021", "SR3_Manav Seva Trust-2021.pdf"),
    ],
  },
  {
    id: "campus",
    title: "Environment and campus",
    description: "Certificates for responsible e-waste disposal, and the LEO1 smart ID and payments card used on campus.",
    icon: "globe",
    documents: [
      doc("E-waste certificate", "2025", "SR3_E-waste Certificate_2025.pdf"),
      doc("E-waste disposal certificate", "2024", "SR3_Certificate - E Waste Disposal_2024.pdf"),
      doc("LEO1 smart campus ID card", "2024", "SR3_Certificate_LEO1 Card_2024.pdf"),
    ],
  },
];

export const recognitionGroups: DocumentGroup[] = groups.map((group) => ({ ...group, documents: newestFirst(group.documents) }));

/** Recognition milestones, oldest first. Facts are taken from the documents above and the 2025–26 annual report. */
export const recognitionMilestones: Milestone[] = [
  {
    year: "2000",
    events: [
      {
        title: "College founded",
        description: "Poornima College of Engineering opens in Sitapura, Jaipur, under the Shanti Education Society.",
      },
    ],
  },
  {
    year: "2009",
    events: [
      {
        title: "First NBA accreditation",
        description: "Electronics & Communication and Electrical Engineering are accredited by the National Board of Accreditation.",
      },
    ],
  },
  {
    year: "2021",
    events: [
      {
        title: "B.Tech in a regional language",
        description: "First institute in Rajasthan to offer a B.Tech in a regional language, under NEP 2020.",
        href: "#aicte",
      },
      {
        title: "Centre of Excellence in AI & Big Data",
        description: "A dedicated centre for work in artificial intelligence and big data.",
        href: "#innovation",
      },
      {
        title: "Institution's Innovation Council",
        description: "The college's innovation council is recognised by the Ministry of Education's Innovation Cell.",
        href: "#innovation",
      },
      { title: "Times Engineering Ranking", description: "Ranked in the Times engineering survey.", href: "#accreditation" },
    ],
  },
  {
    year: "2022",
    events: [
      {
        title: "Top Educator Award",
        description: "Receives the Top Educator Award from VVDN Technologies.",
        href: "#industry",
      },
    ],
  },
  {
    year: "2024",
    events: [
      {
        title: "Autonomous status",
        description: "UGC and RTU confer autonomy for ten years, from 2024–25 to 2033–34.",
        href: "#autonomy",
      },
      {
        title: "NAAC A+",
        description: "Accredited with grade A+ and a CGPA of 3.30, valid until January 2029.",
        href: "#accreditation",
      },
      {
        title: "QS I-GAUGE Diamond rating",
        description: "Rated Diamond by QS I-GAUGE for 2024 to 2026.",
        href: "#accreditation",
      },
      { title: "ISRO START", description: "Takes part in ISRO's START programme in space science and technology.", href: "#innovation" },
    ],
  },
  {
    year: "2025",
    events: [
      {
        title: "AICTE IDEA Lab",
        description: "AICTE sanctions an IDEA Lab for hands-on prototyping on campus.",
        href: "#innovation",
      },
      {
        title: "QS I-GAUGE Institution of Happiness",
        description: "Recognised for student well-being for 2025–26.",
        href: "#accreditation",
      },
      {
        title: "Virtual Lab, IIT Bombay",
        description: "Becomes a Virtual Lab nodal centre (NCID-446) of IIT Bombay.",
        href: "#innovation",
      },
      {
        title: "Autonomous curriculum begins",
        description: "The college's own autonomous academic system takes effect from the 2025–26 session.",
        href: "#autonomy",
      },
    ],
  },
  {
    year: "2026",
    events: [{ title: "Times Engineering Ranking", description: "Ranked again in the Times engineering survey.", href: "#accreditation" }],
  },
];
