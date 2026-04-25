import React from "react";
import { PROFILE, EXPERIENCE, TOOLKIT } from "../mock";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <main className="relative pt-32 sm:pt-40">
      <section className="max-w-7xl mx-auto px-6 sm:px-8 pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <p className="font-mono-label text-[10px] text-[#9aaeff] mb-5">— The story</p>
            <h1 className="font-display font-extrabold text-white text-5xl sm:text-7xl lg:text-[88px] tracking-tight leading-[1.0]">
              Crafting narratives at the intersection of <span className="text-gradient-primary">tech & art</span>.
            </h1>
            <p className="text-white/65 mt-8 text-lg leading-relaxed max-w-2xl">
              Gourav is a multidisciplinary creative professional with {PROFILE.experience} of experience
              across brand storytelling, video production, editing, motion graphics, performance content,
              YouTube growth, fintech, edtech, fashion, crypto, lifestyle and digital-first brands. He
              combines creative instincts with execution discipline and business outcomes.
            </p>
          </div>
          <div className="lg:col-span-5 relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden glass">
              <img
                src={PROFILE.portrait}
                alt="Gourav Sutradhar portrait"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 hidden md:block glass-strong rounded-2xl p-6 flex gap-8">
              <div>
                <p className="font-display font-extrabold text-3xl text-[#9aaeff]">8+</p>
                <p className="font-mono-label text-[10px] text-white/45 mt-1">Years</p>
              </div>
              <div className="border-l border-white/10 pl-8">
                <p className="font-display font-extrabold text-3xl text-white">120+</p>
                <p className="font-mono-label text-[10px] text-white/45 mt-1">Projects</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 sm:px-8 pb-28">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono-label text-[10px] text-[#9aaeff] mb-5">— The Toolkit</p>
            <h2 className="font-display font-bold text-white text-4xl sm:text-5xl tracking-tight leading-[1.05]">
              End-to-end production mastery.
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {TOOLKIT.map((t, i) => (
            <div
              key={t}
              className="glass rounded-2xl p-6 hover:border-white/15 transition-colors"
            >
              <p className="font-mono-label text-[10px] text-white/35 mb-3">0{i + 1}</p>
              <p className="text-white font-medium">{t}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 glass rounded-3xl p-10 flex flex-col md:flex-row gap-8 items-center overflow-hidden relative">
          <div className="flex-1 z-10">
            <span className="inline-flex items-center gap-2 glass rounded-full px-3 py-1 text-[10px] font-mono-label text-[#9aaeff] mb-4">
              <Sparkles className="w-3 h-3" /> Future-proofed
            </span>
            <h3 className="font-display font-bold text-white text-3xl sm:text-4xl tracking-tight">
              AI-Enhanced Workflows
            </h3>
            <p className="text-white/55 mt-4 max-w-2xl leading-relaxed">
              Generative AI for rapid prototyping, intelligent color grading, automated VFX pipelines.
              High-speed production without compromising creative integrity.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["Runway Gen-3", "Stable Diffusion", "Topaz Suite", "Smart Compositing", "Neural Grading"].map((s) => (
                <span key={s} className="text-[10px] font-mono-label rounded-full border border-white/10 px-3 py-1 text-white/60">
                  {s}
                </span>
              ))}
            </div>
          </div>
          <div className="w-full md:w-1/3 aspect-square rounded-2xl overflow-hidden">
            <img src={PROFILE.aiAtmosphere} alt="AI workflow visualization" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 sm:px-8 pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <p className="font-mono-label text-[10px] text-[#9aaeff] mb-5">— Experience</p>
            <h2 className="font-display font-bold text-white text-4xl sm:text-5xl tracking-tight leading-[1.05] sticky top-32">
              Roles & milestones.
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-10">
            {EXPERIENCE.map((e) => (
              <div key={e.role} className="border-b border-white/10 pb-10 last:border-0">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-4">
                  <div>
                    <h3 className="font-display font-bold text-white text-2xl sm:text-3xl tracking-tight">{e.role}</h3>
                    <p className="text-[#9aaeff] font-medium text-sm mt-1">{e.company}</p>
                  </div>
                  <span className="font-mono-label text-[10px] text-white/40">{e.period}</span>
                </div>
                <p className="text-white/55 max-w-3xl leading-relaxed text-[15px]">{e.desc}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {e.tags.map((t) => (
                    <span key={t} className="text-[10px] font-mono-label rounded-full border border-white/10 px-3 py-1 text-white/60">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 sm:px-8 pb-32">
        <div className="glass-strong rounded-[36px] p-12 sm:p-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(46,91,255,0.15)_0%,_transparent_60%)]" />
          <h2 className="relative font-display font-extrabold text-white text-4xl sm:text-6xl tracking-tight leading-[1.05]">
            Ready to bring your next big <span className="text-gradient-primary">vision</span> to life?
          </h2>
          <div className="relative mt-10 flex flex-wrap items-center justify-center gap-3">
            <Link to="/#contact" className="bg-white text-black font-bold text-sm px-7 py-4 rounded-full inline-flex items-center gap-2 hover:scale-[1.02] transition-transform">
              Book a call <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/works" className="glass rounded-full px-7 py-4 text-white font-semibold text-sm hover:bg-white/10 transition-all">
              View case studies
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
