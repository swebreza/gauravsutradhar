import React from "react";
import { Link } from "react-router-dom";
import { BIO, CERTIFICATIONS, CLIENT_GROUPS, COLLABORATIONS, EDUCATION, LANGUAGES, PROFILE, TOOLKIT } from "../content/site";
import GlobalReach from "../components/GlobalReach";
import Reveal from "../components/Reveal";
import { useTitle } from "../lib/hooks";

export default function About() {
  useTitle("About");

  return (
    <main className="container-x pt-32 md:pt-44">
      <section className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="md:sticky md:top-28">
            <div className="letterbox aspect-[4/5] bg-ink-2">
              <img src={PROFILE.portrait} alt={`${PROFILE.name} grading footage in the edit suite`} className="absolute inset-0 h-full w-full object-cover" />
              <span className="vf" aria-hidden="true" />
            </div>
          </div>
        </div>

        <div className="md:col-span-6 md:col-start-7">
          <p className="eyebrow fade-up">About</p>
          <h1 className="mt-5 font-serif text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.98] tracking-tight fade-up" style={{ "--d": "80ms" }}>
            A decade of framing stories.
          </h1>
          <div className="mt-10 space-y-6 fade-up" style={{ "--d": "180ms" }}>
            {BIO.map((p, i) => (
              <p key={i} className={i === 0 ? "text-paper text-[19px] leading-relaxed" : "text-dim text-[17px] leading-relaxed"}>
                {p}
              </p>
            ))}
          </div>
          {PROFILE.resumeUrl && (
            <a href={PROFILE.resumeUrl} target="_blank" rel="noopener noreferrer" className="mt-8 inline-block link-u text-paper">
              Download CV ↓
            </a>
          )}

          <GlobalReach />

          <Reveal className="mt-16 flex flex-wrap items-baseline justify-between gap-4 border-b border-line pb-6">
            <p className="text-dim">Roles, companies and responsibilities, year by year.</p>
            <Link to="/experience" className="link-u text-paper">View experience →</Link>
          </Reveal>

          <section className="mt-24" aria-labelledby="worked-with">
            <Reveal>
              <p id="worked-with" className="eyebrow mb-3">Worked with</p>
              <p className="text-dim leading-relaxed max-w-lg">Brands, institutions and creators across India and around the world — each project shaped to its own brief.</p>
            </Reveal>
            <div className="mt-10 divide-y divide-line border-y border-line">
              {CLIENT_GROUPS.map((g, i) => (
                <Reveal key={g.group} delay={i * 80} className="grid gap-3 py-6 sm:grid-cols-12 sm:gap-6">
                  <p className="sm:col-span-4 font-mono text-[11px] uppercase tracking-[0.14em] text-faint pt-1.5">{g.group}</p>
                  <ul className="sm:col-span-8 flex flex-wrap gap-x-2 gap-y-1 font-serif text-[21px] leading-snug text-paper/90">
                    {g.items.map((name, j) => (
                      <li key={name} className="whitespace-nowrap">
                        {name}
                        {j < g.items.length - 1 && <span className="ml-2 text-faint" aria-hidden="true">·</span>}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
              <Reveal delay={CLIENT_GROUPS.length * 80} className="grid gap-3 py-6 sm:grid-cols-12 sm:gap-6">
                <p className="sm:col-span-4 font-mono text-[11px] uppercase tracking-[0.14em] text-amber/90 pt-1.5">Creators & educators</p>
                <div className="sm:col-span-8">
                  <ul className="flex flex-wrap gap-x-2 gap-y-1 font-serif text-[21px] leading-snug text-paper/90">
                    {COLLABORATIONS.names.map((name, j) => (
                      <li key={name} className="whitespace-nowrap">
                        {name}
                        {j < COLLABORATIONS.names.length - 1 && <span className="ml-2 text-faint" aria-hidden="true">·</span>}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-[14px] text-dim">…and many more YouTube creators, filmed and edited to each channel’s style.</p>
                </div>
              </Reveal>
            </div>
          </section>

          <section className="mt-24">
            <Reveal><p className="eyebrow mb-8">Toolkit</p></Reveal>
            <div className="grid gap-10 sm:grid-cols-2">
              {TOOLKIT.map((t, i) => (
                <Reveal key={t.group} delay={i * 80}>
                  <h3 className="font-serif text-[24px] border-b border-line pb-3">{t.group}</h3>
                  <ul className={`mt-4 text-dim text-[15px] ${t.items.some((i) => typeof i !== "string") ? "space-y-2.5" : "space-y-1.5"}`}>
                    {t.items.map((item) =>
                      typeof item === "string" ? (
                        <li key={item}>{item}</li>
                      ) : (
                        <li key={item.label} className="leading-snug">
                          <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-faint">{item.label}</span>
                          <span className="text-paper/85">{item.tools}</span>
                        </li>
                      )
                    )}
                  </ul>
                  {t.note && <p className="mt-3 font-serif italic text-[16px] text-dim">{t.note}</p>}
                </Reveal>
              ))}
            </div>
          </section>

          <section className="mt-24 grid gap-10 sm:grid-cols-2">
            <Reveal>
              <p className="eyebrow mb-6">Education</p>
              <ul className="space-y-5">
                {EDUCATION.map((e) => (
                  <li key={e.title}>
                    <p className="font-mono text-[12px] text-faint">{e.period}</p>
                    <p className="mt-1 text-paper">{e.title}</p>
                    <p className="text-dim text-[15px]">{e.place}</p>
                  </li>
                ))}
              </ul>
              <p className="eyebrow mt-12 mb-4">Languages spoken</p>
              <p className="text-dim">{LANGUAGES.join(" · ")}</p>
            </Reveal>
            <Reveal delay={80}>
              <p className="eyebrow mb-6">Certifications</p>
              <ul className="space-y-2.5 text-dim text-[15px]">
                {CERTIFICATIONS.map((c) => <li key={c}>{c}</li>)}
              </ul>
            </Reveal>
          </section>
        </div>
      </section>
    </main>
  );
}
