import { z } from "zod";

export const enquirySubjects = [
  "Admissions",
  "Academic Programmes",
  "Placements",
  "Hostel & Transport",
  "Other",
] as const;

/** Shared by the client form (instant feedback) and the API route (authoritative check). */
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(100),
  email: z.email("Please enter a valid email address"),
  phone: z
    .string()
    .trim()
    .regex(/^[+]?[\d\s-]{10,15}$/, "Please enter a valid phone number"),
  subject: z.enum(enquirySubjects, { error: "Please choose a subject" }),
  message: z.string().trim().min(10, "Please write at least 10 characters").max(2000),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactFieldErrors = Partial<Record<keyof ContactInput, string[]>>;
