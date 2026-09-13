import React, { useState } from "react";
import { Link } from "react-router-dom";
import { PROFILE } from "../content/site";
import Reveal from "./Reveal";

// One size for every contact value so the row lines up
const VALUE = "link-u text-paper text-[clamp(1.15rem,1.9vw,1.55rem)] leading-snug";

const tel = (n) => `tel:${n.replace(/[^\d+]/g, "")}`;

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const socials = PROFILE.socials.filter((s) => s.href);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer id="contact" className="border-t border-line mt-32 md:mt-44 scroll-mt-20">
      <div className="container-x pt-24 md:pt-32 pb-12">
        <Reveal>
          <p className="eyebrow mb-6">Contact · {PROFILE.availability}</p>
          <h2 className="font-serif text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.98] tracking-tight max-w-4xl">
            Have a story to tell? <span className="italic text-dim">Let’s frame it.</span>
          </h2>
        </Reveal>

        <Reveal delay={120} className="mt-14 md:mt-20 grid gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <div className="mb-3 flex items-baseline gap-4">
              <p className="eyebrow">Email</p>
              <button type="button" onClick={copyEmail} className="eyebrow text-faint/80 hover:text-paper transition-colors" aria-live="polite">
                {copied ? "Copied ✓" : "Copy"}
              </button>
            </div>
            <a href={`mailto:${PROFILE.email}`} className={`${VALUE} break-all`}>
              {PROFILE.email}
            </a>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow mb-3">Phone</p>
            <ul className="space-y-1">
              {[PROFILE.phone, PROFILE.phoneAlt].filter(Boolean).map((n) => (
                <li key={n}><a href={tel(n)} className={VALUE}>{n}</a></li>
              ))}
            </ul>
          </div>

          {socials.length > 0 && (
            <div className="md:col-span-3">
              <p className="eyebrow mb-3">Elsewhere</p>
              <ul className="space-y-1">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className={VALUE}>
                      {s.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Reveal>

        <div className="mt-24 md:mt-32 pt-8 border-t border-line flex flex-col sm:flex-row gap-4 justify-between text-[13px] text-faint">
          <p>© {new Date().getFullYear()} {PROFILE.name}</p>
          <p>{PROFILE.location}</p>
          <nav className="flex gap-6">
            <Link to="/library" className="link-u hover:text-paper">Library</Link>
            <Link to="/experience" className="link-u hover:text-paper">Experience</Link>
            <Link to="/about" className="link-u hover:text-paper">About</Link>
            <a href="#top" className="link-u hover:text-paper">Back to top ↑</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
