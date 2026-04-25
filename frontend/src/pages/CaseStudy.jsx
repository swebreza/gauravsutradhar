import React from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Play, Sparkles } from "lucide-react";
import { PORTFOLIO } from "../mock";

export default function CaseStudy() {
  const { slug } = useParams();
  const project = PORTFOLIO.find((p) => p.id === slug) || PORTFOLIO[0];
  const others = PORTFOLIO.filter((p) => p.id !== project.id).slice(0, 3);

  return (
    <main className="relative">
      <header className="relative w-full h-[88vh] min-h-[600px] overflow-hidden">
        <img
          src={project.img}
          alt={project.title}
          className="absolute inset-0 w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(46,91,255,0.2)_0%,_transparent_60%)]" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 pt-40 sm:pt-48 pb-16 h-full flex flex-col justify-end">
          <Link
            to="/works"
            className="inline-flex items-center gap-2 text-white/55 hover:text-white text-[12px] font-mono-label mb-6 w-fit"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> All Works
          </Link>
          <div className="flex flex-wrap gap-2 mb-6">
            <span className="text-[10px] font-mono-label glass-strong rounded-full px-3 py-1 text-white">{project.category}</span>
            <span className="text-[10px] font-mono-label glass-strong rounded-full px-3 py-1 text-white">{project.year}</span>
          </div>
          <h1 className="font-display font-extrabold text-white text-5xl sm:text-7xl lg:text-[88px] tracking-tight leading-[1.0] max-w-4xl">
            {project.title}
          </h1>
          <p className="text-white/65 mt-6 max-w-2xl text-lg">{project.description}</p>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-6 sm:px-8 py-24 grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
        <div className="md:col-span-5 space-y-6">
          <p className="font-mono-label text-[10px] text-[#9aaeff]">— The challenge</p>
          <h2 className="font-display font-bold text-white text-3xl sm:text-4xl tracking-tight leading-[1.1]">
            Bridging high-tech storytelling with cinematic emotion.
          </h2>
          <div className="glass rounded-2xl p-6 border-l-4 border-[#2e5bff]">
            <p className="text-white/75 italic text-[15px]">
              “We needed something that felt like it was born from the brand itself — not just an overlay,
              but a living part of the experience.”
            </p>
          </div>
        </div>
        <div className="md:col-span-7">
          <div className="aspect-video rounded-2xl overflow-hidden glass relative group cursor-pointer">
            <img src={project.img} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <div className="w-20 h-20 rounded-full glass-strong flex items-center justify-center group-hover:scale-110 transition-transform">
                <Play className="w-7 h-7 text-white fill-white" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 sm:px-8 py-24 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="font-mono-label text-[10px] text-[#9aaeff] mb-5">— Strategic approach</p>
            <h2 className="font-display font-bold text-white text-4xl sm:text-5xl tracking-tight leading-[1.05]">
              The architecture of motion.
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { t: "Tonal Layering", d: "Obsidian bases, translucent glass and infinite digital depth." },
            { t: "Visual Hierarchy", d: "Mathematical grids ensure elite readability across formats." },
            { t: "Kinetic Flow", d: "Transitions calibrated to modern cinematic trailer pacing." },
            { t: "Glassmorphic Core", d: "Light, blur and tactile depth as the soul of the brand." },
          ].map((b, i) => (
            <div
              key={b.t}
              className={`glass rounded-3xl p-8 ${i === 0 ? "md:col-span-2 md:row-span-2 min-h-[280px]" : ""}`}
            >
              <Sparkles className="w-5 h-5 text-[#9aaeff] mb-5" />
              <h3 className="font-display font-bold text-white text-xl tracking-tight">{b.t}</h3>
              <p className="text-white/55 text-sm mt-2 leading-relaxed">{b.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 sm:px-8 py-24">
        <div className="text-center mb-16">
          <p className="font-mono-label text-[10px] text-[#9aaeff] mb-5">— Impact & metrics</p>
          <h2 className="font-display font-bold text-white text-4xl sm:text-5xl tracking-tight leading-[1.05]">
            Defining new standards.
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { v: "2.4M", l: "Unique viewers at launch", d: "Surpassing initial engagement targets by 140% in 48 hours." },
            { v: "85%", l: "Retention rate", d: "Record-breaking stay-time for the platform's content series." },
            { v: "4×", l: "Award nominee", d: "Recognized by major digital design and cinematic excellence bodies." },
          ].map((m) => (
            <div key={m.l} className="glass rounded-3xl p-10 text-center">
              <p className="font-display font-extrabold text-white text-6xl tracking-tight text-gradient-primary">{m.v}</p>
              <p className="font-mono-label text-[10px] text-white/45 mt-3">{m.l}</p>
              <p className="text-white/55 text-sm mt-3 leading-relaxed">{m.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 sm:px-8 py-24">
        <div className="flex items-end justify-between mb-10">
          <h3 className="font-display font-bold text-white text-3xl sm:text-4xl tracking-tight">More work</h3>
          <Link to="/works" className="glass rounded-full px-5 py-2.5 text-[11px] font-mono-label text-white/70 hover:text-white inline-flex items-center gap-2">
            All projects <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {others.map((o) => (
            <Link key={o.id} to={`/case-study/${o.id}`} className="group relative overflow-hidden rounded-3xl glass aspect-[4/3]">
              <img src={o.img} alt={o.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-6">
                <span className="text-[10px] font-mono-label glass-strong rounded-full px-3 py-1 text-white inline-block mb-2">{o.category}</span>
                <h4 className="font-display font-bold text-white text-xl">{o.title}</h4>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 sm:px-8 pb-24">
        <div className="glass-strong rounded-[36px] p-12 sm:p-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(46,91,255,0.18)_0%,_transparent_60%)]" />
          <h2 className="relative font-display font-extrabold text-white text-4xl sm:text-6xl tracking-tight leading-[1.05]">
            Got a brief like this?
          </h2>
          <div className="relative mt-10 flex flex-wrap items-center justify-center gap-3">
            <Link to="/#contact" className="bg-white text-black font-bold text-sm px-7 py-4 rounded-full inline-flex items-center gap-2 hover:scale-[1.02] transition-transform">
              Start a project <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
