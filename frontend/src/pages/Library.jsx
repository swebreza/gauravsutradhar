import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { LIBRARY, TYPES, getCategories, getShowcases } from "../content/library";
import LibraryCard from "../components/LibraryCard";
import MediaFrame from "../components/MediaFrame";
import Reveal from "../components/Reveal";
import Viewer from "../components/Viewer";
import { useTitle } from "../lib/hooks";

const VIEWS = ["Frames", "Index"];
const pad = (n) => String(n).padStart(2, "0");

export default function Library() {
  useTitle("Library");
  const [params, setParams] = useSearchParams();
  const type = params.get("type") || "all";
  const category = params.get("category") || "";
  const watching = params.get("watch");

  const [view, setView] = useState(() => {
    try {
      return localStorage.getItem("library-view") || "Frames";
    } catch {
      return "Frames";
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem("library-view", view);
    } catch {
      /* storage unavailable */
    }
  }, [view]);

  const byType = useMemo(() => (type === "all" ? LIBRARY : LIBRARY.filter((i) => i.type === type)), [type]);
  const categories = useMemo(() => getCategories(byType), [byType]);
  // Showcase pieces sit above the grid, so the grid only repeats them when their category is chosen
  const items = useMemo(() => (category ? byType.filter((i) => i.category === category) : byType.filter((i) => !i.showcase)), [byType, category]);

  const update = useCallback(
    (changes, options = { replace: true }) => {
      const next = new URLSearchParams(params);
      Object.entries(changes).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)));
      setParams(next, options);
    },
    [params, setParams]
  );

  // The viewer steps through the showcase or grid the piece came from; a shared link to a hidden item still opens
  const viewerList = useMemo(() => {
    const watched = LIBRARY.find((i) => i.slug === watching);
    if (!watched) return [];
    if (items.includes(watched)) return items;
    return watched.showcase ? LIBRARY.filter((i) => i.showcase === watched.showcase) : LIBRARY;
  }, [items, watching]);
  const viewerIndex = viewerList.findIndex((i) => i.slug === watching);

  const open = (item) => update({ watch: item.slug }, { replace: false });
  const close = useCallback(() => update({ watch: "" }), [update]);
  const step = useCallback((i) => update({ watch: viewerList[i].slug }), [update, viewerList]);

  return (
    <main className="container-x pt-28 md:pt-36">
      <header className="grid gap-8 md:grid-cols-12 items-end">
        <div className="md:col-span-8">
          <p className="eyebrow fade-up">The library · {pad(LIBRARY.length)} pieces</p>
          <h1 className="mt-5 font-serif text-[clamp(3rem,6.5vw,6rem)] leading-[0.95] tracking-tight fade-up" style={{ "--d": "80ms" }}>
            Work, frame <span className="italic text-dim">by frame.</span>
          </h1>
        </div>
        <p className="md:col-span-4 text-dim leading-relaxed max-w-sm fade-up" style={{ "--d": "180ms" }}>
          Reels, ads, explainers, YouTube and graphic design. Select any piece to play or view it right here.
        </p>
      </header>

      {getShowcases().map((group, i) => (
        <Showcase key={group.id} group={group} first={i === 0} onOpen={open} />
      ))}

      <div className="sticky top-16 md:top-20 z-30 -mx-[clamp(20px,4vw,48px)] px-[clamp(20px,4vw,48px)] mt-14 md:mt-20 bg-ink/90 backdrop-blur-md border-y border-line">
        <div className="flex items-center justify-between gap-6 py-4">
          <div className="flex gap-6 overflow-x-auto whitespace-nowrap text-[15px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" role="tablist" aria-label="Type">
            {[{ id: "all", label: "All" }, ...TYPES].map((t) => {
              const n = t.id === "all" ? LIBRARY.length : LIBRARY.filter((i) => i.type === t.id).length;
              if (!n) return null;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={type === t.id}
                  onClick={() => update({ type: t.id === "all" ? "" : t.id, category: "" })}
                  className={`link-u py-1 transition-colors ${type === t.id ? "text-paper bg-[length:100%_1px]" : "text-dim hover:text-paper"}`}
                >
                  {t.label}
                  <sup className="ml-1 font-mono text-[10px] text-faint">{n}</sup>
                </button>
              );
            })}
          </div>

          <div className="flex shrink-0 items-center gap-6">
            {categories.length > 1 && (
              <label className="relative flex items-center">
                <span className="sr-only">Category</span>
                <select
                  value={category}
                  onChange={(e) => update({ category: e.target.value })}
                  className="appearance-none bg-transparent pr-5 text-[14px] text-dim hover:text-paper focus:text-paper outline-none max-w-[46vw] truncate"
                >
                  <option value="" className="bg-ink">All categories</option>
                  {categories.map((c) => (
                    <option key={c.name} value={c.name} className="bg-ink">
                      {c.name} ({c.count})
                    </option>
                  ))}
                </select>
                <span className="pointer-events-none absolute right-0 text-[10px] text-faint">▾</span>
              </label>
            )}
            <div className="hidden md:flex gap-4 eyebrow" aria-label="Layout">
              {VIEWS.map((v) => (
                <button key={v} type="button" onClick={() => setView(v)} aria-pressed={view === v} className={`transition-colors ${view === v ? "text-paper" : "hover:text-paper"}`}>
                  {v}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 md:mt-16">
        {items.length === 0 ? (
          <p className="py-24 text-center text-dim">Nothing here yet.</p>
        ) : view === "Index" ? (
          <IndexView items={items} onOpen={open} />
        ) : (
          <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, i) => (
              <Reveal key={item.slug} delay={(i % 3) * 70}>
                <LibraryCard item={item} number={pad(LIBRARY.indexOf(item) + 1)} onOpen={open} />
              </Reveal>
            ))}
          </div>
        )}
      </div>

      {viewerIndex >= 0 && <Viewer items={viewerList} index={viewerIndex} onClose={close} onChange={step} />}
    </main>
  );
}

/** Pinned company highlights: one lead film beside a short list of the rest. */
function Showcase({ group, first, onOpen }) {
  const { items } = group;
  if (items.length === 0) return null;
  const [lead, ...rest] = items;
  const titleId = `showcase-${group.id}-title`;

  return (
    <section id={`showcase-${group.id}`} className={`scroll-mt-28 ${first ? "mt-12 md:mt-16" : "mt-20 md:mt-28 border-t border-line pt-12 md:pt-16"}`} aria-labelledby={titleId}>
      <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow mb-3">Showcase · {group.company} · {pad(items.length)}</p>
          <h2 id={titleId} className="font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.02] tracking-tight">
            {group.heading[0]} <span className="italic text-dim">{group.heading[1]}</span>
          </h2>
        </div>
      </Reveal>

      <div className="grid gap-8 lg:grid-cols-12">
        <Reveal variant="frame" className="lg:col-span-8">
          <button type="button" onClick={() => onOpen(lead)} className="group block w-full text-left" data-cursor="Play" data-cursor-media aria-label={`Play ${lead.title}`}>
            <div className="relative">
              <MediaFrame item={lead} ratio="aspect-video" eager={first} />
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
              <span className="pointer-events-none absolute bottom-5 left-5 right-5 md:bottom-8 md:left-8 flex items-end justify-between gap-6">
                <span>
                  <span className="block font-serif text-[clamp(1.6rem,3vw,2.6rem)] leading-tight text-paper">{lead.title}</span>
                  <span className="mt-1 block text-[15px] text-paper/70">{lead.client}</span>
                </span>
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-paper/60 transition-colors duration-500 group-hover:bg-paper">
                  <svg width="13" height="15" viewBox="0 0 14 16" aria-hidden="true" className="fill-paper transition-colors duration-500 group-hover:fill-ink"><path d="M0 0l14 8-14 8z" /></svg>
                </span>
              </span>
            </div>
          </button>
        </Reveal>

        <ol className="lg:col-span-4 flex flex-col border-t border-line">
          {rest.map((item, i) => (
            <Reveal as="li" key={item.slug} delay={120 + i * 70} className="flex-1">
              <button
                type="button"
                onClick={() => onOpen(item)}
                className="group flex h-full w-full items-center gap-4 border-b border-line py-3 text-left"
                data-cursor="Play"
                data-cursor-media
              >
                <MediaFrame item={item} ratio="aspect-video" className="w-28 shrink-0 md:w-32" />
                <span className="min-w-0">
                  <span className="block font-serif text-[19px] leading-snug transition-colors duration-300 group-hover:text-amber">{item.title}</span>
                  <span className="mt-0.5 block truncate text-[13px] text-faint">{item.client}</span>
                </span>
              </button>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** A credits-style list beside a sticky "monitor" that previews the hovered piece. */
function IndexView({ items, onOpen }) {
  const [current, setCurrent] = useState(items[0]);
  const shown = items.includes(current) ? current : items[0];

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <ol className="lg:col-span-7 border-t border-line">
        {items.map((item) => (
          <li key={item.slug}>
            <button
              type="button"
              onClick={() => onOpen(item)}
              onMouseEnter={() => setCurrent(item)}
              onFocus={() => setCurrent(item)}
              data-cursor={item.type === "video" ? "Play" : "View"}
              className={`group grid w-full grid-cols-12 items-baseline gap-4 border-b border-line py-4 md:py-5 text-left transition-colors duration-300 ${shown === item ? "text-paper" : "text-dim"}`}
            >
              <span className="col-span-1 font-mono text-[11px] text-faint">{pad(LIBRARY.indexOf(item) + 1)}</span>
              <span className="col-span-11 sm:col-span-6 font-serif text-[clamp(1.35rem,2.1vw,1.85rem)] leading-tight transition-transform duration-500 ease-cine group-hover:translate-x-2">
                {item.title}
              </span>
              <span className="hidden sm:block col-span-3 text-[14px] truncate">{item.client || "—"}</span>
              <span className="hidden sm:block col-span-2 text-right font-mono text-[11px] text-faint uppercase tracking-[0.1em]">
                {item.type === "video" ? (item.format === "vertical" ? "Reel" : "Film") : item.pdf ? "PDF" : "Art"}
              </span>
            </button>
          </li>
        ))}
      </ol>

      <aside className="hidden lg:block lg:col-span-5">
        <div className="sticky top-44">
          {shown && (
            <>
              <div className="relative" data-cursor-media>
                <MediaFrame key={shown.slug} item={shown} ratio="aspect-[4/3]" className="page-in" eager />
                <span className="absolute left-5 top-5 z-[4] flex items-center gap-2 bg-ink/60 px-2 py-1 font-mono text-[10px] tracking-[0.12em] text-paper/80">
                  <span className="h-2 w-2 rounded-full bg-rec rec-blink" /> MONITOR
                </span>
              </div>
              <div className="mt-5 flex justify-between gap-6">
                <p className="text-paper">{shown.category}</p>
                {shown.client && <p className="text-[14px] text-dim text-right">{shown.client}</p>}
              </div>
            </>
          )}
        </div>
      </aside>
    </div>
  );
}
