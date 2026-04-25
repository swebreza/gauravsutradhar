import React from "react";
import { Quote } from "lucide-react";
import { TESTIMONIALS } from "../../mock";

export default function Testimonials() {
  return (
    <section className="relative py-28 sm:py-36 bg-[#070710] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(46,91,255,0.10)_0%,_transparent_60%)]" />
      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="font-mono-label text-[10px] text-[#9aaeff] mb-5">— What people say</p>
          <h2 className="font-display font-bold text-white text-4xl sm:text-6xl tracking-tight leading-[1.05]">
            Senior partners.<br />Long-term collaborators.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <figure
              key={t.name}
              className="glass rounded-3xl p-8 sm:p-10 hover:border-white/15 transition-colors"
            >
              <Quote className="w-6 h-6 text-[#2e5bff] mb-6" />
              <blockquote className="font-display text-white text-xl sm:text-2xl leading-snug tracking-tight">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-4 pt-6 border-t border-white/5">
                <span className="w-12 h-12 rounded-full bg-gradient-to-br from-[#2e5bff]/30 to-white/5 border border-white/10 flex items-center justify-center font-display font-bold text-white text-sm">
                  {t.avatar}
                </span>
                <div>
                  <p className="text-white font-medium text-sm">{t.name}</p>
                  <p className="text-white/45 text-[11px] font-mono-label mt-0.5">{t.role}</p>
                </div>
                <span className="ml-auto font-display font-extrabold text-white/15 text-2xl">
                  0{i + 1}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
