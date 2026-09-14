import React, { useMemo, useState } from "react";
import { COLLABORATIONS } from "../content/site";
import Reveal from "./Reveal";
import Drift from "./Drift";
import Viewer from "./Viewer";

/*
 * A collage of photos with creators: the lead photo on the left, the rest as
 * tilted prints that straighten on hover. Each piece drifts at its own speed
 * while scrolling, and the names run underneath as a slow ticker.
 */

// Where extra prints sit in the collage (left %, top %, width %, tilt, drift speed)
const PRINT_SLOTS = [
  { left: 0, top: 0, width: 54, rotate: -2.5, speed: 0.05 },
  { left: 46, top: 20, width: 54, rotate: 2.5, speed: -0.06 },
  { left: 8, top: 52, width: 44, rotate: 1.5, speed: 0.08 },
  { left: 54, top: 62, width: 42, rotate: -2, speed: -0.04 },
];

export default function Collaborations() {
  const { photos, names } = COLLABORATIONS;
  const [open, setOpen] = useState(-1);
  const lead = photos.find((p) => p.lead) || photos[0];
  const prints = photos.filter((p) => p !== lead).slice(0, PRINT_SLOTS.length);
  const viewerItems = useMemo(
    () => [lead, ...prints].filter(Boolean).map((p) => ({ slug: `collab-${p.src}`, title: p.caption, category: "Collaborations", type: "graphic", cover: p.src })),
    // COLLABORATIONS is static content
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );
  if (!photos.length) return null;

  return (
    <section className="mt-32 md:mt-48 overflow-hidden">
      <div className="container-x">
        <Reveal className="mb-12 md:mb-16">
          <p className="eyebrow mb-4">Collaborations</p>
          <h2 className="font-serif text-[clamp(2.25rem,4.6vw,4rem)] leading-[1.02] tracking-tight">
            In the frame <span className="italic text-dim">with creators.</span>
          </h2>
        </Reveal>

        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <figure className="md:col-span-7">
            <Drift speed={0.03}>
              <Reveal variant="frame">
                <button
                  type="button"
                  onClick={() => setOpen(0)}
                  className="media-zoom group relative block w-full aspect-[4/3] overflow-hidden bg-ink-2"
                  data-cursor="View"
                  data-cursor-media
                  aria-label={`Open photo: ${lead.caption}`}
                >
                  <img src={lead.src} alt={lead.alt} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: lead.position || "50% 50%" }} />
                  <span className="vf" aria-hidden="true" />
                </button>
              </Reveal>
            </Drift>
            <Reveal as="figcaption" delay={100} className="mt-4 max-w-xl text-[14px] leading-relaxed text-dim">
              {lead.caption}
            </Reveal>
          </figure>

          {prints.length > 0 && (
            <div className={`relative md:col-span-5 ${prints.length > 2 ? "aspect-[5/7]" : "aspect-[5/5.2]"} md:aspect-auto md:min-h-full`}>
              {prints.map((p, i) => {
                const slot = PRINT_SLOTS[i];
                return (
                  <Drift key={p.src} speed={slot.speed} className="absolute" style={{ left: `${slot.left}%`, top: `${slot.top}%`, width: `${slot.width}%`, zIndex: 10 + i }}>
                    <Reveal delay={150 + i * 120}>
                      <button
                        type="button"
                        onClick={() => setOpen(i + 1)}
                        className="collage-print block w-full text-left bg-ink-3 p-2 pb-3 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)]"
                        style={{ "--rot": `${slot.rotate}deg` }}
                        data-cursor="View"
                        data-cursor-media
                        aria-label={`Open photo: ${p.caption}`}
                      >
                        <div className="relative aspect-[3/4] overflow-hidden bg-ink-2">
                          <img src={p.src} alt={p.alt} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: p.position || "50% 40%" }} />
                        </div>
                        <span className="mt-2.5 block px-1 font-mono text-[10px] uppercase tracking-[0.12em] text-dim">{p.caption}</span>
                      </button>
                    </Reveal>
                  </Drift>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {names.length > 0 && (
        <Reveal delay={200} className="mt-16 md:mt-20 border-y border-line py-6">
          <p className="sr-only">Creators and educators: {names.join(", ")}</p>
          <div className="ticker" aria-hidden="true">
            <div className="ticker-track">
              {[0, 1].map((copy) => (
                <ul key={copy} className="flex shrink-0 items-center gap-10 pr-10 font-serif text-[clamp(1.6rem,2.8vw,2.4rem)] text-dim">
                  {names.map((n) => (
                    <li key={n} className="flex items-center gap-10 whitespace-nowrap">
                      <span className="transition-colors duration-300 hover:text-paper">{n}</span>
                      <span className="h-1.5 w-1.5 rounded-full bg-amber/70" />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </Reveal>
      )}
      {open >= 0 && <Viewer items={viewerItems} index={open} onClose={() => setOpen(-1)} onChange={setOpen} />}
    </section>
  );
}
