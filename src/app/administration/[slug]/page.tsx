import type { Metadata } from "next";
import { Suspense } from "react";
import { getOfficer, officers } from "@/content/administration";
import { OfficerProfile } from "./OfficerProfile";

export function generateStaticParams() {
  return officers.map((officer) => ({ slug: officer.slug }));
}

export async function generateMetadata({ params }: PageProps<"/administration/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const officer = getOfficer(slug);
  return officer ? { title: officer.office, description: `${officer.name}, ${officer.designation}, Poornima College of Engineering. ${officer.summary}` } : {};
}

export default function OfficerPage({ params }: PageProps<"/administration/[slug]">) {
  return (
    <Suspense fallback={<div aria-hidden="true" className="h-80 animate-pulse bg-primary md:h-96" />}>
      <OfficerProfile params={params} />
    </Suspense>
  );
}
