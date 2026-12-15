import type { Stat } from "@/types/content";

export const sponsoringBodyHero = {
  title: "Sponsoring Body",
  description: "Discover who we are and what makes Poornima Institute a center of excellence.",
  image: "https://www.poornimainstitute.edu.in/images/fc/PIET%20Campus%20(1).webp",
  imageAlt: "Campus view of Poornima Institute",
};

export const sesBanner = {
  title: "Shanti Education Society",
  description:
    "Transforming education since 1999 with innovation, excellence, and unwavering commitment to student success",
  stats: [
    { value: "25+", label: "Years of Excellence", icon: "calendar" },
    { value: "3", label: "Premier Institutions", icon: "landmark" },
    { value: "15,000+", label: "Alumni Network", icon: "users" },
    { value: "50+", label: "Industry Partners", icon: "handshake" },
  ] satisfies Stat[],
};

export const aboutSes = {
  title: "About Shanti Education Society",
  subtitle: "Building Tomorrow's Leaders",
  image:
    "https://internationalbudget.org/wp-content/uploads/https___www.imagesofempowerment.org_wp-content_uploads_packard_pb_india_11.14_fullrelease003a.jpg",
  imageAlt: "College Overview Image",
  imageCaption: "Accredited with Grade 'A' by NAAC",
  highlightPhrase: "Shanti Education Society (SES)",
  paragraphs: [
    "Founded in 1999, Shanti Education Society (SES) is a renowned non-profit organization based in Jaipur, Rajasthan, dedicated to promoting excellence in education. SES was established with the vision of transforming young minds into responsible citizens and skilled professionals who can contribute meaningfully to society.",
    "Under the leadership of visionary educationists, SES has emerged as a driving force in higher education, setting benchmarks for quality, innovation, and commitment. The Society is best known for founding some of Jaipur's most reputed educational institutions.",
  ],
  badges: [
    { label: "NAAC Grade 'A'", icon: "award" as const },
    { label: "25+ Years Excellence", icon: "trophy" as const },
    { label: "15,000+ Alumni", icon: "graduation" as const },
  ],
  exploreMoreHref: "https://drive.google.com/file/d/1mb6gxo7QAE1ViqF2C1lNAQvD5KuY2v_O/view?usp=sharing",
};

export const sesVision =
  "To be a beacon of educational excellence, fostering innovation, inclusivity, and integrity while shaping future leaders and professionals who will inspire positive change in the world.";

export const sesMission =
  "Shanti Education Society strives to empower youth through holistic education that blends academic rigor with ethical values and leadership qualities. Our mission is to create learning environments that nurture critical thinking, creativity, and a strong sense of social responsibility.";

export const institutionsUnderSes = [
  {
    name: "Poornima College of Engineering (PCE):",
    description: "Established in 2000, PCE is known for its strong academic programs and industry-linked initiatives in engineering.",
  },
  {
    name: "Poornima Institute of Engineering & Technology (PIET):",
    description: "Founded in 2007, PIET delivers quality technical education aligned with global standards.",
  },
  {
    name: "Poornima University (PU):",
    description:
      "A UGC-recognized private university established in 2012, offering programs in engineering, management, design, architecture, hospitality, and science.",
  },
];

export const scholarshipsUnderSes = {
  intro: "SES is deeply committed to rewarding academic excellence and encouraging merit through a variety of scholarship programs, including:",
  items: [
    "Shanti Education Scholarship",
    "President's Scholarship",
    "Sports Scholarship",
    "Entrance Exam Scholarships",
  ],
  note: "Through these initiatives, SES ensures that deserving students can pursue their dreams without financial barriers.",
};

export interface LeadershipMessage {
  id: number;
  title: string;
  name: string;
  position: string;
  image: string;
  paragraphs: string[];
  signature: string[];
}

export const leadershipMessages: LeadershipMessage[] = [
  {
    id: 1,
    title: "From the desk of Chairman",
    name: "Sh. Shashikant Singhi",
    position: "Chairman, Poornima Group",
    image: "https://www.poornimainstitute.edu.in/images/messages/chairperson.png",
    paragraphs: [
      "A deep sense of appreciation, gratitude and joy surge through my heart as I greet you into the 16th year of existence of Poornima Institute of Engineering & Technology and its service to the nation. As I reminiscence over the 15 glorious years of PIET's growth, my heart fills with love, admiration and pride for the fertile soil which the College provides to the young technocrats who enter its portals to leave as responsible human beings as well as engineers. True to its motto \"Gyanam Bina na kimapi Sadhyam\" PIET always aspires to AIM HIGH, scaling great heights in its quest for EXCELLENCE in imparting human, intellectual, spiritual and moral formation to the students.",
      "Having successfully crossed the various hurdles encountered on the way of its growth, PIET has grown in stature and strength today, and has become one of the finest educational institutions working dedicatedly in the pursuit of knowledge and excellence. To respond effectively and creatively to the crying needs of today's society we focus on an educational program which revolves around equipping our students with such qualities of head and heart that they confidently plunge into any field of activity which is socially USEFUL, intellectually ELEVATING and spiritually ENNOBLING. In an environment where everything is measured by the yardstick of success and outcome, we train our students to think logically, systematically & analytically, so that having faced the emerging technical, economic, social, political and cultural and changes arising from globalization, they may move towards their goals with focused VISION and OBJECTIVE.",
      "Today PIET is not just a college but is a FAMILY in which the educational community, the management, staff, students, parents and alumni work together to foster this FAMILY SPIRIT. The entire atmosphere of PIET is permeated by this spirit, which promotes collaboration and cooperation leading to a human family of peace and harmony. With this spirit guiding us, we have made a deep impact in creating GOODWILL among all sections of society. I would like to make a special mention of the contribution of our ALUMNI in inspiring, motivating and encouraging our students. Be it any walk of life, there are towering POORNIMITES who are known for their competence and high levels of achievement, making a QUALITATIVE DIFFERENCE in today's world, at the state, national and international levels.",
      "In the words of our great visionary Hon'ble Ex. President of India Late Dr. APJ Abdul Kalam: \"Learning gives creativity, Creativity leads to thinking, Thinking provides knowledge, and Knowledge makes you great.\"",
      "May the QUALITY EDUCATION we impart to our students in PIET, ENLIGHTEN their minds and ENTHUSE their hearts towards always AIMING HIGH.",
    ],
    signature: ["JAI JAI POORNIMA SANSTHAN", "JAI HIND"],
  },
  {
    id: 2,
    title: "From the desk of Director",
    name: "Ar. Rahul Singhi",
    position: "Director, Poornima Group",
    image: "https://www.poornimainstitute.edu.in/images/messages/dir.jpg",
    paragraphs: [
      "In the present times technology and innovation are not merely a demand or desire, but they have become the foundation for our lifestyle and society. With an impressive campus and well equipped infrastructure, Poornima Institute of Engineering and Technology which was established in the year 2007 under the aegis of Shanti Education Society, provides an academic environment which is unique, amiable and interactive.",
      "We here at Poornima, recognize the abilities of our students very well and adequately educate and prepare them to harness their potential to the most and to evolve into not only successful professionals but also ethical citizens. We continuously strive for disciplined learning, research, creation and innovation. We incorporate lessons and exercises that urge the students to take care of genuine issues utilizing accessible technologies across their undergraduate educational program and proffer the society globally. We are likewise advancing learning both inside and outside the classroom. We nurture the academic skills, fine-tune the aesthetic senses and work towards building a holistic culture that values the individuality of each student. Our emphasis stays on advancing effective, certain and proficient technocrats and business visionaries with worldwide reasoning and cutting edge outlook that will add to country's progress with synchronous confidence in corporate morals.",
      "I am sure you will be pleased to go through our website and the available information will prove useful and productive for you. I also invite you to visit our campus and see with your own eyes how it stands different from others.",
      "I look forward to welcome you to Poornima Institute of Engineering & Technology and assure you that you will have a brilliant educational experience which will enable you to achieve your dreams and passion.",
    ],
    signature: ["JAI JAI POORNIMA SANSTHAN", "JAI HIND"],
  },
];

export const sponsoringBodyCta = {
  title: "Join Our Educational Journey",
  description: "Be part of an institution that has been shaping futures and creating leaders for over two decades",
  primaryAction: { label: "Learn More About Us", href: "/about/about-pce" },
  secondaryLabel: "Join Alumni Network",
};
