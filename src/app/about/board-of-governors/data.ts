import type { IconName } from "@/components/ui/Icon";
import { images } from "@/lib/images";

export interface TableColumn {
  label: string;
  key: string;
}

export type TableRow = Record<string, string>;

export interface GoverningCouncilYear {
  year: string;
  title: string;
  columns: TableColumn[];
  rows: TableRow[];
}

export const boardOfGovernorsHero = {
  title: "Board of Governors",
  description:
    "The Board of Governors that runs the college as an autonomous institute, and the Governing Councils that came before it.",
  image: images.campus.gate,
  imageAlt: "Main gate of Poornima College of Engineering",
};

export const officeOrder = {
  date: "24 August 2024",
  term: "5 years",
  body: "Following the grant of autonomous status to the college and Rajasthan Technical University, Kota notification RTU/Acad./F(17)04/Auto.Sta./2024/5892-99 of 20 July 2024, the Board of Governors below was constituted for five years, as per UGC guidelines.",
};

export interface Governor {
  name: string;
  /** Post and organisation. */
  role?: string;
  designation: "Chairman" | "Member" | "Member Secretary";
  /** Seat on the Board, as named in the office order. */
  seat: string;
}

export interface GovernorGroup {
  title: string;
  description: string;
  icon: IconName;
  members: Governor[];
}

/** Board of Governors, office order of 24 August 2024, grouped by how each seat is filled. */
export const boardOfGovernors: GovernorGroup[] = [
  {
    title: "Management",
    icon: "building",
    description: "Nominated by the Shanti Education Society, which runs the college.",
    members: [
      { name: "Shri Shashi Kant Singhi", role: "Chairman, Poornima Group", designation: "Chairman", seat: "Management" },
      { name: "Shri M.K.M. Shah", role: "Director General, Poornima Group", designation: "Member", seat: "Management" },
      { name: "Shri Hari Singh Shekhawat", role: "Director Infrastructure, Poornima Group", designation: "Member", seat: "Management" },
      { name: "Ar. Rahul Singhi", role: "Director, Poornima Group", designation: "Member", seat: "Management" },
      { name: "Mrs. Renu Singhi", role: "Advisor, Poornima Alumni Societies", designation: "Member", seat: "Management" },
    ],
  },
  {
    title: "From the college",
    icon: "graduation",
    description: "The Principal as Member Secretary, two senior teachers and an administrative officer.",
    members: [
      { name: "Dr. Mahesh Bundele", role: "Principal and Director, PCE", designation: "Member Secretary", seat: "Ex-officio" },
      { name: "Dr. Pankaj Dhemla", role: "Vice Principal, PCE", designation: "Member", seat: "Senior teacher, nominated by the Principal" },
      { name: "Dr. Pravin M. Sonwane", role: "Controller of Examinations, PCE", designation: "Member", seat: "Senior teacher, nominated by the Principal" },
      { name: "Dr. Devendra Kr. Somwanshi", role: "Registrar, PCE", designation: "Member", seat: "Administrative officer, nominated by the Principal" },
    ],
  },
  {
    title: "Experts and nominees",
    icon: "lightbulb",
    description: "An industrialist, an educationist, and the nominees of the State Government and the University.",
    members: [
      {
        name: "Shri Sunil Sinnarkar",
        role: "Managing Director (Founder and Owner), Ksolare Energy Private Limited, Pune",
        designation: "Member",
        seat: "Industrialist",
      },
      { name: "Dr. Rahul Banerjee", role: "Director (Vice Chancellor), LNMIIT, Jaipur", designation: "Member", seat: "Educationist" },
      { name: "Nomination awaited", designation: "Member", seat: "State Government nominee" },
      { name: "Nomination awaited", designation: "Member", seat: "University nominee" },
    ],
  },
  {
    title: "Invited members",
    icon: "handshake",
    description: "An alumni representative and industry experts invited to the Board.",
    members: [
      { name: "Mr. Ajar Mathur", role: "President, PCAS", designation: "Member", seat: "Alumni" },
      { name: "Mr. Subnesh Sharma", role: "Sr Director HR Strategy, VVDN Technologies", designation: "Member", seat: "Industry expert" },
      { name: "Mr. Anup Kacker", role: "Former Executive Director, SAE NIS", designation: "Member", seat: "Industry expert" },
      { name: "Mr. Preet Yadav", designation: "Member", seat: "Industry expert" },
    ],
  },
];

const standardGcColumns: TableColumn[] = [
  { label: "S.No.", key: "sno" },
  { label: "Position in GC", key: "position" },
  { label: "Nominated by", key: "nominatedBy" },
  { label: "Name", key: "name" },
  { label: "Remarks", key: "remarks" },
];

const gc2017Columns: TableColumn[] = [
  { label: "SN.", key: "sno" },
  { label: "Position in GC", key: "position" },
  { label: "Name", key: "name" },
  { label: "Category", key: "category" },
];

export const governingCouncilYears: GoverningCouncilYear[] = [
  {
    year: "2022-23",
    title: "List of Members of Governing Council 2022-23",
    columns: standardGcColumns,
    rows: [
      { sno: "1.", position: "Chairman", nominatedBy: "Nominated by Society", name: "Mr. Vineet Kashyap", remarks: "MD (BL Kashyap & Sons Ltd)" },
      { sno: "2.", position: "Member-1", nominatedBy: "Nominated by Society", name: "Sh. Shashikant Singhi", remarks: "Chairman, PG" },
      { sno: "3.", position: "Member-2", nominatedBy: "Nominated by Society", name: "Mr. MKM Shah", remarks: "Director (Admin & Finance), PG" },
      { sno: "4.", position: "Member-3", nominatedBy: "Nominated by Society", name: "Mr. Hari Singh Shekhawat", remarks: "Director (Infrastructure), PG" },
      { sno: "5.", position: "Member-4", nominatedBy: "Nominated by Society", name: "Ms. Dipti Lodha", remarks: "Chief TPO, PG" },
      { sno: "6.", position: "Member-5", nominatedBy: "Nominated by Society", name: "Dr. Neeraj Jain", remarks: "Dean (Admissions), PG" },
      { sno: "7.", position: "Member-6", nominatedBy: "Nominee of the Affiliating University", name: "Mr. Rahul Singhi", remarks: "Director, PG" },
      { sno: "8.", position: "Member-7", nominatedBy: "Nominee of the Affiliating University", name: "Dr. D.K. Palawalla", remarks: "Ex-Officio" },
      { sno: "9.", position: "Member-8", nominatedBy: "Nominee of the All India Council for Technical Education", name: "YTBD", remarks: "Ex-Officio" },
      { sno: "10.", position: "Member-9", nominatedBy: "Nominee of the State Government", name: "YTBD", remarks: "NOT DECIDED" },
      { sno: "11.", position: "Member-10", nominatedBy: "An Industrialist/ Technologist/Educationist from the Region nominated by the State Gov.", name: "YTBD", remarks: "NOT DECIDED" },
      { sno: "12.", position: "Member Secretary", nominatedBy: "Principal/Director of the Institution as Member Secretary.", name: "Dr. Mahesh M. Bundele", remarks: "Director, PCE" },
      { sno: "13.", position: "Member-11", nominatedBy: "Nominated by Institute", name: "Mr. Pankaj Dhemla", remarks: "Vice Principal, PCE" },
      { sno: "14.", position: "Member-12", nominatedBy: "Nominated by Institute", name: "Dr. Praveen Sonwane", remarks: "Professor & HoD (EE)" },
      { sno: "15.", position: "Member-13 (Additional)", nominatedBy: "Nominated by Institute", name: "Mr. Rajit Sikka", remarks: "Industry Expert from CS" },
      { sno: "16.", position: "Member-14 (Additional)", nominatedBy: "Nominated by Institute", name: "Mr. Divanshu Jain", remarks: "Alumni of CS" },
      { sno: "17.", position: "Member-15 (Additional)", nominatedBy: "Nominated by Institute", name: "Dr. Anil Dutta Vyas", remarks: "Industry Expert of Civil" },
      { sno: "18.", position: "Member-16 (Additional)", nominatedBy: "Nominated by Institute", name: "Mr. Vikash Yadav", remarks: "Alumni of ME" },
      { sno: "19.", position: "Member-17 (Additional)", nominatedBy: "Nominated by Institute", name: "Dr. P.N. Sharma", remarks: "Industry Expert of EE" },
      { sno: "20.", position: "Member-18 (Additional)", nominatedBy: "Nominated by Institute", name: "Dr. Rahul Banerjee", remarks: "Educator/Expert of CS" },
      { sno: "21.", position: "Member-19 (Additional)", nominatedBy: "Nominated by Institute", name: "Mr. Amit Tyagi", remarks: "Industry Expert of HR" },
      { sno: "22.", position: "Member-20 (Additional)", nominatedBy: "Nominated by Institute", name: "Ms Shruti Chaudhary", remarks: "Industry Expert of Civil" },
      { sno: "23.", position: "Special Invitee", nominatedBy: "------", name: "Dr. Rekha Nair", remarks: "Professor & Dean (I Year)" },
      { sno: "24.", position: "Special Invitee", nominatedBy: "------", name: "Dr. Garima Mathur", remarks: "Professor & HoD (EC)" },
      { sno: "25.", position: "Special Invitee", nominatedBy: "------", name: "Dr. Nikita Jain", remarks: "Professor & HoD (CE)" },
      { sno: "26.", position: "Special Invitee", nominatedBy: "------", name: "Dr. Mithilesh Arya", remarks: "Assoc. Professor & HoD (AC)" },
      { sno: "27.", position: "Special Invitee", nominatedBy: "------", name: "Dr. Narayan Lal Jain", remarks: "Professor & HoD (ME)" },
      { sno: "28.", position: "Special Invitee", nominatedBy: "------", name: "Dr. Pran Dadhich", remarks: "Professor & HoD (CIVIL)" },
      { sno: "29.", position: "Special Invitee", nominatedBy: "------", name: "Dr. Gajendra Singh Rajawat", remarks: "HoD (IT)" },
    ],
  },
  {
    year: "2021-22",
    title: "List of Members of Governing Council 2021-22",
    columns: standardGcColumns,
    rows: [
      { sno: "1.", position: "Chairman", nominatedBy: "Nominated by Society", name: "Mr. Vineet Kashyap", remarks: "MD (BL Kashyap & Sons Ltd)" },
      { sno: "2.", position: "Member-1", nominatedBy: "Nominated by Society", name: "Sh. Shashikant Singhi", remarks: "Chairman, PG" },
      { sno: "3.", position: "Member-2", nominatedBy: "Nominated by Society", name: "Mr. MKM Shah", remarks: "Director (Admin & Finance), PG" },
      { sno: "4.", position: "Member-3", nominatedBy: "Nominated by Society", name: "Mr. Hari Singh Shekhawat", remarks: "Director (Infra.), PG" },
      { sno: "5.", position: "Member-4", nominatedBy: "Nominated by Society", name: "Ms. Dipti Lodha", remarks: "Chief TPO, PG" },
      { sno: "6.", position: "Member-5", nominatedBy: "Nominated by Society", name: "Dr. Neeraj Jain", remarks: "Dean (Admissions), PG" },
      { sno: "7.", position: "Member-6", nominatedBy: "Nominee of the Affiliating University", name: "Mr. Rahul Singhi", remarks: "Director, PG" },
      { sno: "8.", position: "Member-7", nominatedBy: "Nominee of the Affiliating University", name: "Dr. D.K. Palawalla", remarks: "Ex-Officio" },
      { sno: "9.", position: "Member-8", nominatedBy: "Nominee of the All India Council for Technical Education", name: "YTBD", remarks: "Ex-Officio" },
      { sno: "10.", position: "Member-9", nominatedBy: "Nominee of the State Government", name: "YTBD", remarks: "NOT DECIDED" },
      { sno: "11.", position: "Member-10", nominatedBy: "An Industrialist/ Technologist/Educationist from the Region nominated by the State Gov.", name: "YTBD", remarks: "NOT DECIDED" },
      { sno: "12.", position: "Member Secretary", nominatedBy: "Principal/ Director of the Institution as Member Secretary.", name: "Dr. Mahesh M. Bundele", remarks: "Director, PCE" },
      { sno: "13.", position: "Member-11", nominatedBy: "Nominated by Institute", name: "Mr. Pankaj Dhemla", remarks: "Vice Principal, PCE" },
      { sno: "14.", position: "Member-12", nominatedBy: "Nominated by Institute", name: "Dr. Praveen sonwane", remarks: "Professor & HoD (EE)" },
      { sno: "15.", position: "Member-13 (Additional)", nominatedBy: "Nominated by Institute", name: "Mr. Rajit Sikka", remarks: "Industry Expert from CS" },
      { sno: "16.", position: "Member-14 (Additional)", nominatedBy: "Nominated by Institute", name: "Mr. Divanshu Jain", remarks: "Alumni of CS" },
      { sno: "17.", position: "Member-15 (Additional)", nominatedBy: "Nominated by Institute", name: "Dr. Anil Dutta Vyas", remarks: "Industry Expert of Civil" },
      { sno: "18.", position: "Member-16 (Additional)", nominatedBy: "Nominated by Institute", name: "Mr. Vikash Yadav", remarks: "Alumni of ME" },
      { sno: "19.", position: "Member-17 (Additional)", nominatedBy: "Nominated by Institute", name: "Dr. P.N. Sharma", remarks: "Industry Expert of EE" },
      { sno: "20.", position: "Member-18 (Additional)", nominatedBy: "Nominated by Institute", name: "Dr. Rahul Banerjee", remarks: "Educator/Expert of CS" },
      { sno: "21.", position: "Member-19 (Additional)", nominatedBy: "Nominated by Institute", name: "Mr. Amit Tyagi", remarks: "Industry Expert of HR" },
      { sno: "22.", position: "Member-20 (Additional)", nominatedBy: "Nominated by Institute", name: "Ms Shruti chaudhary", remarks: "Industry Expert of Civil" },
      { sno: "23.", position: "Special Invitee", nominatedBy: "------", name: "Dr. Rekha Nair", remarks: "Professor & Dean (I Year)" },
      { sno: "24.", position: "Special Invitee", nominatedBy: "------", name: "Dr. Garima Mathur", remarks: "Professor & HoD (EC)" },
      { sno: "25.", position: "Special Invitee", nominatedBy: "------", name: "Dr. Surendra Yadav", remarks: "Professor & HoD (CE)" },
      { sno: "26.", position: "Special Invitee", nominatedBy: "------", name: "Dr. Narayan Lal Jain", remarks: "Professor & HoD (ME)" },
      { sno: "27.", position: "Special Invitee", nominatedBy: "------", name: "Dr. Pran Dadhich", remarks: "Professor & HoD (CIVIL)" },
      { sno: "28.", position: "Special Invitee", nominatedBy: "------", name: "Dr. Gajendra Singh Rajawat", remarks: "HoD (IT)" },
    ],
  },
  {
    year: "2020-21",
    title: "List of Members of Governing Council 2020-21",
    columns: standardGcColumns,
    rows: [
      { sno: "1.", position: "Chairman", nominatedBy: "Nominated by Society", name: "Sh. Shashikant Singhi", remarks: "Chairman 22nd GC" },
      { sno: "2.", position: "Member-1", nominatedBy: "Nominated by Society", name: "Mr. MKM Shah", remarks: "Director (Admin & Finance), PG" },
      { sno: "3.", position: "Member-2", nominatedBy: "Nominated by Society", name: "Mr. Hari Singh Shekhawat", remarks: "Director (Infra.), PG" },
      { sno: "4.", position: "Member-3", nominatedBy: "Nominated by Society", name: "Ms. Dipti Lodha", remarks: "Chief TPO, PG" },
      { sno: "5.", position: "Member-4", nominatedBy: "Nominated by Society", name: "Dr. Neeraj Jain", remarks: "Dean (Admissions), PG" },
      { sno: "6.", position: "Member-5", nominatedBy: "Nominated by Society", name: "Mr. Rahul Singhi", remarks: "Director, PG" },
      { sno: "7.", position: "Member-6", nominatedBy: "Nominee of the Affiliating University", name: "Dr. BP Suneja", remarks: "Ex-Officio" },
      { sno: "8.", position: "Member-7", nominatedBy: "Nominee of the All India Council for Technical Education", name: "YTBD", remarks: "Ex-Officio" },
      { sno: "9.", position: "Member-8", nominatedBy: "Nominee of the State Government", name: "YTBD", remarks: "Ex-Officio" },
      { sno: "10.", position: "Member-9", nominatedBy: "An Industrialist/ Technologist/ Educationist from the Region nominated by the State Gov.", name: "YTBD", remarks: "NOT DECIDED" },
      { sno: "11.", position: "Member Secretary", nominatedBy: "Principal/ Director of the Institution as Member Secretary.", name: "Dr. Mahesh M. Bundele", remarks: "Director, PCE" },
      { sno: "12.", position: "Member-10", nominatedBy: "Nominated by Institute", name: "Mr. Pankaj Dhemla", remarks: "Vice Principal, PCE" },
      { sno: "13.", position: "Member-11", nominatedBy: "Nominated by Institute", name: "Dr. Virendra Sangtani", remarks: "Professor & HoD (EE)" },
      { sno: "14.", position: "Member-12", nominatedBy: "Nominated by Institute", name: "------", remarks: "Professor & HoD (CS)" },
      { sno: "15.", position: "Member-13 (Additional)", nominatedBy: "Nominated by Institute", name: "Mr. Divanshu Jain", remarks: "Alumni of CS" },
      { sno: "16.", position: "Member-14 (Additional)", nominatedBy: "Nominated by Institute", name: "Dr. Anil Dutta Vyas", remarks: "Industry Expert of Civil" },
      { sno: "17.", position: "Member-15 (Additional)", nominatedBy: "Nominated by Institute", name: "Mr. Rajit Sikka", remarks: "Academic/Industry Expert of CS" },
      { sno: "18.", position: "Member-16 (Additional)", nominatedBy: "Nominated by Institute", name: "Mr. Vikash Yadav", remarks: "Alumni of ME" },
      { sno: "19.", position: "Member-17 (Additional)", nominatedBy: "Nominated by Institute", name: "Dr. P.N. Sharma", remarks: "Industry Expert of EE" },
      { sno: "20.", position: "Member-18 (Additional)", nominatedBy: "Nominated by Institute", name: "Dr. Rahul Banerjee", remarks: "Educator/Expert of CS" },
      { sno: "21.", position: "Member-19 (Additional)", nominatedBy: "Nominated by Institute", name: "Mr. Amit Tyagi", remarks: "Industry Expert of HR" },
      { sno: "22.", position: "Special Invitee", nominatedBy: "------", name: "Dr. Rekha Nair", remarks: "Professor & Dean (I Year)" },
      { sno: "23.", position: "Special Invitee", nominatedBy: "------", name: "Dr. Garima Mathur", remarks: "Professor & HoD (EC)" },
      { sno: "24.", position: "Special Invitee", nominatedBy: "------", name: "Dr. Surendra Yadav", remarks: "Professor & HoD (CS)" },
      { sno: "25.", position: "Special Invitee", nominatedBy: "------", name: "------", remarks: "HoD (ME)" },
      { sno: "26.", position: "Special Invitee", nominatedBy: "------", name: "Mr. Shailendra Kasera", remarks: "Ex-HoD (ME)" },
      { sno: "27.", position: "Special Invitee", nominatedBy: "------", name: "Mr. Balwan Sheshma", remarks: "HoD (CIVIL)" },
      { sno: "28.", position: "Special Invitee", nominatedBy: "------", name: "Mr. Amol Saxena", remarks: "HoD (IT)" },
    ],
  },
  {
    year: "2019-20",
    title: "List of Members of Governing Council 2019-20",
    columns: standardGcColumns,
    rows: [
      { sno: "1.", position: "Chairman", nominatedBy: "Nominated by Society", name: "Sh. Shashikant Singhi", remarks: "Chairman 22nd GC" },
      { sno: "2.", position: "Member-1", nominatedBy: "Nominated by Society", name: "Mr. MKM Shah", remarks: "Director (Admin & Finance), PG" },
      { sno: "3.", position: "Member-2", nominatedBy: "Nominated by Society", name: "Mr. Hari Singh Shekhawat", remarks: "Director (Infra.), PG" },
      { sno: "4.", position: "Member-3", nominatedBy: "Nominated by Society", name: "Ms. Dipti Lodha", remarks: "Chief TPO, PG" },
      { sno: "5.", position: "Member-4", nominatedBy: "Nominated by Society", name: "Dr. Neeraj Jain", remarks: "Dean (Admissions), PG" },
      { sno: "6.", position: "Member-5", nominatedBy: "Nominated by Society", name: "Mr. Rahul Singhi", remarks: "Director, PG" },
      { sno: "7.", position: "Member-6", nominatedBy: "Nominee of the Affiliating University", name: "Dr. BP Suneja", remarks: "Ex-Officio" },
      { sno: "8.", position: "Member-7", nominatedBy: "Nominee of the All India Council for Technical Education", name: "YTBD", remarks: "Ex-Officio" },
      { sno: "9.", position: "Member-8", nominatedBy: "Nominee of the State Government", name: "YTBD", remarks: "Ex-Officio" },
      { sno: "10.", position: "Member-9", nominatedBy: "An Industrialist/ Technologist/ Educationist from the Region nominated by the State Gov.", name: "YTBD", remarks: "NOT DECIDED" },
      { sno: "11.", position: "Member Secretary", nominatedBy: "Principal/ Director of the Institution as Member Secretary.", name: "Dr. Mahesh M. Bundele", remarks: "Director, PCE" },
      { sno: "12.", position: "Member-10", nominatedBy: "Nominated by Institute", name: "Mr. Pankaj Dhemla", remarks: "Vice Principal, PCE" },
      { sno: "13.", position: "Member-11", nominatedBy: "Nominated by Institute", name: "Dr. Virendra Sangtani", remarks: "Professor & HoD (EE)" },
      { sno: "14.", position: "Member-12", nominatedBy: "Nominated by Institute", name: "Dr. Ajay Khunteta", remarks: "Professor & HoD (CS)" },
      { sno: "15.", position: "Member-13 (Additional)", nominatedBy: "Nominated by Institute", name: "Mr. Divanshu Jain", remarks: "Alumni of CS" },
      { sno: "16.", position: "Member-14 (Additional)", nominatedBy: "Nominated by Institute", name: "Dr. Anil Dutta Vyas", remarks: "Industry Expert of Civil" },
      { sno: "17.", position: "Member-15 (Additional)", nominatedBy: "Nominated by Institute", name: "Mr. Rajit Sikka", remarks: "Academic/Industry Expert of CS" },
      { sno: "18.", position: "Member-16 (Additional)", nominatedBy: "Nominated by Institute", name: "Mr. Vikash Yadav", remarks: "Alumni of ME" },
      { sno: "19.", position: "Member-17 (Additional)", nominatedBy: "Nominated by Institute", name: "Dr. P.N. Sharma", remarks: "Industry Expert of EE" },
      { sno: "20.", position: "Member-18 (Additional)", nominatedBy: "Nominated by Institute", name: "Dr. Rahul Banerjee", remarks: "Educator/Expert of CS" },
      { sno: "21.", position: "Member-19 (Additional)", nominatedBy: "Nominated by Institute", name: "Mr. Amit Tyagi", remarks: "Industry Expert of HR" },
      { sno: "22.", position: "Special Invitee", nominatedBy: "------", name: "Dr. Rekha Nair", remarks: "Professor & Dean (I Year)" },
      { sno: "23.", position: "Special Invitee", nominatedBy: "------", name: "Dr. Garima Mathur", remarks: "Professor & HoD (EC)" },
      { sno: "24.", position: "Special Invitee", nominatedBy: "------", name: "Dr. Surendra Yadav", remarks: "Professor & HoD (CS)" },
      { sno: "25.", position: "Special Invitee", nominatedBy: "------", name: "Dr. Narayan Lal Jain", remarks: "HoD (ME)" },
      { sno: "26.", position: "Special Invitee", nominatedBy: "------", name: "Mr. Balwan Sheshma", remarks: "HoD (CIVIL)" },
      { sno: "27.", position: "Special Invitee", nominatedBy: "------", name: "Mr. Amol Saxena", remarks: "HoD (IT)" },
    ],
  },
  {
    year: "2018-19",
    title: "List of Members of Governing Council 2018-19",
    columns: standardGcColumns,
    rows: [
      { sno: "1", position: "Chairman", nominatedBy: "Nominated by Society", name: "Mr. Vineet Kashyap", remarks: "MD (BL Kashyap & Sons Ltd)" },
      { sno: "2", position: "Member-1", nominatedBy: "Nominated by Society", name: "Sh. Shashikant Singhi", remarks: "Chairman, PG" },
      { sno: "3", position: "Member-2", nominatedBy: "Nominated by Society", name: "Mr. MKM Shah", remarks: "Director (Admin & Finance), PG" },
      { sno: "4", position: "Member-3", nominatedBy: "Nominated by Society", name: "Mr. Hari Singh Shekhawat", remarks: "Director (Infrastructure), PG" },
      { sno: "5", position: "Member-4", nominatedBy: "Nominated by Society", name: "Ms. Dipti Lodha", remarks: "Chief TPO, PG" },
      { sno: "6", position: "Member-5", nominatedBy: "Nominated by Society", name: "Dr. Neeraj Jain", remarks: "Dean (Admissions), PG" },
      { sno: "7", position: "Member-6", nominatedBy: "Nominated by Society", name: "Mr. Rahul Singhi", remarks: "Director, PG" },
      { sno: "8", position: "Member-7", nominatedBy: "Nominee of the Affiliating University", name: "Dr. BP Suneja", remarks: "Ex-Officio" },
      { sno: "9", position: "Member-8", nominatedBy: "Nominee of the All India Council for Technical Education", name: "YTBD", remarks: "Ex-Officio" },
      { sno: "10", position: "Member-9", nominatedBy: "Nominee of the State Government", name: "YTBD", remarks: "Ex-Officio" },
      { sno: "11", position: "Member-10", nominatedBy: "An Industrialist/ Technologist/ Educationist from the Region nominated by the State Gov.", name: "YTBD", remarks: "NOT DECIDED" },
      { sno: "12", position: "Member Secretary", nominatedBy: "Principal/ Director of the Institution as Member Secretary.", name: "Dr. Mahesh M. Bundele", remarks: "Director, PCE" },
      { sno: "13", position: "Member-11", nominatedBy: "Nominated by Institute", name: "Mr. Pankaj Dhemla", remarks: "Vice Principal, PCE" },
      { sno: "14", position: "Member-12", nominatedBy: "Nominated by Institute", name: "Dr. Virendra Sangtani", remarks: "Professor & HoD (EE)" },
      { sno: "15", position: "Member-13", nominatedBy: "Nominated by Institute", name: "Ms. Shakshi Mishra", remarks: "Assistant Professor (CS)" },
      { sno: "16", position: "Member-14 (Additional)", nominatedBy: "Nominated by Institute", name: "Mr. Divanshu Jain", remarks: "Alumni of CS" },
      { sno: "17", position: "Member-15 (Additional)", nominatedBy: "Nominated by Institute", name: "Dr. Anil Dutta Vyas", remarks: "Industry Expert of Civil" },
      { sno: "18", position: "Member-16 (Additional)", nominatedBy: "Nominated by Institute", name: "Mr. Vikash Yadav", remarks: "Alumni of ME" },
      { sno: "19", position: "Member-17 (Additional)", nominatedBy: "Nominated by Institute", name: "Dr. P.N. Sharma", remarks: "Industry Expert of EE" },
      { sno: "20", position: "Member-18 (Additional)", nominatedBy: "Nominated by Institute", name: "Dr. Rahul Banerjee", remarks: "Industry Expert of EC" },
      { sno: "21", position: "Member-19 (Additional)", nominatedBy: "Nominated by Institute", name: "Mr. Amit Tyagi", remarks: "Industry Expert of HR" },
      { sno: "22", position: "Special Invitee", nominatedBy: "------", name: "Dr. Rekha Nair", remarks: "Professor & Dean (I Year)" },
      { sno: "23", position: "Special Invitee", nominatedBy: "------", name: "Dr. Garima Mathur", remarks: "Professor & HoD (EC)" },
      { sno: "24", position: "Special Invitee", nominatedBy: "------", name: "Dr. Ajay Khunteta", remarks: "Professor & HoD (CS)" },
      { sno: "25", position: "Special Invitee", nominatedBy: "------", name: "Mr. Shailendra Ksera", remarks: "HoD (ME)" },
      { sno: "26", position: "Special Invitee", nominatedBy: "------", name: "Mr. Md. Tarique", remarks: "HoD (CIVIL)" },
      { sno: "27", position: "Special Invitee", nominatedBy: "------", name: "Mr. Amol Saxena", remarks: "HoD (IT)" },
    ],
  },
  {
    year: "2017-18",
    title: "List of Members of Governing Council 2017-18",
    columns: gc2017Columns,
    rows: [
      { sno: "1", position: "Chairman", name: "Sh. Shashikant Singhi", category: "Chairman, Governing Council & Poornima Foundation (PF)" },
      { sno: "2", position: "Member-1", name: "Yet to be nominated", category: "Regional Officer, AICTE" },
      { sno: "3", position: "Member-2", name: "Yet to be nominated", category: "Representative from Regional Committee of AICTE" },
      { sno: "4", position: "Member-3", name: "Prof. H.D. Charan", category: "Representative from RTU, Kota" },
      { sno: "5", position: "Member-4", name: "Prof. R.A. Gupta", category: "Academic Representative nominated by the society" },
      { sno: "6", position: "Member-5", name: "Sh. Ashok Agarwal", category: "Industry Representative to be nominated by Principal Secretary, Technical Education Rajasthan, Jaipur" },
      { sno: "7", position: "Member-6", name: "Sh. Sanjeev Agarwal", category: "Academic Representative nominated by the society" },
      { sno: "8", position: "Member-7", name: "Sh. Hari Singh Shekhawat", category: "Representative nominated by the society" },
      { sno: "9", position: "Member-8", name: "Smt. Renu Singhi", category: "Representative from Shanti Education Society" },
      { sno: "10", position: "Member-9", name: "Sh. Rajesh Singhi", category: "Representative from Shanti Education Society" },
      { sno: "11", position: "Member-10", name: "Sh. M.K.M. Shah", category: "Representative from Shanti Education Society" },
      { sno: "12", position: "Member Secretary (Director, PCE)", name: "Dr. Om Prakash Sharma", category: "Member Secretary (Director, PCE)" },
      { sno: "13", position: "Member-11", name: "Prof. D.S. Khumani", category: "Faculty representative" },
      { sno: "14", position: "Member-12", name: "Sh. Rahul Singhi", category: "Special Invitee" },
      { sno: "15", position: "Member-13", name: "Sh. Pankaj Dhemla", category: "Special Invitee" },
      { sno: "16", position: "Member-14", name: "Dr. Manoj Gupta", category: "Special Invitee" },
      { sno: "17", position: "Member-15", name: "Dr. Ajay Kumar Bansal", category: "Special Invitee" },
      { sno: "18", position: "Member-16", name: "Dr. Rekha Nair", category: "Special Invitee" },
      { sno: "19", position: "Member-17", name: "Mr. Punit Shukla", category: "Invitee" },
      { sno: "20", position: "Member-18", name: "Mr. Rajeev David", category: "Invitee" },
      { sno: "21", position: "Member-19", name: "Mr. Ajay Khuntata", category: "Invitee" },
      { sno: "22", position: "Member-20", name: "Dr. Virendra Sangtani", category: "Invitee" },
      { sno: "23", position: "Member-21", name: "Dr. Hemant Gupta", category: "Invitee" },
      { sno: "24", position: "Member-22", name: "Mr. Amol Saxena", category: "Invitee" },
      { sno: "25", position: "Member-23", name: "Md. Tarique", category: "Invitee" },
      { sno: "26", position: "Member-24", name: "Mr. Durgesh kumar", category: "Invitee" },
      { sno: "27", position: "Member-25", name: "Mr. Shrish Nagar", category: "Invitee" },
      { sno: "28", position: "Member-26", name: "Ms. Dipti Lodha", category: "Invitee" },
      { sno: "29", position: "Member-27", name: "Mr. Saurabh Jain", category: "Alumni Invitee" },
    ],
  },
];
