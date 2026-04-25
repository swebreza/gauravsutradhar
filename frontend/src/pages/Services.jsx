import React from "react";
import { ArrowRight, Check, Film, Smartphone, PlaySquare, Briefcase, Rocket, Sparkles, Mic, CalendarDays } from "lucide-react";
import { Link } from "react-router-dom";
import { SERVICES_FREELANCE, PRICING } from "../mock";

const ICONS = { Film, Smartphone, PlaySquare, Briefcase, Rocket, Sparkles, Mic, CalendarDays };

export default function Services() {
  return (
    <main className="relative pt-32 sm:pt-40 pb-24">
      <section className="max-w-7xl mx-auto px-6 sm:px-8 mb-20 text-center">
        <p className="font-mono-label text-[10px] text-[#9aaeff] mb-5">— Premium video production & creative direction</p>
        <h1 className="font-display font-extrabold text-white text-5xl sm:text-7xl tracking-tight leading-[1.0] max-w-4xl mx-auto">
          Elevate your brand with <span className="text-gradient-primary">cinematic precision</span>.
        </h1>
        <p className="text-white/55 mt-6 max-w-2xl mx-auto text-[15px]">
          Tailored video solutions for brands that demand high-production value — from high-conversion ad films to viral social-media storytelling.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-6 sm:px-8 mb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {SERVICES_FREELANCE.map((s, i) => {
            const Icon = ICONS[s.icon] || Sparkles;
            const big = i === 0;
            return (
              <div
                key={s.title}
                className={`glass rounded-3xl p-8 hover:border-white/15 hover:bg-white/[0.04] transition-colors ${
                  big ? "md:col-span-2 lg:col-span-2 lg:row-span-2" : ""
                }`}
              >
                <div className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center mb-6">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <h3 className={`font-display font-bold text-white tracking-tight ${big ? "text-3xl" : "text-xl"}`}>{s.title}</h3>
                <p className="text-white/55 mt-2 text-sm leading-relaxed">{s.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 sm:px-8 mb-24">
        <div className="text-center mb-14">
          <p className="font-mono-label text-[10px] text-[#9aaeff] mb-5">— Investment Tiers</p>
          <h2 className="font-display font-bold text-white text-4xl sm:text-6xl tracking-tight leading-[1.05]">
            Built to scale with your brand.
          </h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {PRICING.map((p) => (
            <div
              key={p.tier}
              className={`relative rounded-3xl p-10 flex flex-col ${
                p.popular
                  ? "glass-strong border border-[#2e5bff]/40 shadow-[0_30px_80px_-30px_rgba(46,91,255,0.45)]"
                  : "glass"
              }`}
            >
              {p.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#2e5bff] text-white text-[10px] font-bold tracking-[0.18em] uppercase px-4 py-1.5 rounded-full shadow-lg">
                  Most Popular
                </div>
              )}
              <p className="font-mono-label text-[10px] text-white/45 mb-3">{p.tier}</p>
              <div className="flex items-baseline gap-2 mb-3">
                <span className="font-display font-extrabold text-white text-5xl tracking-tight">{p.price}</span>
                <span className="text-white/45 text-[11px] font-mono-label">{p.per}</span>
              </div>
              <p className="text-white/55 text-sm leading-relaxed mb-8">{p.blurb}</p>
              <ul className="space-y-3 mb-10">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-white/75">
                    <Check className="w-4 h-4 text-[#9aaeff] mt-0.5 shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/#contact"
                className={`mt-auto inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition-all ${
                  p.popular ? "bg-white text-black hover:scale-[1.02]" : "border border-white/15 text-white hover:bg-white/5"
                }`}
              >
                {p.cta} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="glass-strong rounded-[36px] p-12 sm:p-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(46,91,255,0.15)_0%,_transparent_60%)]" />
          <h2 className="relative font-display font-extrabold text-white text-4xl sm:text-6xl tracking-tight leading-[1.05]">
            Let's build your next campaign.
          </h2>
          <div className="relative mt-10 flex flex-wrap items-center justify-center gap-3">
            <Link to="/#contact" className="bg-white text-black font-bold text-sm px-7 py-4 rounded-full inline-flex items-center gap-2 hover:scale-[1.02] transition-transform">
              Book Discovery Call <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/works" className="glass rounded-full px-7 py-4 text-white font-semibold text-sm hover:bg-white/10 transition-all">
              View recent work
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
