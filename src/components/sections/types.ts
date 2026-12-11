import type { ReactNode } from "react";
import type { SectionBackground } from "@/components/ui";

/** Props every titled section accepts, so sections can be placed on any page with their own copy. */
export interface SectionIntroProps {
  id?: string;
  title: string;
  description?: ReactNode;
  background?: SectionBackground;
}
