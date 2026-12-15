import type { Feature, Stat } from "@/types/content";

export const aboutPceHero = {
  title: "About Poornima College of Engineering",
  description:
    "A premier self-financed autonomous engineering institute at Sitapura, Jaipur, Rajasthan — established in 2000 under the aegis of the Shanti Education Society.",
  image: "https://www.poornimainstitute.edu.in/images/fc/PIET%20Campus%20(1).webp",
  imageAlt: "Campus buildings of Poornima College of Engineering",
};

export const aboutPceStats: Stat[] = [
  { value: "Est. 2000", label: "Shanti Education Society", icon: "landmark" },
  { value: "2,690", label: "Students (2025–26) · 720 intake", icon: "users" },
  { value: "144", label: "Full-time faculty members", icon: "graduation" },
  { value: "12,294", label: "Alumni base · 35 RTU merits", icon: "award" },
];

export const overviewLead =
  "Poornima College of Engineering is a premier self-financed autonomous engineering institute located at Sitapura, Jaipur, Rajasthan.";

export const overviewPoints: { label: string; text: string; tone: "primary" | "accent" }[] = [
  {
    label: "Foundation",
    text: "Established in 2000 under the aegis of the Shanti Education Society.",
    tone: "accent",
  },
  {
    label: "Approval & Affiliation",
    text: "Approved by the All India Council for Technical Education (AICTE) and affiliated with Rajasthan Technical University (RTU), Kota.",
    tone: "primary",
  },
  {
    label: "Autonomous Status",
    text: "Conferred Autonomous Status by UGC for 10 years (2024–25 to 2033–34).",
    tone: "accent",
  },
  {
    label: "NAAC Accreditation",
    text: "Accredited by NAAC with A+ Grade (CGPA 3.30/4), valid up to 3 January 2029.",
    tone: "primary",
  },
  {
    label: "QS I-GAUGE Rating",
    text: "Received Diamond Rating by QS I-GAUGE under the Indian College category, valid from 13 August 2024 to 13 August 2026.",
    tone: "accent",
  },
  {
    label: "Campus Footprint",
    text: "Campus area: 5.73 acres with a built-up area of 23,213.92 sq. m.",
    tone: "primary",
  },
];

export const overviewMedia = {
  image: "https://www.poornimainstitute.edu.in/images/UpcomingEvents/PIET-campus_cornor.jpg",
  imageAlt: "Engineering campus building view",
  badgeTitle: "NAAC A+ Grade",
  badgeMeta: "CGPA 3.30/4 · Valid up to 3 Jan 2029",
  caption: "QS I-GAUGE Diamond Rating (13 Aug 2024 – 13 Aug 2026) · UGC Autonomous (2024–25 to 2033–34)",
};

export const academicAndResearchPillars: Feature[] = [
  {
    title: "10 B.Tech & 2 M.Tech Programmes",
    description:
      "Offers 10 B.Tech programmes — Computer Engineering, CSE (AI), AI & Data Science, CSE (Cyber Security), IT, ECE, Electrical, Civil, Mechanical Engineering, and CE (Regional Language) — plus two M.Tech programmes in Computer Science Engineering and Environmental Engineering.",
    icon: "graduation",
  },
  {
    title: "NEP 2020 Pioneer & Curriculum",
    description:
      "First institute in Rajasthan to implement NEP 2020 by launching an engineering programme in a regional language (2021). All B.Tech curricula are redesigned to be NEP 2020-compliant, integrating NPTEL/MOOC credits, minor degree options, and structured internships from the first year.",
    icon: "book",
  },
  {
    title: "Student Strength & Faculty",
    description:
      "Current student strength is 2,690 students (2025–26) with a sanctioned intake of 720, supported by 144 full-time faculty members, exceeding AICTE faculty norms.",
    icon: "users",
  },
  {
    title: "Patents, Research & Grants",
    description:
      "Has filed 54+ patents, of which 24 are granted, and 900+ research papers by faculty and students, supported by a ₹90 lakh AICTE IDEA Lab grant and additional research grants and consultancy funding of ₹75+ lakh.",
    icon: "microscope",
  },
  {
    title: "Incubation & Centres of Excellence",
    description:
      "Established the Poornima Innovation & Incubation Centre (PIIC) in 2018, supporting 25+ student startups, and hosts RTU-recognized Centres of Excellence in AI & Big Data, Advanced Manufacturing, Automobile & e-Vehicles, and Geo-informatics.",
    icon: "lightbulb",
  },
  {
    title: "73 Industry & Academic MoUs",
    description:
      "Maintains 73 MoUs with industry and academic partners, including IBM, Infosys, Red Hat, SAP, Celebal Technologies, UltraTech Cement, BITS Pilani, IIT Roorkee, and international institutions.",
    icon: "handshake",
  },
];

export const infrastructureItems: string[] = [
  "38 ICT-enabled lecture halls",
  "70 laboratories",
  "10 tutorial rooms and 6 seminar halls",
  "Library, gymnasium, hostels, and sports facilities",
];

export const greenCampusItems: string[] = [
  "184 kW rooftop solar plant",
  "Rainwater harvesting",
  "Sewage treatment and recycling facilities",
];

export const facilityCards = [
  {
    title: "70 Laboratories & AICTE IDEA Lab",
    description: "70 laboratories and ₹90 lakh AICTE IDEA Lab grant supporting hands-on engineering.",
    image: "https://www.poornimainstitute.edu.in/images/fc/Labs.jpg",
  },
  {
    title: "Lecture, Tutorial & Seminar Halls",
    description: "38 ICT-enabled lecture halls, 10 tutorial rooms, and 6 seminar halls.",
    image: "https://www.poornimainstitute.edu.in/images/fc/Workshops.jpg",
  },
  {
    title: "Library, Hostels & Sports",
    description: "Library, gymnasium, hostels, and sports facilities across a 5.73-acre campus.",
    image: "https://www.poornimainstitute.edu.in/images/fc/Sports.jpg",
  },
];

export const outcomesData = {
  image: "https://www.poornimainstitute.edu.in/images/fc/Events.jpg",
  imageAlt: "Students and academic events on campus",
  alumniSummary: "Has an alumni base of 12,294 and has secured 35 RTU merit positions across batches.",
  placementStats: [
    { value: "₹14.25 LPA", label: "Highest package (2022–26 batch)", icon: "trendingUp" },
    { value: "₹4.16 LPA", label: "Average package (2022–26 batch)", icon: "briefcase" },
  ] satisfies Stat[],
  recruitersText:
    "Achieved notable placement outcomes, with top recruiters including TCS, Infosys, Cyntexa Labs, and Celebal Technologies.",
  awards: [
    "Excellence in Education Award (2024)",
    "Top Educator Award by VVDN Technologies (2023)",
    "Best College for Outstanding Performance in Techzooka – Infosys Jaipur (2019)",
  ],
};
