import { images } from "@/lib/images";
import type { Program, ProgramLevel } from "@/types/content";

/** Single source of truth for programmes: home grid, academics page and detail pages all read this. */
export const programs: Program[] = [
  {
    slug: "computer-science-engineering",
    name: "Computer Science & Engineering",
    level: "UG",
    degree: "B.Tech",
    duration: "4 Years",
    summary:
      "A rigorous foundation in algorithms, systems, software engineering and modern computing, with industry-aligned electives and projects.",
    icon: "code",
    image: images.programs.cse,
    highlights: ["Industry-aligned curriculum", "Coding clubs & hackathons", "Cloud and DevOps labs", "Internships from second year"],
    careers: ["Software Engineer", "Full-Stack Developer", "Systems Architect", "Product Engineer"],
  },
  {
    slug: "computer-science-engineering-ai",
    name: "Computer Science & Engineering (AI)",
    level: "UG",
    degree: "B.Tech",
    duration: "4 Years",
    summary:
      "Computer science with a specialisation in artificial intelligence, machine learning, deep learning and intelligent systems.",
    icon: "brain",
    image: images.programs.cseAi,
    highlights: ["GPU-enabled AI lab", "Machine learning projects", "Research mentorship", "Industry certifications"],
    careers: ["ML Engineer", "AI Researcher", "Computer Vision Engineer", "NLP Engineer"],
  },
  {
    slug: "computer-science-engineering-data-science",
    name: "Computer Science & Engineering (Data Science)",
    level: "UG",
    degree: "B.Tech",
    duration: "4 Years",
    summary:
      "Computer engineering with emphasis on data analytics, big data processing, statistical modelling and data-driven decision making.",
    icon: "chart",
    image: images.programs.cseDataScience,
    highlights: ["Big data platforms", "Analytics case studies", "Visualisation tooling", "Capstone with industry data"],
    careers: ["Data Scientist", "Data Engineer", "Business Analyst", "BI Developer"],
  },
  {
    slug: "artificial-intelligence-data-science",
    name: "Artificial Intelligence & Data Science",
    level: "UG",
    degree: "B.Tech",
    duration: "4 Years",
    summary:
      "An interdisciplinary programme combining AI techniques with data science methods for intelligent analysis and automated systems.",
    icon: "bot",
    image: images.programs.aiDataScience,
    highlights: ["Interdisciplinary curriculum", "Applied AI projects", "Data engineering labs", "Start-up incubation support"],
    careers: ["AI Engineer", "Data Scientist", "Automation Engineer", "Research Analyst"],
  },
  {
    slug: "information-technology",
    name: "Information Technology",
    level: "UG",
    degree: "B.Tech",
    duration: "4 Years",
    summary:
      "Networks, databases, web technologies and cybersecurity — the building blocks of the digital enterprise.",
    icon: "network",
    image: images.programs.iot,
    highlights: ["Cybersecurity lab", "Networking certifications", "Web & mobile development", "Live client projects"],
    careers: ["Network Engineer", "Security Analyst", "Cloud Engineer", "Web Developer"],
  },
  {
    slug: "electronics-communication-engineering",
    name: "Electronics & Communication Engineering",
    level: "UG",
    degree: "B.Tech",
    duration: "4 Years",
    summary:
      "Electronic circuits, communication systems, signal processing, VLSI, embedded systems and modern telecommunication networks.",
    icon: "circuit",
    image: images.programs.electronics,
    highlights: ["VLSI & embedded labs", "IoT prototyping", "Signal processing tools", "Robotics club"],
    careers: ["Embedded Engineer", "VLSI Design Engineer", "Telecom Engineer", "IoT Developer"],
  },
  {
    slug: "electrical-engineering",
    name: "Electrical Engineering",
    level: "UG",
    degree: "B.Tech",
    duration: "4 Years",
    summary:
      "Power generation, renewable energy, control systems, electric drives and smart-grid technologies.",
    icon: "zap",
    image: images.programs.electrical,
    highlights: ["Renewable energy lab", "Power systems simulation", "EV technology focus", "Industrial visits"],
    careers: ["Power Engineer", "Control Systems Engineer", "EV Engineer", "Energy Consultant"],
  },
  {
    slug: "mechanical-engineering",
    name: "Mechanical Engineering",
    level: "UG",
    degree: "B.Tech",
    duration: "4 Years",
    summary:
      "Design, manufacturing, thermal engineering and automation, supported by CAD/CAM and hands-on workshop training.",
    icon: "cog",
    image: images.facilities.workshops,
    highlights: ["CAD/CAM centre", "Automotive club", "3D printing lab", "Manufacturing workshops"],
    careers: ["Design Engineer", "Production Engineer", "Automotive Engineer", "Robotics Engineer"],
  },
  {
    slug: "civil-engineering",
    name: "Civil Engineering",
    level: "UG",
    degree: "B.Tech",
    duration: "4 Years",
    summary:
      "Structural, geotechnical, transportation and environmental engineering for sustainable infrastructure.",
    icon: "hardHat",
    image: images.campus.plaza,
    highlights: ["Structural analysis software", "Surveying field camps", "Materials testing lab", "Site internships"],
    careers: ["Structural Engineer", "Site Engineer", "Urban Planner", "Project Manager"],
  },
  {
    slug: "mtech-computer-science-engineering",
    name: "M.Tech Computer Science & Engineering",
    level: "PG",
    degree: "M.Tech",
    duration: "2 Years",
    summary:
      "Advanced study and research in computing — distributed systems, machine learning and security — with a thesis component.",
    icon: "graduation",
    image: images.programs.machineLearning,
    highlights: ["Research-driven thesis", "Publication support", "Teaching assistantships", "Advanced computing lab"],
    careers: ["Research Engineer", "Technical Lead", "Academician", "R&D Specialist"],
  },
];

/** Shape a programme for an image card (MediaCard / MediaGrid). */
export function toProgramCard(program: Program) {
  return {
    title: program.name,
    description: program.summary,
    image: program.image,
    href: `/academics/${program.slug}`,
    badge: `${program.degree}, ${program.duration.toLowerCase()}`,
    icon: program.icon,
    note: `Leads to: ${program.careers.slice(0, 3).join(", ")}`,
  };
}

export function getProgram(slug: string) {
  return programs.find((program) => program.slug === slug);
}

export function getProgramsByLevel(level: ProgramLevel) {
  return programs.filter((program) => program.level === level);
}
