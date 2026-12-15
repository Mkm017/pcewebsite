"use client";

import { Minus, Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { PDFDocumentProxy } from "pdfjs-dist";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

const ZOOMS = [1, 1.5, 2, 3] as const;

interface PdfCanvasProps {
  /** Same-origin URL of the PDF (see /api/drive/[id]). */
  src: string;
  title: string;
  /** Where to send people if the file can't be drawn here. */
  fallbackHref: string;
  className?: string;
}

/**
 * Draws a PDF with pdf.js at exactly the width of its frame, so there are no grey or black
 * margins around the page, and re-draws it sharply whenever the frame or zoom changes.
 * Zoom buttons, in a strip below so they never cover the page, enlarge it inside the frame,
 * which then scrolls in both directions.
 */
export function PdfCanvas({ src, title, fallbackHref, className }: PdfCanvasProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const pagesRef = useRef<HTMLDivElement>(null);
  const [doc, setDoc] = useState<PDFDocumentProxy>();
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [zoom, setZoom] = useState(0);
  const [width, setWidth] = useState(0);

  // Load pdf.js and the file once.
  useEffect(() => {
    let cancelled = false;
    let loading: { destroy: () => Promise<void> } | undefined;
    (async () => {
      try {
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url).toString();
        const task = pdfjs.getDocument({ url: src });
        loading = task;
        const loaded = await task.promise;
        if (!cancelled) setDoc(loaded);
      } catch {
        if (!cancelled) setStatus("error");
      }
    })();
    return () => {
      cancelled = true;
      void loading?.destroy();
    };
  }, [src]);

  // Track the frame's width.
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const observer = new ResizeObserver(([entry]) => setWidth(Math.round(entry.contentRect.width)));
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  // Draw every page at frame width × zoom, at the screen's pixel density.
  useEffect(() => {
    const container = pagesRef.current;
    if (!doc || !container || width === 0) return;
    let cancelled = false;
    const tasks: { cancel: () => void }[] = [];

    (async () => {
      const ratio = window.devicePixelRatio || 1;
      const canvases: HTMLCanvasElement[] = [];
      for (let number = 1; number <= doc.numPages; number++) {
        const page = await doc.getPage(number);
        if (cancelled) return;
        const base = page.getViewport({ scale: 1 });
        const cssWidth = width * ZOOMS[zoom];
        const viewport = page.getViewport({ scale: (cssWidth / base.width) * ratio });
        const canvas = document.createElement("canvas");
        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);
        canvas.style.width = `${cssWidth}px`;
        canvas.style.height = `${viewport.height / ratio}px`;
        canvas.setAttribute("aria-hidden", "true");
        const task = page.render({ canvas, viewport });
        tasks.push(task);
        await task.promise.catch(() => undefined);
        if (cancelled) return;
        canvases.push(canvas);
      }
      container.replaceChildren(...canvases);
      setStatus("ready");
    })().catch(() => !cancelled && setStatus("error"));

    return () => {
      cancelled = true;
      tasks.forEach((task) => task.cancel());
    };
  }, [doc, width, zoom]);

  const button =
    "inline-flex size-9 items-center justify-center rounded-md border border-line bg-white text-primary shadow-sm transition-colors hover:bg-primary hover:text-white disabled:pointer-events-none disabled:opacity-40";

  return (
    <div className={cn("bg-mist-deep", className)}>
      <div
        ref={frameRef}
        role="img"
        aria-label={title}
        // Fitted, the whole page shows; zoomed in, the frame scrolls instead of the page growing.
        className={cn("overflow-auto", zoom > 0 && "max-h-[80vh]")}
      >
        <div ref={pagesRef} className="w-max min-w-full [&>canvas]:block [&>canvas+canvas]:mt-2" />
      </div>

      {status !== "ready" && (
        <div className="flex aspect-[297/210] flex-col items-center justify-center gap-3 p-6 text-center text-muted">
          <Icon name="file" className="size-10 text-primary/30" />
          {status === "loading" ? (
            <p className="text-sm">Loading the document…</p>
          ) : (
            <p className="text-sm">
              The document could not be shown here.{" "}
              <a href={fallbackHref} target="_blank" rel="noopener noreferrer" className="font-semibold text-accent underline">
                Open it in Google Drive
              </a>
            </p>
          )}
        </div>
      )}

      {status === "ready" && (
        <div className="flex items-center justify-end gap-1.5 border-t border-line bg-white px-3 py-2">
          <span className="mr-auto text-sm text-muted max-sm:sr-only">Zoom in to read the smaller boxes</span>
          <button type="button" className={button} onClick={() => setZoom((z) => z - 1)} disabled={zoom === 0} aria-label="Zoom out">
            <Minus className="size-4" />
          </button>
          <button
            type="button"
            className="h-9 min-w-16 rounded-md px-2 text-sm font-semibold text-primary tabular-nums hover:bg-mist"
            onClick={() => setZoom(0)}
            aria-label="Fit to width"
            title="Fit to width"
          >
            {ZOOMS[zoom] * 100}%
          </button>
          <button
            type="button"
            className={button}
            onClick={() => setZoom((z) => z + 1)}
            disabled={zoom === ZOOMS.length - 1}
            aria-label="Zoom in"
          >
            <Plus className="size-4" />
          </button>
        </div>
      )}
    </div>
  );
}
