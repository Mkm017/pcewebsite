/**
 * Outcome-based education content. The text follows the sister site's page, reworded for PCE.
 * Programme outcomes and the knowledge and attitude profile are NBA's (Washington Accord).
 */
import type { IconName } from "@/components/ui/Icon";
import { images } from "@/lib/images";

export const obeHero = {
  title: "Outcome-Based Education",
  description: "How every course, programme and graduate at PCE is planned, taught and assessed against clear, measurable outcomes.",
  image: images.campus.plaza,
  imageAlt: "Central plaza and academic blocks of the PCE campus",
};

export const obeIntro = {
  lead: "Outcome-based education judges a programme by what its students can do at the end of it. Three kinds of outcome matter most: Course Outcomes (COs), Programme Outcomes (POs) and Programme Specific Outcomes (PSOs).",
  paragraphs: [
    "PCE's long-term aim is a knowledge-based society with a scientific outlook and a culture of working together. Its job is to prepare students for a global economy through a balanced education.",
    "Each course coordinator writes the course's outcomes using Bloom's Taxonomy, and the Department Advisory Board approves them. The programme outcomes follow the Washington Accord and NBA guidelines on graduate attributes. Every CO is mapped to the POs and PSOs, so that how well they are reached can be measured.",
  ],
};

/** From the widest outcome to the narrowest: when each is reached, and what it describes. */
export const outcomeLevels: { short: string; name: string; when: string; text: string }[] = [
  { short: "PEO", name: "Programme Educational Objectives", when: "A few years after graduating", text: "What graduates go on to achieve in their careers." },
  { short: "PO", name: "Programme Outcomes", when: "At graduation", text: "What every engineering graduate knows and can do." },
  { short: "PSO", name: "Programme Specific Outcomes", when: "At graduation", text: "What graduates of one programme can do in their discipline." },
  { short: "CO", name: "Course Outcomes", when: "At the end of each course", text: "The knowledge and skills a student gains from a course." },
];

/** The OBE cycle, in order. */
export const frameworkSteps: { title: string; text: string; icon: IconName }[] = [
  { title: "Define", text: "Identify the learning outcomes at every level and write them into the curriculum.", icon: "clipboard" },
  { title: "Teach", text: "Organise teaching around student-centred activities and project-based learning.", icon: "users" },
  { title: "Assess", text: "Assess and evaluate how far each outcome, PSO, PO and CO, has been reached.", icon: "chart" },
];

export const psoIntro = [
  "Programme Specific Outcomes describe what graduates of a particular degree should be able to do. Course Outcomes are the knowledge and skills students take away from each course.",
  "Both rest on three parts of behaviour. The college states them to its stakeholders, students and employers among them, so they must be measurable, appropriate, realistic and achievable.",
];

export const psoComponents: { title: string; icon: IconName }[] = [
  { title: "Knowledge", icon: "book" },
  { title: "Skill", icon: "cog" },
  { title: "Attitude", icon: "heartHandshake" },
];

export const psoQualities = ["Measurable", "Appropriate", "Realistic", "Achievable"];

export interface KnowledgeArea {
  id: string;
  title: string;
  text: string;
}

/** NBA's knowledge and attitude profile. */
export const knowledgeProfile: KnowledgeArea[] = [
  { id: "WK1", title: "Natural sciences", text: "A systematic, theory-based understanding of the natural sciences applicable to the discipline and awareness of relevant social sciences." },
  {
    id: "WK2",
    title: "Mathematics and computing",
    text: "Conceptually-based mathematics, numerical analysis, data analysis, statistics and formal aspects of computer and information science to support detailed analysis and modelling applicable to the discipline.",
  },
  { id: "WK3", title: "Engineering fundamentals", text: "A systematic, theory-based formulation of engineering fundamentals required in the engineering discipline." },
  {
    id: "WK4",
    title: "Specialist knowledge",
    text: "Engineering specialist knowledge that provides theoretical frameworks and bodies of knowledge for the accepted practice areas in the engineering discipline; much is at the forefront of the discipline.",
  },
  {
    id: "WK5",
    title: "Design and resources",
    text: "Knowledge, including efficient resource use, environmental impacts, whole-life cost, re-use of resources, net zero carbon and similar concepts, that supports engineering design and operations in a practice area.",
  },
  { id: "WK6", title: "Engineering practice", text: "Knowledge of engineering practice (technology) in the practice areas in the engineering discipline." },
  {
    id: "WK7",
    title: "Engineering in society",
    text: "Knowledge of the role of engineering in society and identified issues in engineering practice in the discipline, such as the professional responsibility of an engineer to public safety and sustainable development.",
  },
  {
    id: "WK8",
    title: "Research and critical thinking",
    text: "Engagement with selected knowledge in the current research literature of the discipline, awareness of the power of critical thinking and creative approaches to evaluate emerging issues.",
  },
  {
    id: "WK9",
    title: "Ethics and inclusion",
    text: "Ethics, inclusive behaviour and conduct. Knowledge of professional ethics, responsibilities and norms of engineering practice. Awareness of the need for diversity by reason of ethnicity, gender, age, physical ability and so on, with mutual understanding and respect, and of inclusive attitudes.",
  },
];

export interface ProgrammeOutcome {
  id: string;
  title: string;
  text: string;
  /** Knowledge areas (WK) the outcome draws on. */
  knowledge: string[];
}

export const programmeOutcomes: ProgrammeOutcome[] = [
  {
    id: "PO1",
    title: "Engineering knowledge",
    text: "Apply knowledge of mathematics, natural science, computing, engineering fundamentals and an engineering specialisation to develop solutions to complex engineering problems.",
    knowledge: ["WK1", "WK2", "WK3", "WK4"],
  },
  {
    id: "PO2",
    title: "Problem analysis",
    text: "Identify, formulate, review research literature and analyse complex engineering problems, reaching substantiated conclusions with consideration for sustainable development.",
    knowledge: ["WK1", "WK2", "WK3", "WK4"],
  },
  {
    id: "PO3",
    title: "Design and development of solutions",
    text: "Design creative solutions for complex engineering problems and design or develop systems, components and processes that meet identified needs, with consideration for public health and safety, whole-life cost, net zero carbon, culture, society and the environment.",
    knowledge: ["WK5"],
  },
  {
    id: "PO4",
    title: "Investigation of complex problems",
    text: "Investigate complex engineering problems using research-based knowledge, including design of experiments, modelling, and analysis and interpretation of data, to reach valid conclusions.",
    knowledge: ["WK8"],
  },
  {
    id: "PO5",
    title: "Engineering tool usage",
    text: "Create, select and apply suitable techniques, resources and modern engineering and IT tools, including prediction and modelling, recognising their limits, to solve complex engineering problems.",
    knowledge: ["WK2", "WK6"],
  },
  {
    id: "PO6",
    title: "The engineer and the world",
    text: "Analyse and evaluate the societal and environmental aspects of solving complex engineering problems, and their impact on sustainability with reference to economy, health, safety, legal framework, culture and environment.",
    knowledge: ["WK1", "WK5", "WK7"],
  },
  {
    id: "PO7",
    title: "Ethics",
    text: "Apply ethical principles and commit to professional ethics, human values, diversity and inclusion; adhere to national and international laws.",
    knowledge: ["WK9"],
  },
  {
    id: "PO8",
    title: "Individual and collaborative teamwork",
    text: "Work effectively as an individual, and as a member or leader of diverse and multidisciplinary teams.",
    knowledge: [],
  },
  {
    id: "PO9",
    title: "Communication",
    text: "Communicate effectively and inclusively with engineers and society at large: write reports and design documents and give presentations that take account of cultural, language and learning differences.",
    knowledge: [],
  },
  {
    id: "PO10",
    title: "Project management and finance",
    text: "Apply engineering management principles and economic decision-making to one's own work, as a member and leader of a team, and to manage projects in multidisciplinary settings.",
    knowledge: [],
  },
  {
    id: "PO11",
    title: "Life-long learning",
    text: "Recognise the need for, and be ready and able to pursue, independent and life-long learning, adapt to new and emerging technologies, and think critically about technological change.",
    knowledge: ["WK8"],
  },
];

/** How the outcomes are set: who takes part, who decides. */
export const definingProcesses: { title: string; outcome: string; text: string; stakeholders: string[]; decidedBy: string }[] = [
  {
    title: "Defining PSOs",
    outcome: "Programme Specific Outcomes",
    text: "The programme assessment committee sets each programme's specific outcomes after a brainstorming session with its stakeholders.",
    stakeholders: ["Students", "Faculty", "Alumni", "Employers"],
    decidedBy: "Programme assessment committee",
  },
  {
    title: "Defining PEOs",
    outcome: "Programme Educational Objectives",
    text: "Each department defines its educational objectives through a structured process led by its stakeholders.",
    stakeholders: ["Students", "Faculty", "Alumni", "Parents", "Prospective employers"],
    decidedBy: "Departmental Advisory Committee and the assessment committee",
  },
];
