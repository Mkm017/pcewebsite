import { annualReports, governanceDocuments, organogram, recognitionGroups } from "@/content/documents";
import { driveFileId, driveLinks } from "@/lib/drive";

/**
 * Serves a published Drive PDF from this site's own origin, so the page can draw it with pdf.js
 * (Drive's own viewer can't be told to fit the width, and its files can't be read cross-origin).
 * Only files listed in src/content/documents.ts are served: this is not an open proxy.
 */
const published = new Set(
  [organogram, ...annualReports, ...governanceDocuments, ...recognitionGroups.flatMap((group) => group.documents)]
    .map((doc) => doc.drive)
    .filter((drive): drive is string => Boolean(drive?.trim()))
    .map(driveFileId),
);

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const links = driveLinks(id);
  if (!published.has(id) || !links) return new Response("Not found", { status: 404 });

  const upstream = await fetch(links.download, { cache: "no-store" }).catch(() => undefined);
  const body = upstream?.ok ? new Uint8Array(await upstream.arrayBuffer()) : undefined;
  // Drive answers with an HTML page (sign-in, quota, virus-scan warning) when it won't hand over the file.
  const isPdf = body && new TextDecoder().decode(body.subarray(0, 5)) === "%PDF-";
  if (!isPdf) return new Response("The document could not be loaded from Google Drive.", { status: 502 });

  return new Response(body, {
    headers: {
      "Content-Type": "application/pdf",
      // Browsers keep it for an hour; a CDN for a day, refreshing in the background after that.
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}
