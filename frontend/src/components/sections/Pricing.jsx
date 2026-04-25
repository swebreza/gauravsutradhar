import React from "react";
import { Check, ArrowRight } from "lucide-react";
import { useMode } from "../../context/ModeContext";
import { PRICING, RECRUITER_ROLES } from "../../mock";
import { Link } from "react-router-dom";

export default function Pricing() {
  const { isHiring } = useMode();

  if (isHiring) return <RecruiterPanel />;

  return (
    <section className="relative py-28 sm:py-36 max-w-7xl mx-auto px-6 sm:px-8">
      <div className="text-center mb-16">
        <p className="font-mono-label text-[10px] text-[#9aaeff] mb-5">— Investment Tiers</p>
        <h2 className="font-display font-bold text-white text-4xl sm:text-6xl tracking-tight leading-[1.05]">
          Packages built to <span className="text-gradient-primary">scale</span> with you.
        </h2>
        <p className="text-white/55 mt-5 text-[15px] max-w-xl mx-auto">
          Indicative pricing for India market. Custom retainers and international rates available on request.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {PRICING.map((p) => (
          <div
            key={p.tier}
            className={`relative rounded-3xl p-10 flex flex-col transition-all duration-500 ${
              p.popular
                ? "glass-strong border border-[#2e5bff]/40 lg:scale-[1.03] shadow-[0_30px_80px_-30px_rgba(46,91,255,0.45)]"
                : "glass hover:border-white/15"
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
            <a
              href="#contact"
              className={`mt-auto inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition-all ${
                p.popular
                  ? "bg-white text-black hover:scale-[1.02]"
                  : "border border-white/15 text-white hover:bg-white/5"
              }`}
            >
              {p.cta}
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

function RecruiterPanel() {
  return (
    <section className="relative py-28 sm:py-36 max-w-7xl mx-auto px-6 sm:px-8">
      <div className="glass-strong rounded-[36px] p-12 sm:p-16 relative overflow-hidden">
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-[#2e5bff]/15 blur-[120px]" />
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6">
            <p className="font-mono-label text-[10px] text-[#9aaeff] mb-5">— For recruiters</p>
            <h2 className="font-display font-bold text-white text-4xl sm:text-6xl tracking-tight leading-[1.02]">
              Currently open to <span className="text-gradient-primary">strategic roles</span>.
            </h2>
            <p className="text-white/55 mt-6 text-[15px] max-w-md leading-relaxed">
              Looking for senior creative leadership opportunities — ideally hybrid Bangalore/Mumbai or remote-first global teams.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="bg-white text-black font-bold text-sm px-6 py-3.5 rounded-full inline-flex items-center gap-2 hover:scale-[1.02] transition-transform"
              >
                Pitch a role <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                to="/about"
                className="glass rounded-full px-6 py-3.5 text-white text-sm font-semibold hover:bg-white/10 transition-all inline-flex items-center gap-2"
              >
                Read full bio
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6 grid grid-cols-2 gap-3">
            {RECRUITER_ROLES.map((r, i) => (
              <div
                key={r}
                className="glass rounded-2xl p-5 hover:border-white/20 transition-colors"
              >
                <p className="font-mono-label text-[10px] text-white/35 mb-2">0{i + 1}</p>
                <p className="text-white font-medium text-[15px]">{r}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
