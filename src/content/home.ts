/**
 * Homepage content.
 * TODO: replace placeholder figures, recruiters and testimonials with verified data
 * from the Training & Placement cell before launch.
 */
import { images, recruiterLogo } from "@/lib/images";
import type { Announcement, Feature, MediaItem, Recruiter, Slide, Stat, Testimonial } from "@/types/content";

/** The college motto, from the emblem. Shown with the introduction on the homepage. */
export const motto = {
  text: "ज्ञानम् विना न किमपि साध्यम्",
  lang: "sa",
  translation: "Without knowledge, nothing can be achieved.",
};

export const hero = {
  headline: "Shaping engineers in Jaipur since 2000",
  description: "An autonomous, NAAC A+ accredited college offering B.Tech and M.Tech programmes on one campus in Sitapura.",
  primaryAction: { label: "Apply for 2027–28", href: "/admissions" },
  secondaryAction: { label: "Explore programmes", href: "/academics" },
};

/** Hero photos (16:9 masters). `focus` keeps the buildings in frame at the hero's wider crop. */
export const heroSlides: Slide[] = [
  { image: images.hero.gate, alt: "Main gate of Poornima College of Engineering on the Sitapura road", focus: "60% 62%" },
  { image: images.hero.lawn, alt: "Lawn in front of the PCE academic buildings", focus: "40% 55%" },
  { image: images.hero.plaza, alt: "Central plaza and academic blocks of the PCE campus", focus: "50% 50%" },
];

export const announcements: Announcement[] = [
  { text: "Admissions open for B.Tech 2027–28. Apply online today", href: "/admissions", date: "2026-12-08" },
  { text: "Annual Tech Fest registrations are now live", date: "2026-12-03" },
  { text: "Industry Connect Week: guest lectures from leading tech companies", date: "2026-11-27" },
  { text: "Mid-semester examination schedule has been released", date: "2026-11-20" },
];

export const aboutSummary = {
  title: "About Poornima College of Engineering",
  paragraphs: [
    "Poornima College of Engineering (PCE), established in 2000, is an autonomous institution approved by RTU, AICTE & UGC and accredited with NAAC A+. Located in Sitapura, Jaipur, the college offers a vibrant, technology-rich environment for engineering education.",
    "PCE is known for academic excellence, research and placements. We focus on the holistic development of students through co-curricular, extracurricular and industry-integrated learning.",
  ],
  image: images.campus.lawn,
  stats: [
    { value: "25+", label: "Years of teaching engineering", icon: "calendarCheck" },
    { value: "250+", label: "Faculty members", icon: "users" },
    { value: "5000+", label: "Students on campus", icon: "graduation" },
    { value: "A+", label: "NAAC accreditation grade", icon: "award" },
  ] satisfies Stat[],
};

export const quickAccess: Feature[] = [
  { title: "How to apply", description: "Steps, eligibility and documents", icon: "graduation", href: "/admissions" },
  { title: "Programmes", description: "10 B.Tech and M.Tech courses", icon: "book", href: "/academics" },
  { title: "Placements", description: "Recruiters and packages", icon: "briefcase", href: "/#placements" },
  { title: "Visit or call us", description: "Address, map and enquiry form", icon: "mapPin", href: "/contact" },
];

export const whyChoose = {
  stats: [
    { value: "25+", label: "Years since founding", icon: "calendarCheck" },
    { value: "20000+", label: "Alumni", icon: "users" },
    { value: "90%", label: "Students placed", icon: "trendingUp" },
    { value: "100+", label: "Industry partners", icon: "handshake" },
  ] satisfies Stat[],
  features: [
    {
      title: "NAAC A+ and autonomous",
      description: "Recognised for academic quality, with the autonomy to keep the curriculum aligned to industry needs.",
      icon: "award",
    },
    {
      title: "Experienced faculty",
      description: "Learn from faculty with strong academic credentials and real industry experience.",
      icon: "users",
    },
    {
      title: "High-performance labs",
      description: "Hands-on learning in well-equipped laboratories and research centres across disciplines.",
      icon: "flask",
    },
    {
      title: "Research and innovation",
      description: "An incubation-friendly culture that encourages patents, publications and start-ups.",
      icon: "lightbulb",
    },
    {
      title: "Modern infrastructure",
      description: "Smart classrooms, digital library, auditoriums and Wi-Fi enabled campus.",
      icon: "building",
    },
    {
      title: "Strong placements",
      description: "A dedicated Training & Placement cell connecting students with leading recruiters.",
      icon: "briefcase",
    },
  ] satisfies Feature[],
};

export const placementStats: Stat[] = [
  { value: "100+", label: "Recruiting companies", icon: "building" },
  { value: "90%", label: "Students placed", icon: "trendingUp" },
  { value: "₹20 LPA", label: "Highest package", icon: "trophy" },
  { value: "₹5 LPA", label: "Average package", icon: "rupee" },
];

export const recruiters: Recruiter[] = [
  { name: "Amazon", logo: recruiterLogo("amazon") },
  { name: "Flipkart", logo: recruiterLogo("flipkart") },
  { name: "TCS", logo: recruiterLogo("tcs") },
  { name: "Infosys", logo: recruiterLogo("infosys") },
  { name: "Tech Mahindra", logo: recruiterLogo("tech-mahindra") },
  { name: "Adani", logo: recruiterLogo("adani") },
  { name: "Synopsys", logo: recruiterLogo("synopsys") },
  { name: "Optum", logo: recruiterLogo("optum") },
  { name: "Celebal Technologies", logo: recruiterLogo("celebal") },
  { name: "Tekion", logo: recruiterLogo("tekion") },
  { name: "Cimpress", logo: recruiterLogo("cimpress") },
  { name: "FreeCharge", logo: recruiterLogo("freecharge") },
  { name: "DeCurtis", logo: recruiterLogo("decurtis") },
  { name: "RoboMQ", logo: recruiterLogo("robomq") },
  { name: "Trell", logo: recruiterLogo("trell") },
];

export const facilities: MediaItem[] = [
  {
    title: "Laboratories",
    description: "Modern labs with cutting-edge equipment for hands-on training in every engineering discipline.",
    image: images.facilities.labs,
  },
  {
    title: "Infrastructure",
    description: "Smart classrooms, a digital library and a Wi-Fi enabled campus built for focused learning.",
    image: images.campus.plaza,
  },
  {
    title: "Events and culture",
    description: "Festivals and cultural events that build creativity, confidence and leadership.",
    image: images.facilities.events,
  },
  {
    title: "Sports",
    description: "Indoor and outdoor sports facilities that encourage fitness and team spirit.",
    image: images.facilities.sports,
  },
  {
    title: "Technical events",
    description: "Hackathons, tech fests and competitions where students put their skills to the test.",
    image: images.facilities.technicalEvents,
  },
  {
    title: "Workshops",
    description: "Industry-led workshops and hands-on sessions on emerging technologies.",
    image: images.facilities.workshops,
  },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "PCE gave me an environment where learning was constant. The faculty were supportive and always ready to guide us, which helped me build strong technical skills and confidence.",
    name: "Student Name",
    meta: "B.Tech CSE, Batch of 2024",
  },
  {
    quote:
      "The labs and project culture at PCE prepared me for real work. By the time I graduated I had already shipped projects with an industry partner.",
    name: "Student Name",
    meta: "B.Tech ECE, Batch of 2023",
  },
  {
    quote:
      "Hostel life, clubs and the tech fest made my four years memorable. The placement cell guided me at every step of the recruitment process.",
    name: "Student Name",
    meta: "B.Tech IT, Batch of 2024",
  },
  {
    quote:
      "Research mentorship during my M.Tech helped me publish my first paper. The faculty genuinely invest in their students' growth.",
    name: "Student Name",
    meta: "M.Tech CSE, Batch of 2023",
  },
];
