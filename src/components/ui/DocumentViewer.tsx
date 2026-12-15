import { cn } from "@/lib/cn";
import { driveLinks } from "@/lib/drive";
import { Button } from "./Button";
import { Icon } from "./Icon";
import { PdfCanvas } from "./PdfCanvas";

const shapes = {
  /** A4 landscape, for charts and posters. */
  landscape: "aspect-[297/210]",
  /** Tall frame for multi-page reports; the reader scrolls inside it. */
  portrait: "h-[78vh] min-h-[28rem] max-h-[60rem]",
} as const;

interface DocumentViewerProps {
  title: string;
  /** Short facts shown under the title, e.g. "1 page, PDF". */
  meta?: string;
  /** Drive share link or id. */
  drive?: string;
  shape?: keyof typeof shapes;
  /**
   * "drive": Google's own viewer in an iframe, with its page list; best for long reports.
   * "page": the PDF drawn at the full width of the frame, with zoom; best for one-page charts.
   */
  display?: "drive" | "page";
  className?: string;
}

/**
 * A Google Drive document shown in the page, with "Open full screen" and "Download" above it.
 * The frame shows a placeholder while the file loads, and stays readable if it has no link yet.
 */
export function DocumentViewer({ title, meta, drive, shape = "portrait", display = "drive", className }: DocumentViewerProps) {
  const links = driveLinks(drive);

  return (
    <figure className={cn("overflow-hidden rounded-lg border border-line bg-white shadow-card", className)}>
      <figcaption className="flex flex-wrap items-center justify-between gap-4 border-b border-line px-5 py-4">
        <div className="flex min-w-0 items-center gap-3">
          <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-md bg-brand-red/8 text-brand-red">
            <Icon name="file" className="size-5" />
          </span>
          <div className="min-w-0">
            <p className="truncate font-heading text-lg font-semibold leading-tight text-ink">{title}</p>
            {meta && <p className="mt-0.5 text-sm text-muted">{meta}</p>}
          </div>
        </div>
        {links && (
          <div className="flex flex-wrap gap-2">
            <Button href={links.view} external variant="outline" size="sm" icon="expand">
              Open full screen
            </Button>
            <Button href={links.download} external variant="secondary" size="sm" icon="download">
              Download
            </Button>
          </div>
        )}
      </figcaption>

      {links && display === "page" ? (
        <PdfCanvas src={`/api/drive/${links.id}`} title={title} fallbackHref={links.view} />
      ) : (
        <div className={cn("relative bg-mist-deep", shapes[shape])}>
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center text-muted">
            <Icon name="file" className="size-10 text-primary/30" />
            <p className="text-sm">{links ? "Loading the document…" : "This document will be available here soon."}</p>
          </div>
          {links && (
            <iframe
              src={links.preview}
              title={title}
              loading="lazy"
              allow="fullscreen"
              className="absolute inset-0 size-full border-0"
            />
          )}
        </div>
      )}
    </figure>
  );
}
