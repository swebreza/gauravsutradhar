import React from "react";
import * as Lucide from "lucide-react";
import { STATS, WHY_HIRE_ME } from "../../mock";

export default function Results() {
  return (
    <section className="relative py-28 sm:py-36 max-w-7xl mx-auto px-6 sm:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 glass rounded-3xl p-10 flex flex-col justify-between">
          <div>
            <p className="font-mono-label text-[10px] text-[#9aaeff] mb-5">— Proven Results</p>
            <h2 className="font-display font-bold text-white text-3xl sm:text-5xl tracking-tight leading-[1.05]">
              Numbers that compound.
            </h2>
            <p className="text-white/55 mt-5 text-[15px] leading-relaxed">
              Nearly a decade of consistent delivery across enterprise, startups, edtech, fintech, consumer brands, cybersecurity, healthcare, and regulated industries.
            </p>
          </div>
          <div className="mt-10 flex flex-wrap gap-2">
            {["Enterprise", "Startup", "Cinema", "AI", "Performance"].map((t) => (
              <span
                key={t}
                className="text-[10px] font-mono-label rounded-full border border-white/10 px-3 py-1 text-white/60"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:col-span-8 grid grid-cols-2 gap-4">
          {STATS.map((s) => (
            <div
              key={s.label}
              className="glass rounded-3xl p-8 sm:p-10 hover:border-white/20 hover:bg-white/[0.04] transition-all"
            >
              <div className="font-display font-extrabold text-5xl sm:text-7xl text-white tracking-tight leading-none">
                {s.value}
              </div>
              <div className="mt-3 font-mono-label text-[10px] text-white/50">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono-label text-[10px] text-[#9aaeff] mb-5">— Why work with me</p>
            <h3 className="font-display font-bold text-white text-3xl sm:text-5xl tracking-tight leading-[1.05] max-w-2xl">
              Senior craft, business-minded.
            </h3>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {WHY_HIRE_ME.map((w) => {
            const Icon = Lucide[w.icon] || Lucide.Star;
            return (
              <div
                key={w.title}
                className="glass rounded-2xl p-7 hover:border-white/15 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center mb-5">
                  <Icon className="w-4.5 h-4.5 text-white" />
                </div>
                <h4 className="font-display font-bold text-white text-lg mb-2">{w.title}</h4>
                <p className="text-white/55 text-sm leading-relaxed">{w.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
