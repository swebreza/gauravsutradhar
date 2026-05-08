import React from "react";
import { Briefcase, ArrowUpRight } from "lucide-react";
import { PROFILE, TOOLKIT } from "../../mock";

export default function CurrentRole() {
  return (
    <section className="relative py-28 sm:py-36 max-w-7xl mx-auto px-6 sm:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 glass rounded-3xl p-10 sm:p-14 relative overflow-hidden">
          <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#2e5bff]/15 blur-[120px]" />
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-mono-label text-[10px] text-white/55">Currently · Full-Time</span>
            </div>
            <h2 className="font-display font-bold text-white text-3xl sm:text-5xl tracking-tight leading-[1.05]">
              Visual Design Senior Analyst <br />
              <span className="text-gradient-primary">@ {PROFILE.currentCompany}</span>
            </h2>
            <p className="text-white/55 max-w-xl mt-5 text-[15px] leading-relaxed">
              Operating in a high-performance enterprise environment, delivering visual design solutions and AI-augmented creative production for global clients, including work across regulated industries such as pharma.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4 max-w-md">
              <div>
                <p className="font-mono-label text-[10px] text-white/40 mb-1">Notice Period</p>
                <p className="text-white text-sm">{PROFILE.noticePeriod}</p>
              </div>
              <div>
                <p className="font-mono-label text-[10px] text-white/40 mb-1">Availability</p>
                <p className="text-white text-sm">Open to senior creative roles · Strategic engagements · Retainers</p>
              </div>
            </div>
            <a
              href="#contact"
              className="mt-10 inline-flex items-center gap-2 bg-white text-black font-bold text-sm px-6 py-3.5 rounded-full hover:scale-[1.02] transition-transform"
            >
              <Briefcase className="w-4 h-4" />
              Discuss an opportunity
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 glass rounded-3xl p-10 flex flex-col">
          <p className="font-mono-label text-[10px] text-[#9aaeff] mb-5">— The Producer's Toolkit</p>
          <h3 className="font-display font-bold text-white text-2xl sm:text-3xl tracking-tight leading-tight">
            End-to-end production mastery.
          </h3>
          <div className="mt-8 flex flex-wrap gap-2">
            {TOOLKIT.map((t) => (
              <span
                key={t}
                className="text-[12px] rounded-full border border-white/10 hover:border-white/30 hover:bg-white/[0.04] px-3.5 py-2 text-white/70 transition-colors"
              >
                {t}
              </span>
            ))}
          </div>
          <div className="mt-auto pt-10 border-t border-white/5 grid grid-cols-2 gap-4">
            <div>
              <p className="font-display text-3xl font-extrabold text-white">10+</p>
              <p className="text-[11px] font-mono-label text-white/40 mt-1">Years</p>
            </div>
            <div>
              <p className="font-display text-3xl font-extrabold text-white">300+</p>
              <p className="text-[11px] font-mono-label text-white/40 mt-1">Projects</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
