/**
 * NEP 2020 page content. The policy text follows the sister site's page, reworded for PCE; the
 * college's own steps come from its profile sheet. Committee lists, the implementation timeline
 * and activity records are to be added.
 */
import type { IconName } from "@/components/ui/Icon";
import { images } from "@/lib/images";

export const nepHero = {
  title: "National Education Policy 2020",
  description: "How Poornima College of Engineering puts NEP 2020 into practice, from flexible credits to the Indian Knowledge System.",
  image: images.campus.lawn,
  imageAlt: "Lawn in front of the PCE academic buildings",
};

export const nepOverview = {
  lead: "NEP 2020 sets out an education system rooted in India that helps turn the country into a fair and lively knowledge society, with high-quality education open to everyone.",
  paragraphs: [
    "PCE shapes both its academics and its administration around the policy, so that every student develops as a whole person and not only as an engineer.",
    "The college follows the Curriculum and Credit Framework for Undergraduate Programmes set by NEP 2020 and the UGC. It puts the learner at the centre and gives students room to choose multidisciplinary, intradisciplinary and skill-based courses that match their interests.",
  ],
};

/** What PCE has already done under the policy (from the college profile). */
export const pceSteps: { year?: string; text: string }[] = [
  { year: "2021", text: "First institute in Rajasthan to implement NEP 2020, with a B.Tech taught in a regional language." },
  { text: "Every B.Tech curriculum redesigned for the policy." },
  { text: "NPTEL and MOOC courses count towards the degree as credits." },
  { text: "Minor degrees alongside the main programme." },
  { text: "Internships from the first year." },
];

export const keyFeatures: { title: string; icon: IconName }[] = [
  { title: "Multidisciplinary, holistic education", icon: "network" },
  { title: "Freedom to choose subjects", icon: "book" },
  { title: "Vocational education built in", icon: "hardHat" },
  { title: "Critical thinking and creativity", icon: "lightbulb" },
  { title: "Technology in teaching", icon: "cpu" },
];

/** The areas the college works on under the policy. */
export const reformAreas: { title: string; icon: IconName }[] = [
  { title: "Stronger curriculum", icon: "book" },
  { title: "Skill development", icon: "cog" },
  { title: "Technology in education", icon: "cpu" },
  { title: "Faculty training", icon: "users" },
  { title: "Research and innovation", icon: "flask" },
  { title: "Inclusive education", icon: "heartHandshake" },
  { title: "Multiple entry and exit", icon: "trendingUp" },
  { title: "Global collaboration", icon: "globe" },
  { title: "Infrastructure", icon: "building" },
  { title: "Community engagement", icon: "handshake" },
  { title: "Monitoring and feedback", icon: "chart" },
  { title: "Programmes in a regional language", icon: "megaphone" },
  { title: "Programmes in the Indian Knowledge System", icon: "library" },
];

export const iks = {
  thrust:
    "For a long time, Indian education leaned on Western ways of seeing and set aside knowledge that began in India. The Indian Knowledge System (IKS) restores the balance: it pairs knowledge with skill, so graduates can create new knowledge, use it wisely and apply it well. The tradition cares about how we come to know, not only what we know.",
  paragraphs: [
    "IKS is a large and detailed body of learning, recorded in Sanskrit, Pali, Prakrit and many other Indian languages. It classifies knowledge from first principles through the sciences, engineering and technology to the humanities and social sciences, and its disciplines connect to one another rather than standing apart.",
    "Its branches include astronomy, which tracked the planets with striking accuracy; Ayurveda and Yoga, complete systems of health and well-being; and mathematics, which gave the world zero and early algorithms. The eighteen Vidya Sthanas, the classical centres of learning, show how broad and interdisciplinary this education was.",
    "Today this knowledge is more than history. It gives India a distinct voice in knowledge diplomacy, opens conversations across cultures, and offers sustainable answers to present-day problems.",
  ],
  branches: ["Astronomy", "Ayurveda & Yoga", "Mathematics", "Engineering", "Humanities", "Social sciences"],
};

export const implementation =
  "PCE is affiliated to Rajasthan Technical University, Kota, and teaches engineering across computer science, artificial intelligence, data science, electronics, electrical, civil and mechanical engineering. It encourages students and faculty to work across disciplines and ties its vision to NEP 2020 so that learners grow as whole people.";

export const studentBenefits: { title: string; icon: IconName }[] = [
  { title: "Flexible paths through the degree", icon: "trendingUp" },
  { title: "Skill certification", icon: "award" },
  { title: "Multidisciplinary choices", icon: "network" },
  { title: "Engineering in a regional language", icon: "megaphone" },
  { title: "Exposure to the Indian Knowledge System", icon: "library" },
  { title: "Readiness for a career", icon: "briefcase" },
  { title: "NPTEL-SWAYAM and Coursera courses", icon: "globe" },
  { title: "Clubs for all-round growth", icon: "users" },
];

export const saarthi = {
  intro:
    "To help students take part in the reforms and know what they mean for them, the UGC set up NEP SAARTHI on campuses. SAARTHIs are student ambassadors for the policy at PCE.",
  groups: [
    {
      title: "Objectives",
      icon: "eye" as IconName,
      items: [
        "Make students on campus aware of NEP 2020 and its initiatives",
        "Encourage students to take an active part in putting them into practice",
        "Give the UGC feedback on how the initiatives are working",
      ],
    },
    {
      title: "Role",
      icon: "megaphone" as IconName,
      items: [
        "Act as ambassadors for NEP 2020",
        "Build awareness of the policy",
        "Share news of its initiatives, including on social media",
        "Collect feedback from students to improve how it is carried out",
      ],
    },
    {
      title: "Responsibilities",
      icon: "clipboard" as IconName,
      items: [
        "Run awareness drives on new NEP initiatives",
        "Connect with student groups",
        "Start real conversations among students, faculty and staff",
        "Plan events, debates, discussions, competitions and quizzes",
        "Set up NEP help desks at college fests",
      ],
    },
  ],
};

export const digitalInitiatives: { title: string; icon: IconName; items: string[] }[] = [
  {
    title: "Online learning",
    icon: "globe",
    items: ["NPTEL-SWAYAM MOOCs in the curriculum", "Coursera courses", "Digital course content", "Interactive online sessions"],
  },
  {
    title: "Technology in the classroom",
    icon: "cpu",
    items: ["Smart classrooms", "Virtual laboratories", "AI-powered learning tools", "Digital assessment"],
  },
  {
    title: "Student support",
    icon: "users",
    items: ["Academic Bank of Credits", "Digital portfolios", "Online mentoring", "Career guidance"],
  },
];

export const commitment =
  "PCE is committed to an education that gives students the knowledge, skills, values and mindset to do well in their careers and to give back to society. Working to NEP 2020 makes that education more inclusive, more flexible and more relevant to the world.";
