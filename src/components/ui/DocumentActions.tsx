import { cn } from "@/lib/cn";
import { driveLinks } from "@/lib/drive";
import { Button, type ButtonSize } from "./Button";

interface DocumentActionsProps {
  /** Drive share link or id. Without one, both buttons show as unavailable. */
  drive?: string;
  /** Document name, read out by screen readers after "View" and "Download". */
  title: string;
  size?: ButtonSize;
  className?: string;
}

/** The "View" and "Download" pair shown next to every published document. */
export function DocumentActions({ drive, title, size = "sm", className }: DocumentActionsProps) {
  const links = driveLinks(drive);
  const name = <span className="sr-only">{title}</span>;

  return (
    <div className={cn("flex shrink-0 flex-wrap gap-2", className)}>
      {links ? (
        <>
          <Button href={links.view} external variant="outline" size={size} icon="eye">
            View {name}
          </Button>
          <Button href={links.download} external variant="secondary" size={size} icon="download">
            Download {name}
          </Button>
        </>
      ) : (
        <>
          <Button variant="outline" size={size} icon="eye" disabled title="Link coming soon">
            View {name}
          </Button>
          <Button variant="secondary" size={size} icon="download" disabled title="Link coming soon">
            Download {name}
          </Button>
        </>
      )}
    </div>
  );
}
