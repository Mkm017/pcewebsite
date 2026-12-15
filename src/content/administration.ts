/**
 * Administration: the college's officers (with their profiles) and the management team.
 */
import { images } from "@/lib/images";

export interface Officer {
  slug: string;
  /** Office as named in the menu. */
  office: string;
  name: string;
  designation: string;
  /** Portrait; without one a monogram is shown. */
  photo?: string;
  /** One line on what the office does. */
  summary: string;
  /** Profile text. Empty until it is published. */
  paragraphs: string[];
  /** Three headline figures for the profile banner. */
  highlights?: { value: string; label: string }[];
  education?: { degree: string; institution?: string; year?: string }[];
  /** Career steps, oldest first. */
  career?: { year?: string; role: string; place: string }[];
  expertise?: string[];
  memberships?: string[];
}



/** In the order of the Administration menu. */
export const officers: Officer[] = [
  {
    slug: "principal",
    office: "Principal",
    name: "Prof. (Dr.) Mahesh M. Bundele",
    designation: "Principal & Director",
    photo: images.people.principal,
    summary: "The Principal leads the college's academic and administrative work.",
    highlights: [
      { value: "30+", label: "Years of teaching" },
      { value: "60+", label: "Research papers" },
      { value: "2018", label: "Leading PCE since" },
    ],
    education: [
      { degree: "B.E., Electronics and Power Engineering", institution: "Nagpur University", year: "1986" },
      { degree: "Master's, Electrical Power Systems", institution: "Amravati University", year: "1990" },
      { degree: "Ph.D., Computer Science & Engineering", institution: "Amravati University" },
    ],
    career: [
      { year: "1986", role: "Lecturer in Electronics", place: "Babasaheb Naik College of Engineering, Pusad" },
      { year: "1993", role: "Assistant Professor", place: "Babasaheb Naik College of Engineering, Pusad" },
      { year: "2006", role: "Professor and Head, Computer Science & IT", place: "Babasaheb Naik College of Engineering, Pusad" },
      { year: "2011", role: "Principal", place: "Babasaheb Naik College of Engineering, Pusad" },
      { year: "2011–2018", role: "Dean (Research & Development)", place: "Poornima University, Jaipur" },
      { year: "2018", role: "Principal & Director", place: "Poornima College of Engineering, Jaipur" },
    ],
    expertise: ["Wearable and pervasive computing", "Artificial intelligence", "Wireless sensor networks", "Smart grids and micro-grids"],
    memberships: [
      "Senior Member, IEEE",
      "Life Member, ISTE",
      "Life Member, IEI",
      "Member, ACM; Vice Chair, Jaipur ACM Professional Chapter",
      "Standing Committee Member, Technical and Professional Activities, IEEE Delhi Section",
    ],
    paragraphs: [
      "Prof. (Dr.) Mahesh M. Bundele is a highly accomplished academician, researcher, and administrator with more than three decades of teaching experience and seven years of dedicated research work. His academic journey began with a Bachelor’s degree in Electronics and Power Engineering (1986) from Nagpur University, after which he immediately entered the teaching profession as a Lecturer in Electronics at Babasaheb Naik College of Engineering, Pusad. He pursued his Master’s in Electrical Power Systems from Amravati University (1990) and soon after rose through the academic ranks, being appointed Assistant Professor in 1993 and later promoted as Professor and Head of Computer Science & IT in 2006.",
      "Dr. Bundele earned his Doctoral degree in Computer Science & Engineering from Amravati University, focusing his research on the Design and Implementation of Wearable Computing Systems for the Prevention of Road Accidents. His research has significantly contributed to the domains of wearable and pervasive computing, artificial intelligence, wireless sensor networks, smart grids, and micro-grids, and he continues to mentor students in cutting-edge projects addressing societal and industrial challenges.",
      "Throughout his career, he has held numerous leadership roles. In March 2011, he was appointed as Principal of Babasaheb Naik College of Engineering, Pusad, where he successfully guided the institution’s academic and administrative progress. From 2011 to 2018, he served as Dean (Research & Development) at Poornima University, Jaipur, where he established unique R&D processes for postgraduate and doctoral programs, introduced innovative academic policies, and created a strong foundation for research culture at the university. Since September 2018, he has been serving as the Principal & Director of Poornima College of Engineering (PCE), Jaipur, where he has implemented Outcome-Based Education (OBE), modernized teaching-learning methodologies, and strengthened the institute’s reputation as a centre of academic excellence and innovation.",
      "Dr. Bundele’s contributions extend beyond the classroom and administrative offices. He has published more than 60 research papers in reputed national and international journals and conferences, delivered keynote addresses at global platforms, and chaired several international conferences organized in collaboration with IEEE, ACM, Elsevier, and Springer. His active involvement in research includes projects on Indian Rail crack detection and monitoring, microgrid design for unelectrified villages, and AI-driven wearable technologies for healthcare and safety.",
      "He is a Senior Member of IEEE, a Life Member of ISTE and IEI, and a Member of ACM, where he currently serves as the Vice Chair of the Jaipur ACM Professional Chapter. Within IEEE, he has made notable contributions as Secretary and Membership Development Chair of the IEEE Rajasthan Subsection, and he is presently a Standing Committee Member for Technical and Professional Activities at IEEE Delhi Section.",
      "Under his leadership, Poornima College of Engineering has attained several remarkable milestones. The institution has been awarded the prestigious NAAC A+ accreditation, affirming its commitment to academic quality and holistic education. Additionally, in 2024–25, PCE was approved for the AICTE IDEA Lab with a grant of ₹90 lakh, a recognition that places PCE among leading institutions fostering innovation, entrepreneurship, and industry linkages. The IDEA Lab serves as a platform for students to transform creative ideas into real-world products, services, and start-ups, thereby enriching their learning experience.",
      "With his vision, dedication, and dynamic leadership, Prof. (Dr.) Mahesh M. Bundele continues to guide Poornima College of Engineering towards academic distinction, impactful research, and societal contribution. His career stands as an inspiration for students and faculty alike, reflecting a commitment to excellence, innovation, and nation-building.",
    ],
  },
  {
    slug: "vice-principal",
    office: "Vice Principal",
    name: "Dr. Pankaj Dhemla",
    designation: "Vice Principal",
    photo: images.people.vicePrincipal,
    summary: "The Vice Principal supports the Principal in running the college's academic programmes.",
    highlights: [
      { value: "15+", label: "Years in industry" },
      { value: "55+", label: "Road safety audits of highways" },
      { value: "2009", label: "With the Poornima Group since" },
    ],
    education: [
      { degree: "B.E., Civil Engineering", institution: "M.B.M. Engineering College, Jodhpur", year: "1993" },
      { degree: "Master's, Transportation Engineering", institution: "MNIT Jaipur", year: "2014" },
      { degree: "Ph.D.", institution: "MNIT Jaipur", year: "2022" },
    ],
    career: [
      { year: "1993", role: "Engineer, 15+ years in industry", place: "STP Ltd., Silicon Industries India Ltd., ICI India Ltd., Kotak Mahindra Group" },
      { year: "2009", role: "Joined the Poornima Group", place: "Set up the Civil Engineering departments at PGI, PIET and Poornima University" },
      { role: "Vice Principal", place: "Poornima College of Engineering, Jaipur" },
    ],
    expertise: ["Transportation engineering", "Lightweight concrete", "Road safety", "Geotechnical engineering", "Remote sensing & GIS"],
    memberships: ["Certified Road Safety Auditor, Indian Road Congress", "Member, ISG", "Member, IE", "Member, IGBC"],
    paragraphs: [
      "Dr. Pankaj Dhemla, an accomplished academician and professional, holds a Bachelor of Engineering degree in Civil Engineering from M.B.M. Engineering College, Jodhpur, conferred in 1993. His career began in the industry, where he gained over 15 years of valuable experience while working with renowned organizations such as STP Ltd., Silicon Industries India Ltd., ICI India Ltd., and Kotak Mahindra Group. This period of professional engagement enriched him with deep practical insights into engineering and infrastructure.",
      "In September 2009, Dr. Dhemla transitioned into academics by joining the Poornima Group, where he has since been instrumental in shaping the Civil Engineering discipline. He pursued higher education with dedication, completing his Master’s in Transportation Engineering from MNIT Jaipur in 2014 and earning his doctoral degree (Ph.D.) in December 2022 from MNIT Jaipur.",
      "At Poornima, Dr. Dhemla has played a pivotal role in establishing the Civil Engineering departments at Poornima Group of Institutions (PGI), Poornima Institute of Engineering and Technology (PIET), and Poornima University (PU). Under his guidance, fully equipped civil engineering laboratories were developed, providing students with industry-standard facilities. He has taught a wide spectrum of subjects, including Transportation Engineering, Geotechnical Engineering, Estimation and Costing, Building Material, Concrete Technology, Engineering Geology, Construction Practices and Remote sensing & GIS.",
      "Dr. Dhemla is also a certified Road Safety Auditor from the Indian Road Congress (IRC) and has conducted more than 55 road safety audits of national and state highways, offering vital recommendations prior to public use. His research interests focus on Lightweight Concrete (LWC) and Road Safety. A member of ISG, IE, and IGBC, he continues to contribute meaningfully to academia, research, and society.",
    ],
  },
  {
    slug: "iqac-coordinator",
    office: "IQAC Coordinator",
    name: "Prof. (Dr.) Narayan Lal Jain",
    designation: "IQAC Coordinator",
    photo: images.people.iqacCoordinator,
    summary: "The Internal Quality Assurance Cell plans and tracks quality across teaching, research and administration.",
    highlights: [
      { value: "20+", label: "Years in academics and administration" },
      { value: "IQAC", label: "Coordinator, quality assurance" },
      { value: "HoD", label: "Mechanical Engineering" },
    ],
    education: [
      { degree: "B.E., Mechanical Engineering", institution: "M.B.M. Engineering College, Jodhpur", year: "1997" },
      { degree: "M.Tech., Mechanical Engineering", institution: "MNIT Jaipur", year: "2011" },
      { degree: "Ph.D.", institution: "MNIT Jaipur", year: "2019" },
    ],
    career: [
      { role: "Lecturer", place: "Engineering institutions" },
      { role: "Associate Professor", place: "Engineering institutions" },
      { role: "Principal", place: "Engineering institutions" },
      { role: "Professor, Head of Mechanical Engineering and IQAC Coordinator", place: "Poornima College of Engineering, Jaipur" },
    ],
    expertise: ["Alternative fuels", "IC engines", "Renewable energy systems", "Sustainable mechanical innovation", "NAAC and NBA quality standards"],
    paragraphs: [
      "Dr. Narayan Lal Jain is a distinguished academician, researcher, and professor in Mechanical Engineering, currently serving as the IQAC Coordinator, Head of the Department of Mechanical Engineering, and Professor at Poornima College of Engineering, Jaipur. With over two decades of rich academic and administrative experience, he has made significant contributions in teaching, research, and institutional development.",
      "He earned his B.E. in Mechanical Engineering from M.B.M. Engineering College, Jodhpur in 1997, followed by an M.Tech. in Mechanical Engineering from Malaviya National Institute of Technology (MNIT), Jaipur in 2011, and later a Ph.D. from MNIT Jaipur in 2019.",
      "Over the years, Dr. Jain has held pivotal positions including Lecturer, Associate Professor, Principal, and Professor at reputed engineering institutions. His leadership has been instrumental in institution building, faculty development, strengthening laboratories, and fostering a vibrant research culture.",
      "His research interests span alternative fuels, IC engines, renewable energy systems, and sustainable mechanical innovations. He has guided numerous student projects, presented research papers at national and international platforms, and actively collaborates with academic and professional bodies.",
      "At Poornima College of Engineering, Dr. Jain plays a crucial role in ensuring academic excellence and continuous quality improvement. As IQAC Coordinator, he drives initiatives aligned with NAAC and NBA standards, nurturing a culture of accountability, innovation, and global benchmarking. His vision is to empower both students and faculty to realize their highest potential through academic rigor, research orientation, and professional growth.",
    ],
  },
  {
    slug: "registrar",
    office: "Registrar",
    name: "Dr. Gautam Singh",
    designation: "Registrar",
    summary: "The Registrar keeps the college's records and runs its administrative office.",
    // Photo and profile to come.
    paragraphs: [],
  },
  {
    slug: "chief-proctor",
    office: "Chief Proctor",
    name: "Dr. Amit Gupta",
    designation: "Chief Proctor & Associate Professor",
    photo: images.people.chiefProctor,
    summary: "The Chief Proctor keeps discipline on campus and looks after student welfare.",
    highlights: [
      { value: "20+", label: "Years of experience" },
      { value: "2019", label: "Chief Proctor since" },
      { value: "2024", label: "Ph.D. awarded" },
    ],
    education: [
      { degree: "B.Tech., Information Technology", institution: "University of Rajasthan", year: "2004" },
      { degree: "M.Tech., Information Technology", year: "2010" },
      { degree: "Ph.D.", institution: "Maharishi University of Information Technology", year: "2024" },
    ],
    career: [
      { year: "2004", role: "Joined the Poornima Group", place: "Teaching and administration" },
      { year: "2019", role: "Chief Proctor and Associate Professor", place: "Poornima College of Engineering, Jaipur" },
    ],
    expertise: ["Campus discipline", "Student welfare", "Conflict resolution", "Student council"],
    paragraphs: [
      "Dr. Amit Gupta, Chief Proctor and Associate Professor at Poornima College of Engineering, is instrumental in promoting discipline, harmony, and a student-friendly atmosphere on campus. A graduate in Information Technology from the University of Rajasthan (B.Tech. in 2004), he went on to complete his M.Tech. in IT in 2010 and successfully earned his Ph.D. from Maharishi University of Information Technology in October 2024, demonstrating his dedication to continuous academic and research growth.",
      "Having begun his professional journey with the Poornima Group soon after graduation, Dr. Gupta has significantly contributed to both the academic and administrative spheres of the institution. His balanced approach to teaching and management has been key to strengthening institutional excellence.",
      "With over 20 years of experience, he has skilfully handled student-related matters, fostered a culture of accountability, and resolved conflicts effectively. Recognized for his fairness and leadership, he was appointed Chief Proctor in 2019 and continues to uphold the core values of discipline and student welfare.",
    ],
  },
  {
    slug: "controller-of-examination",
    office: "Controller of Examination",
    name: "Prof. (Dr.) Pravin Sonwane",
    designation: "Controller of Examination",
    photo: images.people.controllerOfExamination,
    summary: "The Controller of Examination runs the college's examinations and results under its autonomous status.",
    highlights: [
      { value: "20+", label: "Years of experience" },
      { value: "2024", label: "Controller of Examination since" },
      { value: "2020", label: "Professor at PCE since" },
    ],
    education: [
      { degree: "B.E., Electronics and Power", institution: "Nagpur University", year: "1999" },
      { degree: "M.Tech., Integrated Power Systems", institution: "VNIT Nagpur", year: "2005" },
      { degree: "Ph.D., Electrical Engineering", institution: "Savitribai Phule Pune University", year: "2016" },
    ],
    career: [
      { role: "Professor, Head of Department and Dean (Academics)", place: "Universities and institutions" },
      { year: "2020", role: "Professor, Electrical Engineering", place: "Poornima College of Engineering, Jaipur" },
      { year: "2024", role: "Controller of Examination", place: "Poornima College of Engineering, Jaipur" },
    ],
    expertise: ["AI in power systems", "Electrical power distribution", "System reliability", "Smart grids"],
    paragraphs: [
      "Dr. Pravin Sonwane is a distinguished academician and an administrator, currently serving as the Professor and Controller of Examination at Poornima College of Engineering, Jaipur. With a career spanning over two decades, he brings with him a wealth of experience in teaching, research, and academic governance along with the administration.",
      "Dr. Sonwane completed his Ph.D. in Electrical Engineering from Savitribai Phule Pune University in 2016, and M.Tech. in Integrated Power Systems from VNIT Nagpur (2005) and B.E. in Electronics and Power from Nagpur University (1999). Over the years, he has held several key academic and administrative positions, including Professor, Head of department and Dean (Academics) in several reputed universities and institutions. He has been associated with Poornima College of Engineering as Professor in the Department of Electrical Engineering since 2020 and Controller of Examinations since 2024.",
      "An accomplished researcher, Dr. Sonwane has guided postgraduate and doctoral students and published extensively in reputed journals and international conferences. His research interests span in artificial intelligence in power systems, electrical power distribution, system reliability, and smart grids. He has also successfully executed funded projects, including collaborations with the Indian Air Force, ISTE, DST, etc.",
      "As Controller of Examination, Dr. Sonwane is committed to ensuring transparency, efficiency, and integrity in all academic assessment processes. With his strong administrative acumen and deep academic insight, he continues to contribute significantly to maintaining the high standards of academic evaluation and excellence at Poornima College of Engineering.",
    ],
  },
];

export const getOfficer = (slug: string) => officers.find((officer) => officer.slug === slug);

export interface TeamMember {
  name: string;
  /** Designation, exactly as the college lists it. */
  role: string;
  href?: string;
}

/** Management team, static for now. Designations are as the college lists them. */
export const collegeLeadership: TeamMember[] = [
  { name: "Dr. Mahesh Bundele", role: "Principal/Director (PCE)", href: "/administration/principal" },
  { name: "Dr. Pankaj Dhemla", role: "Vice Principal (PCE)", href: "/administration/vice-principal" },
  { name: "Dr. Gautam Singh", role: "Registrar", href: "/administration/registrar" },
  { name: "Dr. Praveen Sonwane", role: "Controller of Examination", href: "/administration/controller-of-examination" },
  { name: "Dr. Amit Gupta", role: "Chief Proctor & Advisor Student Council", href: "/administration/chief-proctor" },
];

export const coordinators: TeamMember[] = [
  { name: "Dr. Narayan Lal Jain", role: "Coordinator, IQAC", href: "/administration/iqac-coordinator" },
  { name: "Dr. Pankaj Ghakkar", role: "Co-Coordinator, IQAC" },
  { name: "Ms. Appoorva Bansal", role: "Coordinator, Website & Automation" },
  { name: "Dr. Shipli Jain", role: "Coordinator, Research & Development" },
  { name: "Dr. Pankaj Ghakkar", role: "Coordinator, OBE" },
  { name: "Dr. Rachit Saxena", role: "Coordinator, PIIC" },
  { name: "Dr. Pankaj Dhemla", role: "Coordinator, AICTE IDEA LAB" },
  { name: "Dr. Sanjay Kumawat", role: "Coordinator, ERP" },
  { name: "Dr. Manoj Sharma", role: "Coordinator, NSS" },
  { name: "Dr. Siddharth", role: "Coordinator, ISTE" },
  { name: "Dr. Piyusha Somvanshi", role: "Coordinator, ICC and Student Counsellor" },
  { name: "Mr. Brahmdutt Bohra", role: "Coordinator, YI" },
];

export interface Department {
  code: string;
  name: string;
  /** Head first, then deputy heads; `role` is the designation as listed. */
  members: TeamMember[];
}

export const departments: Department[] = [
  { code: "ME", name: "Mechanical Engineering", members: [{ name: "Dr. Narayan Lal Jain", role: "HoD (ME)" }] },
  {
    code: "CSE",
    name: "Computer Science & Engineering",
    members: [
      { name: "Mr. Manish Dubey", role: "HoD (CSE)" },
      { name: "Mr. Shirish Dubey", role: "Dy.HoD (CSE)" },
    ],
  },
  {
    code: "ADC",
    name: "Advance Computing",
    members: [
      { name: "Dr. Amol Saxena", role: "HoD (ADC)" },
      { name: "Dr. Kamlesh Gautam", role: "Dy.HoD (ADC)" },
    ],
  },
  { code: "CE", name: "Civil Engineering", members: [{ name: "Dr. Divya Prakash", role: "HoD (CE)" }] },
  { code: "IT", name: "Information Technology", members: [{ name: "Dr. Gajendra Rajawat", role: "HoD (IT)" }] },
  {
    code: "First Year",
    name: "First Year",
    members: [
      { name: "Dr. Preeti Kaushik", role: "HoD (First Year)" },
      { name: "Mr. Mukul Nama", role: "Dy.HoD (First Year)" },
      { name: "Dr. Ratnesh Sharma", role: "Dy.HoD (First Year)" },
    ],
  },
  { code: "EE", name: "Electrical Engineering", members: [{ name: "Dr. Gaurav Jain", role: "HoD (EE)" }] },
  { code: "ECE", name: "Electronics & Communication Engineering", members: [{ name: "Dr. Sandeep Gupta", role: "HoD (ECE)" }] },
];
