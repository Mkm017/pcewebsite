/**
 * Sponsoring body content. The Society's text is shared with the sister sites; the
 * leaders' messages are the sister site's, with the institute's name and years changed for PCE (founded 2000).
 */
import { images } from "@/lib/images";
import type { IconName } from "@/components/ui/Icon";

export const sponsoringBodyHero = {
  title: "Sponsoring Body",
  description: "Discover who we are and what makes Poornima College of Engineering a centre of excellence.",
  image: images.campus.plaza,
  imageAlt: "Central plaza and academic blocks of the PCE campus",
};

export const aboutSes = {
  title: "About Shanti Education Society",
  subtitle: "Building tomorrow's leaders",
  tagline: "Transforming education since 1999 with innovation, excellence and an unwavering commitment to student success.",
  paragraphs: [
    "Founded in 1999, Shanti Education Society (SES) is a renowned non-profit organisation based in Jaipur, Rajasthan, dedicated to promoting excellence in education. SES was established with the vision of transforming young minds into responsible citizens and skilled professionals who can contribute meaningfully to society.",
    "Under the leadership of visionary educationists, SES has emerged as a driving force in higher education, setting benchmarks for quality, innovation and commitment. The Society is best known for founding some of Jaipur's most reputed educational institutions.",
  ],
  image: images.campus.gate,
  imageAlt: "Main gate and academic blocks of Poornima College of Engineering",
  imageCaption: "PCE is accredited with grade A+ by NAAC",
  exploreMoreHref: "https://drive.google.com/file/d/1mb6gxo7QAE1ViqF2C1lNAQvD5KuY2v_O/view?usp=sharing",
  stats: [
    { value: "25+", label: "Years of excellence", icon: "calendar" },
    { value: "3", label: "Premier institutions", icon: "landmark" },
    { value: "15,000+", label: "Alumni network", icon: "users" },
    { value: "50+", label: "Industry partners", icon: "handshake" },
  ] satisfies { value: string; label: string; icon: IconName }[],
};

export const sesVision =
  "To be a beacon of educational excellence, fostering innovation, inclusivity and integrity while shaping future leaders and professionals who will inspire positive change in the world.";

export const sesMission =
  "Shanti Education Society strives to empower youth through holistic education that blends academic rigour with ethical values and leadership qualities. Our mission is to create learning environments that nurture critical thinking, creativity and a strong sense of social responsibility.";

export const sesFounded = { year: "1999", place: "Jaipur, Rajasthan", type: "Non-profit society" };

export interface SesInstitution {
  year: string;
  name: string;
  short: string;
  description: string;
  /** This website's own college. */
  current?: boolean;
}

/** The institutions the Society founded, in the order they opened. */
export const institutionsUnderSes: SesInstitution[] = [
  {
    year: "2000",
    name: "Poornima College of Engineering",
    short: "PCE",
    description: "Known for its strong academic programmes and industry-linked initiatives in engineering.",
    current: true,
  },
  {
    year: "2007",
    name: "Poornima Institute of Engineering & Technology",
    short: "PIET",
    description: "Delivers quality technical education aligned with global standards.",
  },
  {
    year: "2012",
    name: "Poornima University",
    short: "PU",
    description: "A UGC-recognised private university offering engineering, management, design, architecture, hospitality and science.",
  },
];

export const scholarshipsUnderSes = {
  intro: "SES is deeply committed to rewarding academic excellence and encouraging merit through a variety of scholarship programmes.",
  items: [
    { title: "Shanti Education Scholarship", icon: "award" },
    { title: "President's Scholarship", icon: "trophy" },
    { title: "Sports Scholarship", icon: "dumbbell" },
    { title: "Entrance Exam Scholarships", icon: "clipboard" },
  ] satisfies { title: string; icon: IconName }[],
  note: "Through these initiatives, SES ensures that deserving students can pursue their dreams without financial barriers.",
};

export interface LeadershipMessage {
  id: string;
  title: string;
  name: string;
  position: string;
  paragraphs: string[];
  signature: string[];
}

/*
 * The year counts below are for the 2026–27 session: PCE opened in 2000, so this is its 27th year.
 * Update them each session.
 */
export const leadershipMessages: LeadershipMessage[] = [
  {
    id: "chairman",
    title: "From the desk of the Chairman",
    name: "Sh. Shashikant Singhi",
    position: "Chairman, Poornima Group",
paragraphs: [
      "A deep sense of appreciation, gratitude and joy surge through my heart as I greet you into the 27th year of existence of Poornima College of Engineering and its service to the nation. As I reminiscence over the 26 glorious years of PCE's growth, my heart fills with love, admiration and pride for the fertile soil which the College provides to the young technocrats who enter its portals to leave as responsible human beings as well as engineers. True to its motto \"Gyanam Bina na kimapi Sadhyam\" PCE always aspires to AIM HIGH, scaling great heights in its quest for EXCELLENCE in imparting human, intellectual, spiritual and moral formation to the students.",
      "Having successfully crossed the various hurdles encountered on the way of its growth, PCE has grown in stature and strength today, and has become one of the finest educational institutions working dedicatedly in the pursuit of knowledge and excellence. To respond effectively and creatively to the crying needs of today's society we focus on an educational program which revolves around equipping our students with such qualities of head and heart that they confidently plunge into any field of activity which is socially USEFUL, intellectually ELEVATING and spiritually ENNOBLING. In an environment where everything is measured by the yardstick of success and outcome, we train our students to think logically, systematically & analytically, so that having faced the emerging technical, economic, social, political and cultural and changes arising from globalization, they may move towards their goals with focused VISION and OBJECTIVE.",
      "Today PCE is not just a college but is a FAMILY in which the educational community, the management, staff, students, parents and alumni work together to foster this FAMILY SPIRIT. The entire atmosphere of PCE is permeated by this spirit, which promotes collaboration and cooperation leading to a human family of peace and harmony. With this spirit guiding us, we have made a deep impact in creating GOODWILL among all sections of society. I would like to make a special mention of the contribution of our ALUMNI in inspiring, motivating and encouraging our students. Be it any walk of life, there are towering POORNIMITES who are known for their competence and high levels of achievement, making a QUALITATIVE DIFFERENCE in today's world, at the state, national and international levels.",
      "In the words of our great visionary Hon'ble Ex. President of India Late Dr. APJ Abdul Kalam: \"Learning gives creativity, Creativity leads to thinking, Thinking provides knowledge, and Knowledge makes you great.\"",
      "May the QUALITY EDUCATION we impart to our students in PCE, ENLIGHTEN their minds and ENTHUSE their hearts towards always AIMING HIGH.",
    ],

    signature: ["JAI JAI POORNIMA SANSTHAN", "JAI HIND"],
  },
  {
    id: "director",
    title: "From the desk of the Director",
    name: "Ar. Rahul Singhi",
    position: "Director, Poornima Group",
paragraphs: [
      "In the present times technology and innovation are not merely a demand or desire, but they have become the foundation for our lifestyle and society. With an impressive campus and well equipped infrastructure, Poornima College of Engineering which was established in the year 2000 under the aegis of Shanti Education Society, provides an academic environment which is unique, amiable and interactive.",
      "We here at Poornima, recognize the abilities of our students very well and adequately educate and prepare them to harness their potential to the most and to evolve into not only successful professionals but also ethical citizens. We continuously strive for disciplined learning, research, creation and innovation. We incorporate lessons and exercises that urge the students to take care of genuine issues utilizing accessible technologies across their undergraduate educational program and proffer the society globally. We are likewise advancing learning both inside and outside the classroom. We nurture the academic skills, fine-tune the aesthetic senses and work towards building a holistic culture that values the individuality of each student. Our emphasis stays on advancing effective, certain and proficient technocrats and business visionaries with worldwide reasoning and cutting edge outlook that will add to country's progress with synchronous confidence in corporate morals.",
      "I am sure you will be pleased to go through our website and the available information will prove useful and productive for you. I also invite you to visit our campus and see with your own eyes how it stands different from others.",
      "I look forward to welcome you to Poornima College of Engineering and assure you that you will have a brilliant educational experience which will enable you to achieve your dreams and passion.",
    ],

    signature: ["JAI JAI POORNIMA SANSTHAN", "JAI HIND"],
  },
];

export const sponsoringBodyCta = {
  title: "Join our educational journey",
  description: "Be part of an institution that has been shaping futures and creating leaders for over two decades.",
  primaryAction: { label: "Learn more about us", href: "/about" },
  secondaryAction: { label: "Board of Governors", href: "/about/board-of-governors" },
};
