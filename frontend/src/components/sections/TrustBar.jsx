import React from "react";
import { TRUST_LOGOS } from "../../mock";

export default function TrustBar() {
  const items = [...TRUST_LOGOS, ...TRUST_LOGOS];
  return (
    <section className="relative py-16 border-y border-white/5 bg-[#050505] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <p className="text-center font-mono-label text-[10px] text-white/40 mb-10">
          Trusted across enterprise, edtech, fintech, fashion & startups
        </p>
      </div>
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#050505] to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#050505] to-transparent z-10" />
        <div className="marquee gap-12 sm:gap-20 px-8">
          {items.map((logo, i) => (
            <div
              key={`${logo}-${i}`}
              className="font-display font-black text-xl sm:text-2xl tracking-tight text-white/55 hover:text-white whitespace-nowrap transition-colors"
            >
              {logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
