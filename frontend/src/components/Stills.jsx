import React, { useMemo, useState } from "react";
import { STILLS } from "../content/site";
import Reveal from "./Reveal";
import Drift from "./Drift";
import Viewer from "./Viewer";

/*
 * "Behind the lens" — set stills as a mosaic. Photos are dealt into columns by
 * height so the columns stay even; on desktop the middle column drifts against
 * the outer two while scrolling. Any frame opens full-screen.
 */

const pad = (n) => String(n).padStart(2, "0");

function dealIntoColumns(photos, count) {
  const columns = Array.from({ length: count }, () => ({ height: 0, items: [] }));
  photos.forEach((photo, index) => {
    const shortest = columns.reduce((a, b) => (b.height < a.height ? b : a));
    shortest.items.push({ ...photo, index });
    shortest.height += photo.h / photo.w;
  });
  return columns.map((c) => c.items);
}

export default function Stills() {
  const [open, setOpen] = useState(-1);
  const desktop = useMemo(() => dealIntoColumns(STILLS, 3), []);
  const mobile = useMemo(() => dealIntoColumns(STILLS, 2), []);
  const viewerItems = useMemo(
    () =>
      STILLS.map((p) => ({
        slug: `still-${p.frame}-${p.src}`,
        title: p.alt,
        category: "Behind the lens",
        type: "graphic",
        cover: p.src,
      })),
    []
  );

  if (!STILLS.length) return null;

  const tile = (photo, delay) => (
    <Reveal key={photo.src} variant="frame" delay={delay}>
      <button
        type="button"
        onClick={() => setOpen(photo.index)}
        className="group relative block w-full overflow-hidden bg-ink-2"
        style={{ aspectRatio: `${photo.w} / ${photo.h}` }}
        data-cursor="View"
        data-cursor-media
        aria-label={`Open still: ${photo.alt}`}
      >
        <span className="media-zoom absolute inset-0">
          <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" className="h-full w-full object-cover" />
        </span>
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
        <span className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-baseline justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.14em] text-paper opacity-0 transition-all duration-500 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100">
          <span className="truncate normal-case tracking-normal font-sans text-[13px]">{photo.alt}</span>
          <span className="shrink-0 text-paper/70">Frame {photo.frame}</span>
        </span>
      </button>
    </Reveal>
  );

  return (
    <section className="mt-32 md:mt-48 overflow-hidden">
      <div className="container-x">
        <Reveal className="mb-14 md:mb-24 grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="eyebrow mb-4">Stills · {pad(STILLS.length)} frames</p>
            <h2 className="font-serif text-[clamp(2.25rem,4.6vw,4rem)] leading-[1.02] tracking-tight">
              Behind <span className="italic text-dim">the lens.</span>
            </h2>
          </div>
          <p className="md:col-span-4 text-dim leading-relaxed max-w-sm">
            Set stills — rigging the gimbal, finding the frame and the quiet moments between takes.
          </p>
        </Reveal>

        {/* Desktop: three columns, the middle one drifting against the others */}
        <div className="hidden md:grid grid-cols-3 gap-5 lg:gap-6">
          {desktop.map((column, c) => (
            <Drift key={c} speed={c === 1 ? -0.07 : 0.035} desktopOnly className={c === 1 ? "mt-24" : ""}>
              <div className="flex flex-col gap-5 lg:gap-6">{column.map((photo, i) => tile(photo, i * 90 + c * 60))}</div>
            </Drift>
          ))}
        </div>

        {/* Mobile: two even columns */}
        <div className="grid grid-cols-2 gap-3 md:hidden">
          {mobile.map((column, c) => (
            <div key={c} className={`flex flex-col gap-3 ${c === 1 ? "mt-10" : ""}`}>
              {column.map((photo, i) => tile(photo, i * 70))}
            </div>
          ))}
        </div>
      </div>

      {open >= 0 && <Viewer items={viewerItems} index={open} onClose={() => setOpen(-1)} onChange={setOpen} />}
    </section>
  );
}
