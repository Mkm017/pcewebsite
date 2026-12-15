import { DocumentActions, Icon, IconBadge, Section, type SectionBackground } from "@/components/ui";
import type { DocumentGroup, DriveDocument } from "@/types/content";

interface DocumentLibraryProps {
  groups: DocumentGroup[];
  background?: SectionBackground;
}

const isImage = (doc: DriveDocument) => /\.(jpe?g|png|webp)$/i.test(doc.file ?? "");

/**
 * A register of official documents: each group's name and purpose on the left,
 * its documents on the right, one row per file with "View" and "Download".
 * Every group has an id, so the page bar can link straight to it.
 */
export function DocumentLibrary({ groups, background = "white" }: DocumentLibraryProps) {
  const pending = groups.some((group) => group.documents.some((doc) => !doc.drive));

  return (
    <Section background={background}>
      {pending && (
        <p className="mb-10 flex items-start gap-3 rounded-lg border border-line bg-mist px-5 py-4 text-sm leading-relaxed text-muted">
          <Icon name="info" className="mt-0.5 size-4 shrink-0 text-primary" />
          The original documents are being uploaded. Grey buttons become active as each file is added.
        </p>
      )}
      <div className="divide-y divide-line">
        {groups.map((group) => (
          <section
            key={group.id}
            id={group.id}
            aria-labelledby={`${group.id}-title`}
            className="grid gap-6 py-10 first:pt-0 last:pb-0 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-12"
          >
            <header>
              <IconBadge name={group.icon} tone="solid" />
              <h2 id={`${group.id}-title`} className="mt-4 text-2xl font-bold text-primary">
                {group.title}
              </h2>
              <p className="mt-2 leading-relaxed text-muted">{group.description}</p>
              <p className="mt-3 text-sm font-semibold text-accent">
                {group.documents.length} {group.documents.length === 1 ? "document" : "documents"}
              </p>
            </header>

            <ul className="self-start overflow-hidden rounded-lg border border-line bg-white shadow-card">
              {group.documents.map((doc) => (
                <li
                  key={doc.file ?? doc.title}
                  className="flex flex-col gap-3 border-b border-line px-4 py-4 last:border-0 sm:flex-row sm:items-center sm:gap-4 sm:px-5"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-md bg-primary/6 text-primary">
                      <Icon name={isImage(doc) ? "fileImage" : "file"} className="size-[1.125rem]" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-medium leading-snug text-ink">{doc.title}</span>
                      {doc.year && <span className="mt-0.5 block text-sm text-muted">{doc.year}</span>}
                    </span>
                  </div>
                  <DocumentActions drive={doc.drive} title={doc.title} className="max-sm:pl-12" />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Section>
  );
}
