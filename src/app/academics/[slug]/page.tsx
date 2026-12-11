import type { Metadata } from "next";
import { Suspense } from "react";
import { getProgram, programs } from "@/content/programs";
import { ProgramDetail } from "./ProgramDetail";

export function generateStaticParams() {
  return programs.map((program) => ({ slug: program.slug }));
}

export async function generateMetadata({ params }: PageProps<"/academics/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const program = getProgram(slug);
  return program ? { title: `${program.degree} ${program.name}`, description: program.summary } : {};
}

export default function ProgramPage({ params }: PageProps<"/academics/[slug]">) {
  return (
    <Suspense fallback={<div aria-hidden="true" className="h-80 animate-pulse bg-primary md:h-96" />}>
      <ProgramDetail params={params} />
    </Suspense>
  );
}
