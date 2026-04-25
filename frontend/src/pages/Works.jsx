import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO, PORTFOLIO_CATEGORIES } from "../mock";

export default function Works() {
  const [active, setActive] = useState("All");
  const items = useMemo(
    () => (active === "All" ? PORTFOLIO : PORTFOLIO.filter((p) => p.category === active)),
    [active]
  );

  return (
    <main className="relative pt-32 sm:pt-40 pb-24">
      <section className="max-w-7xl mx-auto px-6 sm:px-8 mb-12">
        <div className="max-w-3xl">
          <p className="font-mono-label text-[10px] text-[#9aaeff] mb-5">— Selected Works</p>
          <h1 className="font-display font-extrabold text-white text-5xl sm:text-7xl tracking-tight leading-[1.0]">
            Cinematic narratives <br /><span className="text-gradient-primary">& brand visions.</span>
          </h1>
          <p className="text-white/55 mt-6 max-w-xl text-[15px] leading-relaxed">
            A curated collection of high-production visual storytelling — corporate strategy,
            avant-garde fashion and AI-augmented media.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 sm:px-8 mb-10">
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
          {PORTFOLIO_CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`whitespace-nowrap rounded-full px-5 py-2.5 text-[11px] font-mono-label transition-all ${
                active === c
                  ? "bg-white text-black"
                  : "glass text-white/55 hover:text-white"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {items.map((p, i) => {
            const big = i % 5 === 0;
            return (
              <Link
                key={p.id}
                to={`/case-study/${p.id}`}
                className={`group relative overflow-hidden rounded-3xl glass ${
                  big ? "md:col-span-8 h-[460px]" : "md:col-span-4 h-[460px]"
                }`}
              >
                <img
                  src={p.img}
                  alt={p.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-[1.2s]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-90" />
                <div className="absolute top-5 left-5 right-5 flex items-start justify-between gap-3">
                  <span className="text-[10px] font-mono-label glass-strong rounded-full px-3 py-1 text-white">
                    {p.category}
                  </span>
                  <span className="text-[10px] font-mono-label text-white/60 glass-strong rounded-full px-3 py-1">
                    {p.year}
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4">
                  <div>
                    <h3 className="font-display text-white text-2xl font-bold leading-tight">{p.title}</h3>
                    <p className="text-white/55 text-sm mt-1 max-w-md">{p.description}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {p.tags.map((t) => (
                        <span key={t} className="text-[9px] font-mono-label rounded-full border border-white/15 px-2.5 py-1 text-white/60">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <span className="w-10 h-10 rounded-full glass-strong flex items-center justify-center shrink-0 group-hover:bg-white group-hover:text-black transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
        {items.length === 0 && (
          <div className="glass rounded-3xl p-12 text-center text-white/55">
            No projects in this category yet.
          </div>
        )}
      </section>
    </main>
  );
}
