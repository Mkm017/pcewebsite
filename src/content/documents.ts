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

const driveFile = (id: string) => `https://drive.google.com/file/d/${id}/view`;

/** `file` is the name of the scanned original; `id` is its Google Drive file id. */
const doc = (title: string, year: string | undefined, file: string, id: string): DriveDocument => ({
  title,
  year,
  file,
  drive: driveFile(id),
});

/** First four-digit year in a label ("2024–25" → 2024, "10 July 2024" → 2024); undated sorts last. */
const yearOf = (doc: DriveDocument) => Number(doc.year?.match(/\d{4}/)?.[0] ?? 0);

/** Newest first; documents from the same year keep the order they are listed in. */
const newestFirst = (docs: DriveDocument[]) => [...docs].sort((a, b) => yearOf(b) - yearOf(a));

/**
 * Recognitions and approvals, one group per issuing body or theme. Order inside a group
 * does not matter: each group is sorted newest first. Titles are in title case.
 */
const groups: DocumentGroup[] = [
  {
    id: "autonomy",
    title: "Autonomy and Affiliation",
    description: "Autonomous status from UGC, and affiliation to Rajasthan Technical University, Kota.",
    icon: "landmark",
    documents: [
      doc("UGC Letter Conferring Autonomous Status", "10 July 2024", "SR3_UGC Autonomous Status Letter_10-07-2024.pdf", "1E6AvdJVu2ZGbWO4_oi6GrN-khHzGYCJK"),
      doc("RTU Affiliation", "2023–24", "SR3_RTU_Affiliation_2023-24.pdf", "1EjcfMxfHuXXJBPRVYmWsMN-hY6ebOdVh"),
      doc("RTU Affiliation", "2022–23", "SR3_RTU_Affiliation_2022-23.pdf", "13BEp1mUpbdq7SWXP6hNOP99ZHUlhwP0M"),
      doc("RTU Affiliation", "2021–22", "SR3_RTU Affiliation_2021-22.pdf", "1HpIt49Ce_8zb33sn17P8OGGkeBbKguvC"),
      doc("RTU Quality Index Value (QIV)", "2023–24", "SR3_RTU-QIV_2023-24.pdf", "1B8j7kBU8VGgYFodqqyhMDLRSpjTY7WLS"),
      doc("RTU Quality Index Value (QIV)", "2022–23", "SR3_RTU_QIV_2022-23.pdf", "18Q0fX0FcwmNptr-qn9qjBgAu0HmXat0b"),
      doc("RTU Quality Index Value (QIV)", "2021–22", "SR3_RTU_QIV_2021-22.pdf", "17taRqlTKZEc_yurRYq4FrTCLOA_9zOrr"),
    ],
  },
  {
    id: "aicte",
    title: "AICTE Approvals",
    description: "Yearly approval of the college and its programmes by the All India Council for Technical Education.",
    icon: "clipboard",
    documents: [
      doc("AICTE Approval", "2025–26", "SR3_AICTE Approval_2025-26.PDF", "1aKjl_UDE-OaptW8hZ4y9QfI9oog1YhYd"),
      doc("AICTE Approval", "2024–25", "SR3_AICTE Approval_2024-25.PDF", "15UxGV0VCfCC5-Pk2xDm3UAVHGQ7npXb6"),
      doc("AICTE Approval", "2023–24", "SR3_AICTE Approval_2023-24.PDF", "1Ik62FWmhKN4saMytF1tBhXxhjMYVNldo"),
      doc("AICTE Approval", "2022–23", "SR3_AICTE Approval_2022-23.PDF", "1VWR2f7D4G43krjcdE03WglaoKv8ceLIe"),
      doc("AICTE Approval", "2021–22", "SR3_AICTE Approval_2021-22.pdf", "1OourgauFVHqDZ2Tgm1p15-WTfWcBAEGZ"),
      doc("AICTE Letter on NEP 2020", "2021", "SR3_NEP_AICTE_2021.pdf", "1GXYU-iGhsC6VYfZYczhaTj2hWPZs6RHK"),
    ],
  },
  {
    id: "accreditation",
    title: "Accreditation and Rankings",
    description: "NAAC accreditation, QS I-GAUGE ratings and national engineering rankings.",
    icon: "award",
    documents: [
      doc("NAAC Accreditation Certificate and Quality Profile", "Valid until 3 January 2029", "SR3_NAAC Accreditation Certificate and Quality Profile.pdf", "1lXfcbjcwZLNRsOQufJCKPmHpIzlxRAUd"),
      doc("NAAC Grade Sheet: A+, CGPA 3.30", "Valid until 3 January 2029", "SR3_PCE_NAAC_Grade_Sheet.pdf", "1N1nvoqSatXagKZ3cvrVnFLyMxqo4HSnj"),
      doc("QS I-GAUGE Institution of Happiness", "2025–26", "SR3_IOH 2025-26.jpeg", "1X5krTbJU-IGkgWFr-8ILNSrWwZh1CkPo"),
      doc("QS I-GAUGE Diamond Rating Certificate", "2024", "SR3_QS I-Gauge Certificate_PCE 2024.pdf", "1eqH9RCXrQp0LFh9-WnGd8v3kwQWGMbxh"),
      doc("Times Engineering Ranking", "2026", "SR3_Times Engg. Ranking_2026.pdf", "1gbieeoSVCDrLnOI-DDAeUkfX6IaSBFEg"),
      doc("Times Engineering Ranking", "2021", "SR3_Times Engg. Ranking_2021.pdf", "1327b-7ATfLpjzaTWqjmMXKrCPNcJcXbZ"),
    ],
  },
  {
    id: "innovation",
    title: "Innovation and Research",
    description: "Innovation council, AICTE IDEA Lab, ISRO START, centres of excellence and virtual labs.",
    icon: "lightbulb",
    documents: [
      doc("AICTE IDEA Lab Offer Letter", "2025", "SR3_AICTE-IDEA Lab-Offer Letter_2025.pdf", "1LqffKghHavi6p9_3ytSsZRhjjtLAxXuU"),
      doc("AICTE IDEA Lab Sanction Letter", "2025", "SR3_AICTE-IDEA Lab-Sanction Letter_2025.pdf", "1TXdiVR2KVyYCzpbw1I2YMUzBSfw-T5gg"),
      doc("AICTE IDEA Lab", "2025", "SR3_IDEA Lab_2025.pdf", "1be3AdeMVHvCG7VoajwKyNPuBKV-YHgel"),
      doc("Virtual Lab Nodal Centre, IIT Bombay (NCID-446)", "2025", "SR3_Virtual Lab, IIT-Bombay_(NCID-446)_2025.pdf", "14d_Pg6lReRn9o3l41tMM7UOauuU2BYsi"),
      doc("ISRO START Participation Certificate: Exploration of the Solar System", "2024", "SR3_ISRO START_2024.pdf", "1ihVNgvGxrFReBjyRCjXcBye30H_xhYCK"),
      doc("Institution's Innovation Council (IIC)", "2023–24", "SR3_IIC_2023.24.pdf", "10P9GKMovInhIoZbjfRHPnQwoH5b6kIDA"),
      doc("Institution's Innovation Council (IIC)", "2022–23", "SR3_IIC_2022-23.pdf", "13W9blyw1xYliNl2tH69A2GthxBckX6Db"),
      doc("Institution's Innovation Council (IIC)", "2021–22", "SR3_IIC_2021-22.pdf", "1YAm4bpnLovN3-2VsP79MErZanVSgkXrl"),
      doc("Centre of Excellence in AI & Big Data", "2021", "SR3_COE_AI & Big Data_2021.pdf", "1YS7LhMC3fcKpzMOdIvlVymhQa621Su6Y"),
    ],
  },
  {
    id: "industry",
    title: "Industry Recognition",
    description: "Recognition from the companies that hire and train PCE students.",
    icon: "handshake",
    documents: [
      doc("TCS Priority College Accreditation Process", undefined, "SR3_TCS Priority College Accreditation Process.pdf", "1JKKMbzzGtThOaq1tEuHe-6x-WbGdNqWV"),
      doc("TCS Priority College Accreditation: Communication", undefined, "SR3_TCS Priority College Accreditation Process – Communication.pdf", "1WqRocmDm3f_JGnNLjN2K5eQFDr9m8_a2"),
      doc("VVDN Technologies Top Educator Award", "2022", "SR3_VVDN Technologies_Top Educator Award_2022.pdf", "1Fg4NZSMQOnkZlZoqf5ml5BT6FxOxiVZA"),
    ],
  },
  {
    id: "community",
    title: "Community Service",
    description: "Appreciation for blood donation drives, donations and social work by students and staff.",
    icon: "heartHandshake",
    documents: [
      doc("Blood Donation Appreciation Letter", "2025", "SR3_Blood Donation Appreciation Letter_2025.pdf", "1mumJVbuwr5q8QLGKe2NyXh-SBj89IWTu"),
      doc("Blood Donation Appreciation Letter", "2024–25", "SR3_Blood Donation Appreciation Letter_2024-25.pdf", "1MZ98GJVewwg5HO51BL5h0w87aMntom_G"),
      doc("Blood Donation Appreciation Letter", "2024", "SR3_Blood Donation Appreciation Letter_2024.pdf", "1RRK4yq3HR0L1lwL4ijxZ7nMbxyBjf9Pg"),
      doc("Blood Donation Appreciation Letter", "2023–24", "SR3_Blood Donation Appreciation Letter_2023-24.pdf", "1tgiC4rk9FaK5vECrkQUPH2K-MXXedbS2"),
      doc("Blood Donation Appreciation Letter", "2023", "SR3_Blood Donation Appreciation Letter_2023.pdf", "192ZKcT99FlVES0d_7eHNWOd8VuR0nL2R"),
      doc("Blood Donation Appreciation Letter", "2022", "SR3_Blood Donation Appreciation Letter_2022.pdf", "1TLxrm-YZ_QhfVphZ6sFnjkserS6X_q-G"),
      doc("Blood Donation Appreciation Letter", "2021", "SR3_Blood Donation Appreciation Letter_2021.pdf", "1N9X0Kx7bVKiz7MO1Cd1ZDIUWca6qUHMJ"),
      doc("Appreciation Letter from Suman Blood Bank", undefined, "SR3_Appreciation Letter from Suman Blood Bank.pdf", "1MqJUC6sLlaiEa7FZjMd5Uzz1wF1DBkoq"),
      doc("Appreciation Certificates from SDMH", undefined, "SR3_Appreciation Certificates from SDMH.pdf", "1zz-dPgAgRvXIrulMEjcKemYXiuD2_6l-"),
      doc("Certificate of Appreciation: Jay Education and Social Welfare Foundation (JESWF)", "2025", "SR3_JESWF 2025.pdf", "1AJB3t8j9DysrdDV4cPHycsD1Vo67HWoI"),
      doc("Certificate of Appreciation: Jay Education and Social Welfare Foundation (JESWF)", "2024", "SR3_JESWF 2024.pdf", "1XkxwHqmM-X3Kyn8mL-lzZTE63ayd4_Fz"),
      doc("Certificate of Appreciation: Jay Education and Social Welfare Foundation (JESWF)", "2023", "SR3_JESWF 2023.pdf", "10iJAqQ2F1YNCD0H6MjF1eD5gMlWAQ6EI"),
      doc("Certificate of Appreciation: Jay Education and Social Welfare Foundation (JESWF)", "2022", "SR3_JESWF 2022.pdf", "12jti28lSmiKH9c29a9zSg6mJmxpidPyb"),
      doc("Certificate of Appreciation: Jay Education and Social Welfare Foundation (JESWF)", "2021", "SR3_JESWF 2021.pdf", "1lo2YtB4JeLnV8hgqap1Sgy9j98R4wbsq"),
      doc("Manav Seva Trust Certificate", "2024", "SR3_Manav Seva Trust-2024.pdf", "1pBwg40UNS10H_lsmy49FwZaT19LhjxWU"),
      doc("Manav Seva Trust Certificate", "2022", "SR3_Manav Seva Trust-2022.pdf", "1ef6C3I7iGSM4Enc4rHc6lHMFI7Btuqwu"),
      doc("Manav Seva Trust Certificate", "2021", "SR3_Manav Seva Trust-2021.pdf", "1bL5yud2YKj5T2-B7ANGyPP2L3guJsi05"),
    ],
  },
  {
    id: "campus",
    title: "Environment and Campus",
    description: "Certificates for responsible e-waste disposal, and the LEO1 smart ID and payments card used on campus.",
    icon: "globe",
    documents: [
      doc("E-Waste Certificate", "2025", "SR3_E-waste Certificate_2025.pdf", "1NdY5p8U-ZWsA4Ahos-nTsUqtV6FVQkgb"),
      doc("E-Waste Disposal Certificate", "2024", "SR3_Certificate - E Waste Disposal_2024.pdf", "1oa39BjSTRAAsWFMLNOcZkoo22x_7ySfZ"),
      doc("LEO1 Smart Campus ID Card", "2024", "SR3_Certificate_LEO1 Card_2024.pdf", "1NCDeMQIV_c8whkeBkUgviAApNVgNkW_W"),
    ],
  },
];

export const recognitionGroups: DocumentGroup[] = groups.map((group) => ({ ...group, documents: newestFirst(group.documents) }));

/** Links a milestone to the document group that proves it: its anchor, icon and name. */
const proof = (groupId: string) => {
  const group = groups.find((item) => item.id === groupId);
  if (!group) throw new Error(`Unknown recognition group "${groupId}"`);
  return { href: `#${group.id}`, icon: group.icon, tag: group.title };
};

const founding = { icon: "building", tag: "Institution" } as const;
const award = { icon: "trophy", tag: "Award" } as const;

/** Recognition milestones, oldest first. Facts are taken from the documents above and the 2025–26 annual report. */
export const recognitionMilestones: Milestone[] = [
  {
    year: "2000",
    events: [
      {
        title: "College Founded",
        description: "Poornima College of Engineering opens in Sitapura, Jaipur, under the Shanti Education Society.",
        ...founding,
      },
    ],
  },
  {
    year: "2009",
    events: [
      {
        title: "First NBA Accreditation",
        description: "Electronics & Communication and Electrical Engineering are accredited by the National Board of Accreditation.",
        ...proof("accreditation"),
        href: undefined,
      },
    ],
  },
  {
    year: "2018",
    events: [
      {
        title: "Poornima Innovation & Incubation Centre",
        description: "PIIC opens to back student start-ups; more than 25 have been supported since.",
        ...proof("innovation"),
        href: undefined,
      },
    ],
  },
  {
    year: "2019",
    events: [
      {
        title: "Best College in Techzooka",
        description: "Named best college for outstanding performance in Infosys Techzooka, Jaipur.",
        ...award,
      },
    ],
  },
  {
    year: "2021",
    events: [
      {
        title: "B.Tech in a Regional Language",
        description: "First institute in Rajasthan to offer a B.Tech in a regional language, under NEP 2020.",
        ...proof("aicte"),
      },
      {
        title: "Centre of Excellence in AI & Big Data",
        description: "A dedicated centre for work in artificial intelligence and big data.",
        ...proof("innovation"),
      },
      {
        title: "Institution's Innovation Council",
        description: "The college's innovation council is recognised by the Ministry of Education's Innovation Cell.",
        ...proof("innovation"),
      },
      { title: "Times Engineering Ranking", description: "Ranked in the Times engineering survey.", ...proof("accreditation") },
    ],
  },
  {
    year: "2022",
    events: [
      {
        title: "Top Educator Award",
        description: "Receives the Top Educator Award from VVDN Technologies.",
        ...proof("industry"),
      },
    ],
  },
  {
    year: "2024",
    events: [
      {
        title: "Autonomous Status",
        description: "UGC and RTU confer autonomy for ten years, from 2024–25 to 2033–34.",
        ...proof("autonomy"),
      },
      {
        title: "NAAC A+",
        description: "Accredited with grade A+ and a CGPA of 3.30, valid until 3 January 2029.",
        ...proof("accreditation"),
      },
      {
        title: "QS I-GAUGE Diamond Rating",
        description: "Rated Diamond by QS I-GAUGE, from 13 August 2024 to 13 August 2026.",
        ...proof("accreditation"),
      },
      {
        title: "ISRO START Training",
        description:
          "Takes part in the IIRS–ISRO Dehradun online programme on Exploration of the Solar System, 24 April to 10 May 2024.",
        ...proof("innovation"),
      },
      { title: "Excellence in Education Award", description: "Recognised with the Excellence in Education Award.", ...award },
    ],
  },
  {
    year: "2025",
    events: [
      {
        title: "AICTE IDEA Lab",
        description: "AICTE sanctions a ₹90 lakh IDEA Lab for hands-on prototyping on campus.",
        ...proof("innovation"),
      },
      {
        title: "QS I-GAUGE Institution of Happiness",
        description: "Recognised for student well-being for 2025–26.",
        ...proof("accreditation"),
      },
      {
        title: "Virtual Lab, IIT Bombay",
        description: "Becomes a Virtual Lab nodal centre (NCID-446) of IIT Bombay.",
        ...proof("innovation"),
      },
      {
        title: "Autonomous Curriculum Begins",
        description: "The college's own autonomous academic system takes effect from the 2025–26 session.",
        ...proof("autonomy"),
      },
    ],
  },
  {
    year: "2026",
    events: [{ title: "Times Engineering Ranking", description: "Ranked again in the Times engineering survey.", ...proof("accreditation") }],
  },
];

/** Official orders behind the Board of Governors and the Governing Council. */
export const governanceDocuments: DriveDocument[] = [
  {
    title: "Board of Governors: Constitution Order",
    year: "24 August 2024",
    file: "BoG-Constitution_2024.pdf",
    drive: driveFile("1CsLFOL_JdF9_OxPVjXYqztK-6s9-N7PD"),
  },
  {
    title: "Governing Council: List of Members",
    year: "12 May 2023",
    file: "GC (6) Members List (12.05.2023).pdf",
    drive: driveFile("1pVCyDDV3McweWm7OEaw86oJMUkHOaEUc"),
  },
];
