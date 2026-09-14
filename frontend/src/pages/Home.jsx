import React from "react";
import { Link } from "react-router-dom";
import { PROFILE, DISCIPLINES, CLIENTS } from "../content/site";
import { EXPERIENCE, companySpan, formatMonth } from "../content/experience";
import Reveal from "../components/Reveal";
import VideoPlayer from "../components/VideoPlayer";
import Hero from "../components/Hero";
import Collaborations from "../components/Collaborations";
import Stills from "../components/Stills";
import WorkStage from "../components/WorkStage";
import { useTitle } from "../lib/hooks";

const year = (ym) => formatMonth(ym).split(" ")[1];

export default function Home() {
  useTitle();

  return (
    <main>
      <Hero />

      {PROFILE.showreel && (
        <section className="container-x mt-28 md:mt-40">
          <SectionHead label="Showreel" title="A few seconds of a decade." />
          <Reveal>
            <VideoPlayer url={PROFILE.showreel} poster={PROFILE.heroImage} title="Showreel" />
          </Reveal>
        </section>
      )}

      <WorkStage />

      <Collaborations />

      <Stills />

      <section className="container-x mt-32 md:mt-48">
        <SectionHead
          label="Experience"
          title="Ten years, in good company."
          action={<Link to="/experience" className="link-u text-dim hover:text-paper text-[15px]">Full timeline →</Link>}
        />
        <ol className="border-t border-line">
          {EXPERIENCE.map((entry, i) => {
            const span = companySpan(entry);
            return (
              <Reveal as="li" key={entry.id} delay={i * 60}>
                <Link to={`/experience#${entry.id}`} className="group grid grid-cols-12 items-baseline gap-4 border-b border-line py-5 md:py-6">
                  <span className="col-span-12 sm:col-span-3 font-mono text-[12px] text-faint">
                    {year(span.start)} — {span.current ? "Present" : year(span.end)}
                  </span>
                  <span className="col-span-10 sm:col-span-4 font-serif text-[clamp(1.5rem,2.4vw,2.1rem)] leading-tight transition-colors duration-300 group-hover:text-amber">
                    {entry.company}
                  </span>
                  <span className="col-span-2 sm:col-span-5 flex items-baseline justify-end sm:justify-between gap-4 text-[15px] text-dim">
                    <span className="hidden sm:inline">{entry.roles[0].title}</span>
                    <span className="transition-transform duration-500 ease-cine group-hover:translate-x-1" aria-hidden="true">→</span>
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </ol>
      </section>

      <section className="container-x mt-32 md:mt-48">
        <SectionHead label="Disciplines" title="From the first frame to the final grade." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 border-b border-line">
          {DISCIPLINES.map((d, i) => (
            <Reveal key={d.title} delay={i * 90} className="border-t border-line py-10 pr-6 sm:[&:nth-child(even)]:border-l sm:[&:nth-child(even)]:pl-8 lg:[&:not(:first-child)]:border-l lg:[&:not(:first-child)]:pl-8">
              <p className="font-mono text-[12px] text-amber mb-10">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="font-serif text-[30px] leading-tight">{d.title}</h3>
              <p className="mt-3 text-dim text-[15px] leading-relaxed max-w-xs">{d.desc}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-x mt-32 md:mt-48">
        <Reveal className="grid gap-8 md:grid-cols-12 items-baseline">
          <p className="eyebrow md:col-span-3">Brands & teams</p>
          <ul className="md:col-span-9 flex flex-wrap gap-x-8 gap-y-3 font-serif text-[clamp(1.4rem,2.6vw,2.1rem)] leading-snug text-dim">
            {CLIENTS.map((c) => (
              <li key={c} className="transition-colors duration-300 hover:text-paper">{c}</li>
            ))}
          </ul>
        </Reveal>
      </section>
    </main>
  );
}

function SectionHead({ label, title, action }) {
  return (
    <Reveal className="mb-12 md:mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
      <div>
        <p className="eyebrow mb-4">{label}</p>
        <h2 className="font-serif text-[clamp(2.25rem,4.6vw,4rem)] leading-[1.02] tracking-tight">{title}</h2>
      </div>
      {action}
    </Reveal>
  );
}
