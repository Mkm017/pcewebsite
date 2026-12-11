import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Building2,
  Bus,
  CalendarCheck,
  CalendarDays,
  ChevronDown,
  ClipboardCheck,
  Clock,
  Cpu,
  Dumbbell,
  FileText,
  FlaskConical,
  Globe,
  GraduationCap,
  Handshake,
  Home,
  IndianRupee,
  Info,
  Landmark,
  Library,
  Lightbulb,
  Mail,
  MapPin,
  Megaphone,
  Microscope,
  Phone,
  Rocket,
  ShieldCheck,
  Trophy,
  TrendingUp,
  Users,
  Wifi,
  type LucideProps,
} from "lucide-react";

/**
 * Icon registry. Content files refer to icons by name so data stays serialisable
 * and can cross the server/client boundary (or come from a database).
 * Add an entry here to make a new icon available everywhere.
 */
const icons = {
  arrowRight: ArrowRight,
  award: Award,
  book: BookOpen,
  briefcase: Briefcase,
  building: Building2,
  bus: Bus,
  calendar: CalendarDays,
  calendarCheck: CalendarCheck,
  chevronDown: ChevronDown,
  clipboard: ClipboardCheck,
  clock: Clock,
  cpu: Cpu,
  dumbbell: Dumbbell,
  file: FileText,
  flask: FlaskConical,
  globe: Globe,
  graduation: GraduationCap,
  handshake: Handshake,
  home: Home,
  info: Info,
  landmark: Landmark,
  library: Library,
  lightbulb: Lightbulb,
  mail: Mail,
  mapPin: MapPin,
  megaphone: Megaphone,
  microscope: Microscope,
  phone: Phone,
  rocket: Rocket,
  shield: ShieldCheck,
  trophy: Trophy,
  trendingUp: TrendingUp,
  users: Users,
  wifi: Wifi,
  rupee: IndianRupee,
} as const;

export type IconName = keyof typeof icons;

interface IconProps extends LucideProps {
  name: IconName;
}

export function Icon({ name, ...props }: IconProps) {
  const Component = icons[name];
  return <Component aria-hidden="true" {...props} />;
}
