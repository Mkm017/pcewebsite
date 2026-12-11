import Image from "next/image";
import { Button, Carousel, Container } from "@/components/ui";
import type { NavLink, Slide } from "@/types/content";

interface HeroSliderProps {
  slides: Slide[];
  headline: string;
  description?: string;
  primaryAction: NavLink;
  secondaryAction?: NavLink;
}

/**
 * Homepage hero at a controlled height (about two-thirds of the screen, 460–600px), so the next
 * section is always in view. Photos cross-fade behind; each has a focal point so the buildings,
 * not the sky, stay in frame. The copy sits on a soft fade in the lower left, never a solid box.
 */
export function HeroSlider({ slides, headline, description, primaryAction, secondaryAction }: HeroSliderProps) {
  return (
    <section className="relative isolate bg-primary-dark text-white">
      <Carousel label="Campus photos" effect="fade" autoplayMs={6000} pauseOnHover={false} arrows={false} dotsClassName="justify-end px-4 sm:px-8">
        {slides.map((slide, index) => (
          <div key={slide.image} className="relative h-[460px] sm:h-[500px] lg:h-[clamp(480px,64vh,600px)]">
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              priority={index === 0}
              sizes="100vw"
              className="object-cover"
              style={{ objectPosition: slide.focus ?? "50% 50%" }}
            />
          </div>
        ))}
      </Carousel>

      {/* Fade for legibility: strongest behind the text (bottom left), clear over the rest of the photo. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgb(23_24_74/0.92)_0%,rgb(23_24_74/0.75)_55%,rgb(23_24_74/0.45)_100%)] sm:bg-[linear-gradient(to_top,rgb(23_24_74/0.88)_0%,rgb(23_24_74/0.55)_45%,rgb(23_24_74/0.1)_85%)] lg:bg-[linear-gradient(to_top,rgb(23_24_74/0.85)_0%,rgb(23_24_74/0.35)_45%,transparent_75%),linear-gradient(to_right,rgb(23_24_74/0.55)_0%,transparent_55%)]"
      />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 pb-16 sm:pb-20">
        <Container>
          <div className="pointer-events-auto max-w-2xl">
            <span aria-hidden="true" className="mb-5 block h-1 w-12 bg-brand-red" />
            <h1 className="text-[2rem] font-bold leading-[1.1] sm:text-[2.75rem] lg:text-[3.25rem]">{headline}</h1>
            {description && <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">{description}</p>}
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href={primaryAction.href} size="lg">
                {primaryAction.label}
              </Button>
              {secondaryAction && (
                <Button href={secondaryAction.href} size="lg" variant="outlineLight">
                  {secondaryAction.label}
                </Button>
              )}
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
