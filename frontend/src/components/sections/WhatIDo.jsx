import React from "react";
import * as Lucide from "lucide-react";
import { useMode } from "../../context/ModeContext";
import { SERVICES_HIRING, SERVICES_FREELANCE } from "../../mock";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function WhatIDo() {
  const { isHiring } = useMode();
  const items = isHiring ? SERVICES_HIRING : SERVICES_FREELANCE;

  return (
    <section className="relative py-28 sm:py-36 max-w-7xl mx-auto px-6 sm:px-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
        <div className="max-w-2xl">
          <p className="font-mono-label text-[10px] text-[#9aaeff] mb-5">
            — {isHiring ? "For Companies" : "For Founders & Brands"}
          </p>
          <h2 className="font-display font-bold text-white text-4xl sm:text-6xl tracking-tight leading-[1.05]">
            {isHiring
              ? "What I bring to a full-time role."
              : "What I build for clients."}
          </h2>
        </div>
        <p className="text-white/55 max-w-md text-[15px] leading-relaxed">
          {isHiring
            ? "Senior creative leadership across strategy, production, and AI-augmented operations — ready to plug into your team and ship."
            : "Tailored video systems and one-off productions for brands chasing both attention and outcomes."}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item, idx) => {
          const Icon = Lucide[item.icon] || Lucide.Sparkles;
          return (
            <div
              key={item.title}
              className="group relative glass rounded-2xl p-7 hover:border-white/15 hover:bg-white/[0.04] transition-all duration-500 overflow-hidden"
            >
              <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-[#2e5bff]/0 group-hover:bg-[#2e5bff]/15 blur-3xl transition-colors duration-700" />
              <div className="relative z-10">
                <div className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center mb-6 group-hover:bg-[#2e5bff]/15 group-hover:border-[#2e5bff]/40 transition-colors">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-display font-bold text-white text-xl mb-2">{item.title}</h3>
                <p className="text-white/55 text-[14px] leading-relaxed">{item.desc}</p>
                <div className="mt-6 flex items-center gap-2 text-white/40 group-hover:text-white text-[11px] font-mono-label transition-colors">
                  <span className="opacity-50">0{idx + 1}</span>
                  <span className="flex-1 h-[1px] bg-white/10" />
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-12 flex justify-center">
        <Link
          to={isHiring ? "/about" : "/services"}
          className="glass rounded-full px-6 py-3 text-sm text-white hover:bg-white/10 transition-all inline-flex items-center gap-2"
        >
          {isHiring ? "See full experience" : "Explore services & pricing"}
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
