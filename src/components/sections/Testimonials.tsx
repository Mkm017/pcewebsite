import Image from "next/image";
import { Carousel, Section, SectionHeading, TestimonialCard } from "@/components/ui";
import { cn } from "@/lib/cn";
import type { Testimonial } from "@/types/content";
import type { SectionIntroProps } from "./types";

interface TestimonialsProps extends SectionIntroProps {
  items: Testimonial[];
  /** "carousel" on a dark band (student voices) or a static "grid" on light (leadership messages). */
  layout?: "carousel" | "grid";
  /** Photo behind the section, under a deep indigo tint. Cards stay white. */
  image?: string;
}

export function Testimonials({ id, title, description, items, layout = "carousel", image, background }: TestimonialsProps) {
  const isCarousel = layout === "carousel";
  const bg = background ?? (isCarousel ? "primary" : "white");
  const tone = bg === "primary" ? "dark" : "light";

  return (
    <Section id={id} background={bg} spacing={image ? "lg" : "md"} className={cn(image && "isolate bg-primary-deeper")}>
      {image && (
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <Image src={image} alt="" fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-primary-deeper/85" />
        </div>
      )}
      <SectionHeading title={title} description={description} tone={image || tone === "dark" ? "light" : "dark"} />
      {isCarousel ? (
        <Carousel
          label={title}
          controls="below"
          autoplayMs={7000}
          gapClassName="gap-6"
          slideClassName="basis-full md:basis-[calc((100%-1.5rem)/2)] lg:basis-[calc((100%-3rem)/3)]"
          className="px-12 lg:px-0"
        >
          {items.map((item) => (
            <TestimonialCard key={item.quote} {...item} tone={tone} />
          ))}
        </Carousel>
      ) : (
        <div className={cn("grid gap-6 md:grid-cols-2", items.length % 3 === 0 && "lg:grid-cols-3")}>
          {items.map((item) => (
            <TestimonialCard key={item.quote} {...item} tone={tone} />
          ))}
        </div>
      )}
    </Section>
  );
}
