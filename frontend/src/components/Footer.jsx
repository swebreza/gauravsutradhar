import React, { useState } from "react";
import { Link } from "react-router-dom";
import { PROFILE } from "../content/site";
import Reveal from "./Reveal";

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
    <footer id="contact" className="relative mt-32 md:mt-44 scroll-mt-20 overflow-hidden border-t border-line">
      {/* Photo dissolving into the page on the right */}
      {PROFILE.footerImage && (
        <div className="pointer-events-none absolute inset-y-0 right-0 w-full md:w-[58%]" aria-hidden="true">
          <img
            src={PROFILE.footerImage}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-[50%_30%] opacity-20 md:opacity-75 [mask-image:linear-gradient(to_right,transparent,black_50%),linear-gradient(to_bottom,transparent,black_22%,black_65%,transparent)] [mask-composite:intersect] [-webkit-mask-composite:source-in]"
          />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgba(227,164,98,0.10),transparent_60%)]" />
        </div>
      )}

      <div className="container-x relative pt-24 md:pt-32 pb-12">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-10">
          {/* Left: invitation and direct details */}
          <div className="lg:col-span-6">
            <Reveal>
              <p className="eyebrow mb-6 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-amber rec-blink" /> Contact · {PROFILE.availability}
              </p>
              <h2 className="font-serif text-[clamp(2.75rem,6.4vw,6rem)] leading-[0.96] tracking-tight">
                Have a story to tell? <span className="italic text-dim">Let’s frame it.</span>
              </h2>
              <p className="mt-6 max-w-md text-[16px] leading-relaxed text-dim">
                Brand films, reels, motion design or a full-time role — tell me what you’re making and I’ll get back to you.
              </p>
            </Reveal>

            <Reveal delay={120} as="dl" className="mt-12 md:mt-16 divide-y divide-line border-y border-line">
              <Row label="Email" action={<button type="button" onClick={copyEmail} className="eyebrow hover:text-paper transition-colors" aria-live="polite">{copied ? "Copied ✓" : "Copy"}</button>}>
                <a href={`mailto:${PROFILE.email}`} className="link-u [overflow-wrap:anywhere]">{PROFILE.email}</a>
              </Row>
              {PROFILE.phone && (
                <Row label="Phone">
                  <a href={tel(PROFILE.phone)} className="link-u">{PROFILE.phone}</a>
                </Row>
              )}
              {socials.length > 0 && (
                <Row label="Elsewhere">
                  <span className="flex flex-wrap gap-x-5">
                    {socials.map((s) => (
                      <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="link-u">{s.label} ↗</a>
                    ))}
                  </span>
                </Row>
              )}
              <Row label="Based in">{PROFILE.location}</Row>
            </Reveal>
          </div>

        </div>

        <div className="mt-24 md:mt-32 pt-8 border-t border-line flex flex-col sm:flex-row gap-4 justify-between text-[13px] text-faint">
          <p>© {new Date().getFullYear()} {PROFILE.name}</p>
          <nav className="flex flex-wrap gap-6">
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

function Row({ label, action, children }) {
  return (
    <div className="grid gap-1.5 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-4">
      <dt className="sm:col-span-3 eyebrow flex items-baseline gap-3">
        {label}
        {action}
      </dt>
      <dd className="sm:col-span-9 text-[clamp(1.05rem,1.5vw,1.2rem)] text-paper">{children}</dd>
    </div>
  );
}
