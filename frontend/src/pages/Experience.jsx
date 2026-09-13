import React from "react";
import { Link } from "react-router-dom";
import { EXPERIENCE, companySpan, formatDuration, formatMonth, monthsBetween } from "../content/experience";
import { PROFILE } from "../content/site";
import { getShowcases } from "../content/library";
import Reveal from "../components/Reveal";
import { useTitle } from "../lib/hooks";

const SHOWCASE_IDS = new Set(getShowcases().filter((g) => g.items.length).map((g) => g.id));

const range = (start, end) => `${formatMonth(start)} — ${formatMonth(end)}`;

export default function Experience() {
  useTitle("Experience");
  const chronological = [...EXPERIENCE].reverse();
  const first = chronological[0].roles[chronological[0].roles.length - 1].start;
  const total = monthsBetween(first, "");
  const cities = [...new Set(EXPERIENCE.map((e) => e.location.split(",")[0]))];

  return (
    <main className="container-x pt-32 md:pt-44">
      <header className="grid gap-8 md:grid-cols-12 items-end">
        <div className="md:col-span-8">
          <p className="eyebrow fade-up">Experience · {formatMonth(first).split(" ")[1]} — Present</p>
          <h1 className="mt-5 font-serif text-[clamp(3rem,8vw,7.5rem)] leading-[0.95] tracking-tight fade-up" style={{ "--d": "80ms" }}>
            Where I’ve <span className="italic text-dim">worked.</span>
          </h1>
        </div>
        <div className="md:col-span-4 fade-up" style={{ "--d": "180ms" }}>
          <p className="text-dim leading-relaxed max-w-sm">
            {formatDuration(total)} across in-house teams and independent work in {cities.join(", ")}.
          </p>
          {PROFILE.resumeUrl && (
            <a href={PROFILE.resumeUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block link-u text-paper">
              Download CV ↓
            </a>
          )}
        </div>
      </header>

      {/* Proportional overview of the whole career */}
      <Reveal className="mt-16 md:mt-24 hidden md:block" aria-hidden="true">
        <div className="flex gap-[3px]">
          {chronological.map((entry, i) => {
            const span = companySpan(entry);
            return (
              <a key={entry.id} href={`#${entry.id}`} className="group min-w-0" style={{ flexGrow: span.months, flexBasis: 0 }} tabIndex={-1}>
                <p className={`truncate text-[13px] transition-colors ${span.current ? "text-paper" : "text-dim group-hover:text-paper"}`}>{entry.company}</p>
                <div className="mt-2 h-[3px] overflow-hidden bg-line">
                  <div
                    className={`timeline-fill h-full ${span.current ? "bg-amber" : "bg-paper/35 group-hover:bg-paper/70"}`}
                    style={{ "--d": `${200 + i * 120}ms` }}
                  />
                </div>
                <p className="mt-2 truncate font-mono text-[11px] text-faint">{formatMonth(span.start).split(" ")[1]}</p>
              </a>
            );
          })}
        </div>
      </Reveal>

      <ol className="mt-16 md:mt-24">
        {EXPERIENCE.map((entry) => (
          <Company key={entry.id} entry={entry} />
        ))}
      </ol>

      <Reveal className="mt-20 flex flex-wrap items-baseline justify-between gap-4 border-t border-line pt-8">
        <p className="text-dim">See the work behind these years.</p>
        <Link to="/library" className="link-u text-paper">Open the library →</Link>
      </Reveal>
    </main>
  );
}

function Company({ entry }) {
  const span = companySpan(entry);
  return (
    <li id={entry.id} className="grid scroll-mt-40 gap-8 border-t border-line py-12 md:grid-cols-12 md:py-16">
      <Reveal className="md:col-span-4">
        <div className="md:sticky md:top-40">
          <p className="font-mono text-[12px] text-faint">{range(span.start, span.end)}</p>
          <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,2.9rem)] leading-none">{entry.company}</h2>
          {entry.note && <p className="mt-2 text-[14px] text-dim">{entry.note}</p>}
          <p className="mt-4 text-[14px] text-dim">
            {entry.location} <span className="text-faint">· {entry.mode}</span>
          </p>
          <p className="mt-1 flex items-center gap-2 text-[14px] text-faint">
            {span.current && <span className="h-1.5 w-1.5 rounded-full bg-amber" />}
            {formatDuration(span.months)}
            {entry.roles.length > 1 && ` · ${entry.roles.length} roles`}
          </p>
          {SHOWCASE_IDS.has(entry.id) && (
            <Link to={`/library#showcase-${entry.id}`} className="mt-5 inline-block link-u text-[14px] text-paper">
              Watch the work →
            </Link>
          )}
        </div>
      </Reveal>

      <div className="md:col-span-8">
        <ol className="relative space-y-12 border-l border-line pl-6 md:pl-10">
          {entry.roles.map((role, i) => (
            <Reveal as="li" key={role.title} delay={i * 80} className="relative">
              <span
                className={`absolute -left-[29px] md:-left-[45px] top-[11px] h-[9px] w-[9px] rounded-full border ${
                  role.end ? "border-paper/40 bg-ink" : "border-amber bg-amber"
                }`}
                aria-hidden="true"
              />
              <h3 className="font-serif text-[clamp(1.6rem,2.4vw,2.1rem)] leading-tight">{role.title}</h3>
              <p className="mt-1.5 font-mono text-[12px] text-faint">
                {range(role.start, role.end)} · {formatDuration(monthsBetween(role.start, role.end))}
              </p>
              <p className="mt-4 text-[17px] leading-relaxed text-paper/90 max-w-2xl">{role.summary}</p>
              <ul className="mt-5 space-y-2.5 max-w-2xl">
                {role.highlights.map((h) => (
                  <li key={h} className="relative pl-6 text-[15px] leading-relaxed text-dim">
                    <span className="absolute left-0 top-[0.8em] h-px w-3 bg-amber/70" aria-hidden="true" />
                    {h}
                  </li>
                ))}
              </ul>
              {role.skills?.length > 0 && (
                <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.1em] text-faint leading-relaxed">{role.skills.join("  ·  ")}</p>
              )}
            </Reveal>
          ))}
        </ol>
      </div>
    </li>
  );
}
