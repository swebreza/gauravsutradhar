import React, { useState } from "react";
import { Play, Pause, X } from "lucide-react";
import { PROFILE } from "../../mock";

export default function Showreel() {
  const [open, setOpen] = useState(false);

  return (
    <section className="relative py-28 sm:py-36 bg-[#070710]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="text-center mb-16">
          <p className="font-mono-label text-[10px] text-[#9aaeff] mb-4">— The Reel</p>
          <h2 className="font-display font-bold text-white text-4xl sm:text-6xl tracking-tight leading-[1.05]">
            Eight years. <span className="text-gradient-primary">One reel.</span>
          </h2>
          <p className="text-white/55 max-w-2xl mx-auto mt-5 text-[15px]">
            A condensed look at brand films, ad spots, documentary work and AI-augmented experiments.
          </p>
        </div>

        <div
          className="relative group cursor-pointer aspect-video rounded-3xl overflow-hidden glass shadow-[0_30px_120px_-30px_rgba(46,91,255,0.45)]"
          onClick={() => setOpen(true)}
        >
          <img
            src={PROFILE.showreelCover}
            alt="Showreel cover — cinematic camera close-up"
            className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-[1.4s]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/40" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative w-24 h-24 rounded-full glass-strong flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
              <span className="absolute inset-0 rounded-full border border-white/20 group-hover:border-[#9aaeff] transition-colors" />
              <Play className="w-8 h-8 text-white fill-white" />
            </div>
          </div>
          <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">
            <div className="glass rounded-2xl p-5 max-w-sm">
              <p className="font-mono-label text-[10px] text-white/50 mb-1">2024 Retrospective</p>
              <p className="text-white text-sm font-medium">
                Featuring Accenture, Physics Wallah, Bewakoof, Tradejini and indie work.
              </p>
            </div>
            <div className="hidden sm:flex glass rounded-2xl px-5 py-3 items-center gap-2 text-[11px] font-mono-label text-white/70">
              <Pause className="w-3.5 h-3.5" />
              02:48
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 mt-10 gap-4">
          {[
            { k: "Direction", v: "— 12 Brand Films" },
            { k: "Cinema", v: "— RAW Workflow" },
            { k: "Sound", v: "— Atmos Mix" },
          ].map((m) => (
            <div
              key={m.k}
              className="glass rounded-2xl p-5 text-left flex items-center justify-between"
            >
              <span className="font-display font-bold text-white text-sm">{m.k}</span>
              <span className="text-white/45 text-[11px] font-mono-label">{m.v}</span>
            </div>
          ))}
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-[60] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-10 animate-fade-up"
          onClick={() => setOpen(false)}
        >
          <button
            className="absolute top-6 right-6 w-12 h-12 rounded-full glass-strong flex items-center justify-center text-white"
            onClick={() => setOpen(false)}
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="w-full max-w-5xl aspect-video rounded-2xl overflow-hidden glass-strong">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/aqz-KE-bpKQ?autoplay=1&rel=0&modestbranding=1"
              title="Showreel placeholder"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </section>
  );
}
