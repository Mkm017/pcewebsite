/**
 * Admissions content.
 * TODO: confirm eligibility criteria and important dates for the current session.
 */
import type { Feature, Step } from "@/types/content";

export const admissionSteps: Step[] = [
  { title: "Enquire", description: "Submit an enquiry or visit the campus to meet our admissions counsellors." },
  { title: "Apply", description: "Fill in the application form and upload the required documents." },
  { title: "Counselling", description: "Participate in REAP / university counselling or direct admission as applicable." },
  { title: "Confirm", description: "Pay the admission fee and complete document verification to confirm your seat." },
];

export const eligibility: Feature[] = [
  {
    title: "B.Tech",
    description:
      "10+2 with Physics and Mathematics as compulsory subjects along with Chemistry / Biology / Computer Science, as per AICTE and RTU norms.",
    icon: "graduation",
  },
  {
    title: "B.Tech Lateral Entry",
    description: "Diploma in Engineering or B.Sc. (with Mathematics) as per AICTE norms, for direct admission to the second year.",
    icon: "trendingUp",
  },
  {
    title: "M.Tech",
    description: "B.E./B.Tech in a relevant discipline; GATE-qualified candidates are given preference.",
    icon: "microscope",
  },
];

export const documentsRequired: string[] = [
  "10th and 12th mark sheets and certificates",
  "Entrance / counselling scorecard (if applicable)",
  "Transfer and migration certificates",
  "Category / domicile certificate (if applicable)",
  "Aadhaar card and passport-size photographs",
];
