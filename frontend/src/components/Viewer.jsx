import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { drivePreview, driveThumb } from "../content/library";
import { parseVideo } from "../lib/video";

/**
 * Full-screen screening room for a library item: Drive (or YouTube/Vimeo)
 * player for video, large artwork for images, Drive's reader for PDFs.
 * ← / → step through the list, Esc closes.
 */
export default function Viewer({ items, index, onClose, onChange }) {
  const item = items[index];
  const closeRef = useRef(null);
  const count = items.length;

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onChange((index + 1) % count);
      if (e.key === "ArrowLeft") onChange((index - 1 + count) % count);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, count, onChange, onClose]);

  useEffect(() => {
    const prev = document.activeElement;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = "";
      if (prev instanceof HTMLElement) prev.focus({ preventScroll: true });
    };
  }, []);

  if (!item) return null;

  // Rendered at the end of <body> so page transitions can't trap it beneath the header
  return createPortal(
    <div role="dialog" aria-modal="true" aria-label={item.title} className="fixed inset-0 z-[60] flex flex-col bg-ink page-in">
      <div className="container-x flex h-16 md:h-20 shrink-0 items-center justify-between gap-6">
        <p className="eyebrow truncate">
          {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")} · {item.category}
        </p>
        <button ref={closeRef} type="button" onClick={onClose} className="eyebrow text-paper hover:text-amber transition-colors">
          Close ✕
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-24" onClick={onClose}>
        <div key={item.slug} className="page-in flex h-full w-full items-center justify-center" onClick={(e) => e.stopPropagation()}>
          <Stage item={item} />
        </div>
        {count > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous"
              onClick={(e) => { e.stopPropagation(); onChange((index - 1 + count) % count); }}
              className="absolute left-1 md:left-6 top-1/2 -translate-y-1/2 p-4 text-2xl text-dim hover:text-paper"
            >
              ←
            </button>
            <button
              type="button"
              aria-label="Next"
              onClick={(e) => { e.stopPropagation(); onChange((index + 1) % count); }}
              className="absolute right-1 md:right-6 top-1/2 -translate-y-1/2 p-4 text-2xl text-dim hover:text-paper"
            >
              →
            </button>
          </>
        )}
      </div>

      <div className="container-x flex shrink-0 flex-col gap-2 py-5 md:py-7 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-serif text-[clamp(1.6rem,3vw,2.4rem)] leading-tight">{item.title}</h2>
          {item.client && <p className="text-dim text-[15px]">{item.client}</p>}
        </div>
        {item.href && (
          <a href={item.href} target="_blank" rel="noopener noreferrer" className="link-u text-[14px] text-dim hover:text-paper shrink-0">
            {item.host ? `Watch on ${item.host}` : "Open in new tab"} ↗
          </a>
        )}
      </div>
    </div>,
    document.body
  );
}

function Stage({ item }) {
  const [loaded, setLoaded] = useState(false);
  const vertical = item.format === "vertical";
  const portrait = item.format === "portrait";

  // Artwork: show the large image directly
  if (item.type === "graphic" && !item.pdf) {
    return (
      <img
        src={item.drive ? driveThumb(item.drive, 2400) : item.cover}
        alt={item.title}
        referrerPolicy="no-referrer"
        onError={(e) => {
          // Fall back to the local poster if Drive's large preview is unavailable
          if (item.cover && !e.currentTarget.src.endsWith(item.cover)) e.currentTarget.src = item.cover;
        }}
        className="max-h-full max-w-full object-contain"
      />
    );
  }

  const external = item.video ? parseVideo(item.video) : null;
  const src = external?.type === "embed" ? external.src : item.drive ? drivePreview(item.drive) : "";

  const frame = vertical
    ? "h-full max-h-[78vh] aspect-[9/16]"
    : portrait
      ? "h-full max-h-[80vh] aspect-[3/4]"
      : "w-full max-w-6xl aspect-video max-h-full";

  return (
    <div className={`relative bg-ink-2 ${frame}`}>
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="eyebrow flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-rec rec-blink" /> Loading
          </span>
        </div>
      )}
      {external?.type === "file" ? (
        <video src={external.src} className="absolute inset-0 h-full w-full bg-black" controls autoPlay playsInline onLoadedData={() => setLoaded(true)} />
      ) : (
        <iframe
          src={src}
          title={item.title}
          className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
          allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
          allowFullScreen
          onLoad={() => setLoaded(true)}
        />
      )}
    </div>
  );
}
