import React, { useEffect, useState } from "react";
import { ArrowRight, Download, Play, Phone } from "lucide-react";
import { useMode } from "../../context/ModeContext";
import { PROFILE, HERO_HEADLINES } from "../../mock";
import { Button } from "../ui/button";
import { Link } from "react-router-dom";

export default function Hero() {
  const { isHiring } = useMode();
  const [headlineIndex, setHeadlineIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setHeadlineIndex((i) => (i + 1) % HERO_HEADLINES.length),
      3500
    );
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative min-h-[100vh] w-full flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src={PROFILE.heroBg}
          alt="Cinematic camera with dramatic lighting"
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[#050505]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(46,91,255,0.18)_0%,_transparent_60%)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 pt-32 pb-20 text-center">
        <div className="flex justify-center mb-7 animate-fade-up">
          <span className="glass rounded-full px-4 py-2 inline-flex items-center gap-2 text-[11px] font-mono-label text-white/70">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            {PROFILE.experience} · {isHiring ? "Open to roles" : "Open for retainers"}
          </span>
        </div>

        <h1 className="font-display font-extrabold text-white tracking-tight text-[44px] sm:text-[64px] md:text-[88px] lg:text-[104px] leading-[0.96] max-w-5xl mx-auto animate-fade-up">
          I create content
          <br className="hidden sm:block" />{" "}
          <span className="text-gradient-primary">that performs.</span>
        </h1>

        <div className="mt-7 h-7 sm:h-8 overflow-hidden relative max-w-2xl mx-auto">
          {HERO_HEADLINES.map((line, i) => (
            <p
              key={line}
              className={`absolute inset-0 text-white/65 text-[15px] sm:text-base font-body transition-all duration-700 ${
                i === headlineIndex
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
            >
              {line}
            </p>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-3 animate-fade-up">
          {isHiring ? (
            <>
              <a
                href={PROFILE.resumeUrl}
                className="group bg-white text-black font-bold text-sm px-7 py-4 rounded-full hover:scale-[1.02] transition-transform inline-flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </a>
              <Link
                to="/about"
                className="glass rounded-full px-7 py-4 text-white font-semibold text-sm hover:bg-white/10 transition-all inline-flex items-center gap-2"
              >
                Read about me
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={`mailto:${PROFILE.email}?subject=Full-time%20Opportunity"`}
                className="glass rounded-full px-7 py-4 text-white font-semibold text-sm hover:bg-white/10 transition-all inline-flex items-center gap-2"
              >
                Pitch a role
              </a>
            </>
          ) : (
            <>
              <Link
                to="/works"
                className="group bg-white text-black font-bold text-sm px-7 py-4 rounded-full hover:scale-[1.02] transition-transform inline-flex items-center gap-2"
              >
                <Play className="w-4 h-4 fill-black" />
                View Showreel
              </Link>
              <a
                href="#contact"
                className="bg-[#2e5bff] hover:bg-[#1f47e0] text-white font-bold text-sm px-7 py-4 rounded-full inline-flex items-center gap-2 shadow-[0_0_30px_-6px_rgba(46,91,255,0.7)] transition-colors"
              >
                Hire Me
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={`tel:${PROFILE.phonePrimary.replace(/\s/g, "")}`}
                className="glass rounded-full px-7 py-4 text-white font-semibold text-sm hover:bg-white/10 transition-all inline-flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                Book a Call
              </a>
            </>
          )}
        </div>

        <div className="mt-14 flex flex-wrap justify-center gap-x-8 gap-y-2 text-[11px] font-mono-label text-white/40">
          <span>Currently @ {PROFILE.currentCompany}</span>
          <span className="hidden sm:inline">•</span>
          <span>{PROFILE.location}</span>
          <span className="hidden sm:inline">•</span>
          <span>{PROFILE.experience}</span>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <span className="text-[10px] font-mono-label text-white">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
      </div>
    </section>
  );
}
