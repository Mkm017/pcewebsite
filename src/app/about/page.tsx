import type { Metadata } from "next";
import { AboutView, aboutMetadata } from "./AboutView";

export const metadata: Metadata = aboutMetadata;

export default function AboutPage() {
  return <AboutView breadcrumbs={[{ label: "About", href: "/about" }]} />;
}
