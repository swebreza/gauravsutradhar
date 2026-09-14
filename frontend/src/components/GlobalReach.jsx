import React, { useEffect, useRef, useState } from "react";
import { LOCALISATION, STATS } from "../content/site";
import Reveal from "./Reveal";

const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Stats, languages in their own scripts, and live working hours across regions. */
export default function GlobalReach() {
  const { languages, more, regions, services } = LOCALISATION;
  const now = useNow(30000);

  return (
    <div className="mt-16">
      <dl className="grid grid-cols-2 gap-px bg-line border-y border-line">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 80} className="bg-ink py-7 pr-4 even:pl-8">
            <dt className="eyebrow">{s.label}</dt>
            <dd className="mt-2 font-serif text-[48px] leading-none">
              <CountUp value={s.value} />
            </dd>
          </Reveal>
        ))}
      </dl>

      <section className="mt-14" aria-labelledby="localisation-title">
        <Reveal className="flex items-baseline justify-between gap-4">
          <p id="localisation-title" className="eyebrow">Localisation · languages delivered</p>
        </Reveal>

        <ul className="mt-6 flex flex-wrap items-end gap-x-7 gap-y-5">
          {languages.map((l, i) => (
            <Reveal as="li" key={l.name} delay={i * 90} className="group">
              <span lang={l.lang} dir={l.dir} className="block font-serif text-[clamp(2rem,3.2vw,2.75rem)] leading-none text-paper transition-colors duration-300 group-hover:text-amber">
                {l.native}
              </span>
              <span className="mt-2 block font-mono text-[10px] uppercase tracking-[0.14em] text-faint">{l.name}</span>
            </Reveal>
          ))}
        </ul>
        <Reveal delay={languages.length * 90} as="p" className="mt-5 font-serif italic text-[20px] text-dim">
          {more}
        </Reveal>

        <Reveal delay={120} className="mt-12">
          <div className="flex items-baseline justify-between border-b border-line pb-3">
            <p className="eyebrow">Regions & working hours</p>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint">Live · 09–18 local</p>
          </div>
          <ol>
            {regions.map((r) => (
              <RegionRow key={r.code} region={r} now={now} />
            ))}
          </ol>
        </Reveal>

        <Reveal delay={160} as="p" className="mt-8 text-[14px] leading-relaxed text-dim">
          {services.join("  ·  ")}
        </Reveal>
      </section>
    </div>
  );
}

function RegionRow({ region, now }) {
  const { hour, minute, label, offset } = localTime(now, region.timeZone);
  const working = hour >= 9 && hour < 18;
  const position = ((hour + minute / 60) / 24) * 100;

  return (
    <li className="grid grid-cols-12 items-center gap-3 border-b border-line py-4">
      <span className={`col-span-3 sm:col-span-2 font-mono text-[12px] tracking-[0.1em] ${region.code === "Base" ? "text-paper" : "text-amber"}`}>
        {region.code.toUpperCase()}
      </span>
      <span className="col-span-9 sm:col-span-5 text-[14px] text-dim truncate">{region.name}</span>

      {/* 24-hour bar: business hours shaded, dot at the current local time */}
      <span className="hidden sm:block col-span-3 relative h-3" aria-hidden="true">
        <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-line" />
        <span className="absolute top-1/2 h-[3px] -translate-y-1/2 bg-amber/35" style={{ left: `${(9 / 24) * 100}%`, width: `${(9 / 24) * 100}%` }} />
        <span
          className={`absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full transition-[left] duration-700 ${working ? "bg-amber" : "border border-paper/60 bg-ink"}`}
          style={{ left: `${position}%` }}
        />
      </span>

      <span className="col-span-12 sm:col-span-2 flex items-baseline justify-end gap-2 font-mono text-[12px] tabular-nums text-paper">
        {label}
        <span className="text-[10px] text-faint">{offset}</span>
      </span>
    </li>
  );
}

function localTime(date, timeZone) {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZoneName: "shortOffset" })
    .formatToParts(date)
    .reduce((acc, p) => ({ ...acc, [p.type]: p.value }), {});
  const hour = Number(parts.hour);
  const minute = Number(parts.minute);
  return { hour, minute, label: `${parts.hour}:${parts.minute}`, offset: (parts.timeZoneName || "").replace("GMT", "UTC") || "UTC" };
}

function useNow(interval) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), interval);
    return () => clearInterval(id);
  }, [interval]);
  return now;
}

/** Counts every number in the string up from zero the first time it scrolls into view. */
function CountUp({ value, duration = 1400 }) {
  const ref = useRef(null);
  const [progress, setProgress] = useState(() => (reducedMotion() ? 1 : 0));

  useEffect(() => {
    if (progress === 1) return undefined;
    const el = ref.current;
    let frame = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const step = (t) => {
        const p = Math.min(1, (t - start) / duration);
        setProgress(1 - Math.pow(1 - p, 3));
        if (p < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    }, { threshold: 0.4 });
    if (el) io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const text = value.replace(/\d+/g, (n) => String(Math.round(Number(n) * progress)));
  return (
    <span ref={ref} className="tabular-nums" aria-label={value}>
      <span aria-hidden="true">{text}</span>
    </span>
  );
}
