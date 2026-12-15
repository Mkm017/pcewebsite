/**
 * About PCE content, from the college's "About Poornima College of Engineering" profile sheet.
 */
import type { IconName } from "@/components/ui/Icon";
import { images, recruiterLogo } from "@/lib/images";

export const aboutPceHero = {
  title: "About Poornima College of Engineering",
  description:
    "A self-financed autonomous engineering college in Sitapura, Jaipur, founded in 2000 by the Shanti Education Society.",
  image: images.campus.lawn,
  imageAlt: "Lawn in front of the PCE academic buildings",
};

export const profileLead =
  "Poornima College of Engineering is a premier self-financed autonomous engineering institute in Sitapura, Jaipur, Rajasthan.";

/** The college's credentials, one row each: what, who granted it, and for how long. */
export const credentials: { label: string; value: string; detail?: string }[] = [
  { label: "Established", value: "2000", detail: "Under the aegis of the Shanti Education Society" },
  { label: "Approved by", value: "All India Council for Technical Education (AICTE)" },
  { label: "Affiliated to", value: "Rajasthan Technical University (RTU), Kota" },
  { label: "Autonomous status", value: "Conferred by UGC for 10 years", detail: "2024–25 to 2033–34" },
  { label: "NAAC", value: "A+ grade, CGPA 3.30 out of 4", detail: "Valid up to 3 January 2029" },
  { label: "QS I-GAUGE", value: "Diamond rating, Indian College category", detail: "13 August 2024 to 13 August 2026" },
  { label: "Campus", value: "5.73 acres", detail: "23,213.92 sq. m built up" },
];

export const figures: { value: string; label: string }[] = [
  { value: "2,690", label: "Students in 2025–26" },
  { value: "720", label: "Sanctioned intake" },
  { value: "144", label: "Full-time faculty, above AICTE norms" },
  { value: "12,294", label: "Alumni" },
  { value: "35", label: "RTU merit positions" },
  { value: "54+", label: "Patents filed, 24 granted" },
  { value: "900+", label: "Research papers by faculty and students" },
  { value: "73", label: "MoUs with industry and academia" },
];

export const btechProgrammes = [
  "Computer Engineering",
  "CSE (Artificial Intelligence)",
  "AI & Data Science",
  "CSE (Cyber Security)",
  "Information Technology",
  "Electronics & Communication Engineering",
  "Electrical Engineering",
  "Civil Engineering",
  "Mechanical Engineering",
  "Computer Engineering (Regional Language)",
];

export const mtechProgrammes = ["Computer Science Engineering", "Environmental Engineering"];

export const nepReforms = [
  "First institute in Rajasthan to implement NEP 2020, with an engineering programme in a regional language from 2021.",
  "Every B.Tech curriculum redesigned for NEP 2020: NPTEL and MOOC credits, minor degrees, and internships from the first year.",
];

export const researchItems: { title: string; text: string; icon: IconName }[] = [
  {
    title: "Patents and publications",
    text: "54+ patents filed, of which 24 are granted, and 900+ research papers by faculty and students.",
    icon: "microscope",
  },
  {
    title: "Research funding",
    text: "A ₹90 lakh AICTE IDEA Lab grant, and more than ₹75 lakh in other research grants and consultancy.",
    icon: "rupee",
  },
  {
    title: "Incubation",
    text: "The Poornima Innovation & Incubation Centre (PIIC), set up in 2018, has supported 25+ student start-ups.",
    icon: "rocket",
  },
  {
    title: "Centres of Excellence",
    text: "RTU-recognised centres in AI & Big Data, Advanced Manufacturing, Automobile & e-Vehicles, and Geo-informatics.",
    icon: "cpu",
  },
  {
    title: "Industry and academic partners",
    text: "73 MoUs, including IBM, Infosys, Red Hat, SAP, Celebal Technologies, UltraTech Cement, BITS Pilani, IIT Roorkee and institutions abroad.",
    icon: "handshake",
  },
];

export const infrastructure: { value: string; label: string }[] = [
  { value: "38", label: "ICT-enabled lecture halls" },
  { value: "70", label: "Laboratories" },
  { value: "10", label: "Tutorial rooms" },
  { value: "6", label: "Seminar halls" },
];

export const campusFacilities = ["Library", "Gymnasium", "Hostels", "Sports facilities"];

export const greenCampus = ["184 kW rooftop solar plant", "Rainwater harvesting", "Sewage treatment and recycling"];

export const campusPhotos = [
  { src: images.campus.gate, alt: "Main gate of Poornima College of Engineering" },
  { src: images.campus.plaza, alt: "Central plaza and academic blocks" },
];

export const placements = {
  batch: "2022–26 batch",
  highest: "₹14.25 LPA",
  average: "₹4.16 LPA",
  recruiters: [
    { name: "TCS", logo: recruiterLogo("tcs") },
    { name: "Infosys", logo: recruiterLogo("infosys") },
    { name: "Celebal Technologies", logo: recruiterLogo("celebal") },
  ],
  otherRecruiters: "Cyntexa Labs",
};

export const awards: { year: string; title: string }[] = [
  { year: "2024", title: "Excellence in Education Award" },
  { year: "2023", title: "Top Educator Award, VVDN Technologies" },
  { year: "2019", title: "Best College for Outstanding Performance in Techzooka, Infosys Jaipur" },
];
