import { Section, SectionHeading } from "@/components/ui";
import type { Step } from "@/types/content";
import type { SectionIntroProps } from "./types";

interface ProcessStepsProps extends SectionIntroProps {
  steps: Step[];
}

/** Numbered, connected steps (admission process, or any other workflow). */
export function ProcessSteps({ id, title, description, steps, background = "white" }: ProcessStepsProps) {
  return (
    <Section id={id} background={background}>
      <SectionHeading title={title} description={description} />
      <ol className="relative grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        <span aria-hidden="true" className="absolute left-0 right-0 top-7 hidden h-px bg-line lg:block" />
        {steps.map((step, index) => (
          <li key={step.title} className="relative text-center">
            <span className="relative mx-auto flex size-14 items-center justify-center rounded-full bg-primary font-heading text-xl font-bold text-white ring-8 ring-white">
              {index + 1}
            </span>
            <h3 className="mt-5 text-lg font-semibold text-ink">{step.title}</h3>
            <p className="mt-2 leading-relaxed text-muted">{step.description}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
