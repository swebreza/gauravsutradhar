import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PORTFOLIO, PORTFOLIO_CATEGORIES } from "../../mock";

export default function PortfolioPreview() {
  const [active, setActive] = useState("All");

  const items = useMemo(() => {
    const list = active === "All" ? PORTFOLIO : PORTFOLIO.filter((p) => p.category === active);
    return list.slice(0, 6);
  }, [active]);

  return (
    <section className="relative py-28 sm:py-36 max-w-7xl mx-auto px-6 sm:px-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
        <div className="max-w-2xl">
          <p className="font-mono-label text-[10px] text-[#9aaeff] mb-5">— Selected Work</p>
          <h2 className="font-display font-bold text-white text-4xl sm:text-6xl tracking-tight leading-[1.05]">
            Cinematic narratives<br />& brand visions.
          </h2>
        </div>
        <Link
          to="/works"
          className="glass rounded-full px-5 py-3 text-sm text-white hover:bg-white/10 transition-all inline-flex items-center gap-2 self-start lg:self-end shrink-0"
        >
          View all projects <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-4 mb-8">
        {PORTFOLIO_CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`whitespace-nowrap rounded-full px-4 py-2 text-[11px] font-mono-label transition-all ${
              active === cat
                ? "bg-white text-black"
                : "glass text-white/60 hover:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((p, i) => (
          <Link
            to={`/case-study/${p.id}`}
            key={p.id}
            className={`group relative overflow-hidden rounded-2xl glass aspect-[4/5] ${
              i === 0 ? "md:col-span-2 md:row-span-2 md:aspect-auto" : ""
            }`}
          >
            <img
              src={p.img}
              alt={p.title}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-[1.2s]"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-90" />
            <div className="absolute top-5 left-5 flex gap-2">
              <span className="text-[10px] font-mono-label glass-strong rounded-full px-3 py-1 text-white">
                {p.category}
              </span>
              <span className="text-[10px] font-mono-label text-white/55">{p.year}</span>
            </div>
            <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4">
              <div>
                <h3 className="font-display text-white text-xl sm:text-2xl font-bold leading-tight">
                  {p.title}
                </h3>
                <p className="text-white/55 text-sm mt-1 max-w-md">{p.description}</p>
              </div>
              <span className="w-10 h-10 rounded-full glass-strong flex items-center justify-center shrink-0 group-hover:bg-white group-hover:text-black transition-colors">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
