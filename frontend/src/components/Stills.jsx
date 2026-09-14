import React, { useMemo, useState } from "react";
import { STILLS } from "../content/site";
import Reveal from "./Reveal";
import Drift from "./Drift";
import Viewer from "./Viewer";

/*
 * "Behind the lens" — an editorial collage of five set stills rather than a
 * wall of photos. Pieces overlap at fixed spots on a proportional canvas,
 * drift at different depths while scrolling, and hovering one brings it
 * forward while the rest dim. Every still (not just the five) opens in the viewer.
 */

// Desktop canvas slots, in % of the canvas (left, top, width), stacking order and drift speed
const SLOTS_DESKTOP = [
  { left: 22, top: 9, width: 50, z: 2, speed: 0.01 },
  { left: 66, top: 0, width: 21, z: 3, speed: -0.03 },
  { left: 8, top: 38, width: 18, z: 4, speed: 0.035 },
  { left: 71, top: 45, width: 19, z: 4, speed: 0.02 },
  { left: 44, top: 55, width: 16, z: 5, speed: -0.02 },
];

// Mobile canvas: the first three pieces only
const SLOTS_MOBILE = [
  { left: 0, top: 4, width: 80, z: 2 },
  { left: 56, top: 30, width: 44, z: 3 },
  { left: 6, top: 52, width: 40, z: 4 },
];

export default function Stills() {
  const [open, setOpen] = useState(-1);
  const pieces = useMemo(
    () =>
      STILLS.map((photo, index) => ({ ...photo, index }))
        .filter((p) => p.collage)
        .sort((a, b) => a.collage - b.collage)
        .slice(0, SLOTS_DESKTOP.length),
    []
  );
  const viewerItems = useMemo(
    () => STILLS.map((p) => ({ slug: `still-${p.src}`, title: p.alt, category: "Behind the lens", type: "graphic", cover: p.src })),
    []
  );

  if (!pieces.length) return null;

  const piece = (photo, slot, i, { drift }) => {
    const card = (
      <Reveal variant="frame" delay={120 + i * 110}>
        <button
          type="button"
          onClick={() => setOpen(photo.index)}
          className="collage-piece group relative block w-full overflow-hidden bg-ink-2 shadow-[0_30px_70px_-30px_rgba(0,0,0,0.9)]"
          style={{ aspectRatio: `${photo.w} / ${photo.h}` }}
          data-cursor="View"
          data-cursor-media
          aria-label={`Open still: ${photo.alt}`}
        >
          <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-cine group-hover:scale-[1.04]" />
          <span className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-paper/10" />
          <span className="pointer-events-none absolute bottom-2.5 left-3 font-mono text-[10px] uppercase tracking-[0.14em] text-paper/85 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100 [text-shadow:0_1px_2px_rgba(0,0,0,.7)]">
            Frame {photo.frame}
          </span>
        </button>
      </Reveal>
    );
    const position = { left: `${slot.left}%`, top: `${slot.top}%`, width: `${slot.width}%`, zIndex: slot.z };
    return drift ? (
      <Drift key={photo.src} speed={slot.speed} desktopOnly className="collage-slot absolute" style={position}>
        {card}
      </Drift>
    ) : (
      <div key={photo.src} className="collage-slot absolute" style={position}>
        {card}
      </div>
    );
  };

  return (
    <section className="mt-32 md:mt-48 overflow-hidden">
      <div className="container-x">
        <Reveal className="mb-12 md:mb-10 grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="eyebrow mb-4">Stills · on set</p>
            <h2 className="font-serif text-[clamp(2.25rem,4.6vw,4rem)] leading-[1.02] tracking-tight">
              Behind <span className="italic text-dim">the lens.</span>
            </h2>
          </div>
          <div className="md:col-span-5 md:justify-self-end">
            <p className="text-dim leading-relaxed max-w-sm">Rigging the gimbal, finding the frame and the quiet moments between takes.</p>
            <button type="button" onClick={() => setOpen(0)} className="mt-4 link-u text-[15px] text-paper">
              View all {STILLS.length} frames →
            </button>
          </div>
        </Reveal>

        {/* Desktop collage */}
        <div className="collage relative hidden md:block aspect-[16/9.4]">
          {pieces.map((p, i) => piece(p, SLOTS_DESKTOP[i], i, { drift: true }))}
          <Badge id="desktop" onClick={() => setOpen(0)} className="absolute left-[7%] top-[8%] z-[6] h-28 w-28 lg:h-32 lg:w-32" />
        </div>

        {/* Mobile collage */}
        <div className="collage relative md:hidden aspect-[4/5]">
          {pieces.slice(0, SLOTS_MOBILE.length).map((p, i) => piece(p, SLOTS_MOBILE[i], i, { drift: false }))}
          <Badge id="mobile" onClick={() => setOpen(0)} className="absolute right-0 top-0 z-[6] h-20 w-20" />
        </div>
      </div>

      {open >= 0 && <Viewer items={viewerItems} index={open} onClose={() => setOpen(-1)} onChange={setOpen} />}
    </section>
  );
}

/** A slowly turning circular label, like a stamp on a contact sheet. */
function Badge({ id, onClick, className = "" }) {
  const pathId = `stills-badge-${id}`;
  return (
    <button type="button" onClick={onClick} className={`group rounded-full bg-ink/80 backdrop-blur-sm ${className}`} data-cursor="Open" aria-label={`View all ${STILLS.length} frames`}>
      <svg viewBox="0 0 120 120" className="collage-badge absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <path id={pathId} d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" />
        </defs>
        <text fill="rgba(235,229,220,0.75)" style={{ font: "500 9.5px 'JetBrains Mono', monospace", letterSpacing: "0.18em" }}>
          <textPath href={`#${pathId}`} textLength="280">SET STILLS · BEHIND THE LENS · {STILLS.length} FRAMES ·</textPath>
        </text>
      </svg>
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-amber/60 text-amber transition-colors duration-500 group-hover:bg-amber group-hover:text-ink">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M3 9l6-6M4 3h5v5" /></svg>
        </span>
      </span>
    </button>
  );
}
