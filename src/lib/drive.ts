/**
 * Google Drive links for documents the college publishes. Content stores whatever the
 * share dialog gives ("https://drive.google.com/file/d/<id>/view?usp=sharing") or the bare id;
 * these helpers turn it into the URL each use needs. Files must be shared as "Anyone with the link".
 */

/** Extracts the file id from a Drive share link, or returns the input when it already is an id. */
export function driveFileId(linkOrId: string): string {
  return linkOrId.match(/\/d\/([\w-]+)/)?.[1] ?? linkOrId.match(/[?&]id=([\w-]+)/)?.[1] ?? linkOrId.trim();
}

export interface DriveLinks {
  id: string;
  /** Drive's own viewer, opened in a new tab. */
  view: string;
  /** Embeddable viewer for an <iframe>. */
  preview: string;
  /** Direct download. */
  download: string;
}

/** All links for a document, or undefined while it has none yet. */
export function driveLinks(linkOrId?: string): DriveLinks | undefined {
  if (!linkOrId?.trim()) return undefined;
  const id = driveFileId(linkOrId);
  return {
    id,
    view: `https://drive.google.com/file/d/${id}/view`,
    preview: `https://drive.google.com/file/d/${id}/preview`,
    download: `https://drive.google.com/uc?export=download&id=${id}`,
  };
}
