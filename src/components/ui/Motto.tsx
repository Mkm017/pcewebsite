import { cn } from "@/lib/cn";

interface MottoProps {
  /** The motto in its original script. */
  text: string;
  /** BCP 47 language of `text`, e.g. "sa" for Sanskrit. */
  lang: string;
  translation: string;
  className?: string;
}

/** The college motto as a quotation: original script above, English translation below. */
export function Motto({ text, lang, translation, className }: MottoProps) {
  return (
    <figure className={cn("border-l-4 border-brand-red bg-mist py-4 pl-5 pr-4", className)}>
      <blockquote>
        <p lang={lang} className="font-devanagari text-xl leading-snug text-primary">
          {text}
        </p>
        <p className="mt-1 font-heading text-lg font-semibold italic text-ink">{translation}</p>
      </blockquote>
      <figcaption className="mt-1 text-sm text-muted">Motto on the PCE emblem</figcaption>
    </figure>
  );
}
