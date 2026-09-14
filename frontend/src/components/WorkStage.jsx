import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LIBRARY, getFeatured } from "../content/library";

/*
 * Selected work as a 3D ring of glass cards (after Active Theory's work page).
 * The section pins while you scroll; scroll position turns the ring so each
 * project arrives front and centre, while a soft particle stream rises behind.
 * Everything is CSS 3D transforms plus one small 2D canvas, updated in a single
 * animation loop that sleeps when the section is off screen.
 */

const STEP_DEG = 38; // angle between neighbouring cards on the ring
const SCROLL_PER_CARD = 0.6; // viewport heights of scrolling per project

const pad = (n) => String(n).padStart(2, "0");
const meta = (item) => [...new Set([item.client, item.category].filter(Boolean).flatMap((v) => v.split(" · ")))].join(" · ");
const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isDesktop = () => typeof window !== "undefined" && window.matchMedia("(min-width: 768px)").matches;

export default function WorkStage() {
  const items = useMemo(() => getFeatured(), []);
  const [mode] = useState(() => (reducedMotion() || !isDesktop() ? "simple" : "stage"));
  if (!items.length) return null;
  return mode === "stage" ? <Stage items={items} /> : <SimpleRow items={items} />;
}

function Stage({ items }) {
  const navigate = useNavigate();
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const cardRefs = useRef([]);
  const canvasRef = useRef(null);
  const [active, setActive] = useState(0);
  const count = items.length;

  const categories = useMemo(() => {
    const seen = new Map();
    items.forEach((it, i) => {
      if (!seen.has(it.category)) seen.set(it.category, { name: it.category, first: i, count: 0 });
      seen.get(it.category).count++;
    });
    return [...seen.values()];
  }, [items]);

  // Scroll the page so that project `index` sits at the centre of the ring
  const scrollToIndex = (index) => {
    const section = sectionRef.current;
    if (!section) return;
    const top = section.getBoundingClientRect().top + window.scrollY;
    const travel = section.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (travel * index) / Math.max(1, count - 1), behavior: "smooth" });
  };

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let frame = 0;
    let inView = false;
    let current = 0;
    let lastActive = -1;
    let velocity = 0;
    let particles = [];
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const palette = ["227,164,98", "216,106,138", "150,130,240", "111,195,201", "235,229,220"];
    const spawn = (anywhere) => {
      return {
        x: width / 2 + (Math.random() - 0.5) * width * 0.4,
        y: anywhere ? Math.random() * height : height + 20,
        r: 0.5 + Math.random() * 1.4,
        a: 0.12 + Math.random() * 0.4,
        vy: 0.25 + Math.random() * 0.7,
        drift: (Math.random() - 0.5) * 0.25,
        c: palette[(Math.random() * palette.length) | 0],
      };
    };

    const resize = () => {
      width = stage.clientWidth;
      height = stage.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = Array.from({ length: 110 }, () => spawn(true));
    };

    const targetProgress = () => {
      const rect = section.getBoundingClientRect();
      const travel = section.offsetHeight - window.innerHeight;
      const p = Math.min(1, Math.max(0, -rect.top / Math.max(1, travel)));
      return p * (count - 1);
    };

    const cardWidth = () => Math.min(640, Math.max(340, width * 0.42), height * 0.7);

    const layout = () => {
      const cw = cardWidth();
      const radius = cw * 1.2;
      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        const d = i - current;
        const ad = Math.abs(d);
        const angle = (d * STEP_DEG * Math.PI) / 180;
        const x = Math.sin(angle) * radius;
        const z = (Math.cos(angle) - 1) * radius - Math.min(ad, 2.6) * 160;
        const y = d * -14;
        const visible = ad < 2.6;
        el.style.visibility = visible ? "visible" : "hidden";
        if (!visible) return;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${(-d * STEP_DEG).toFixed(2)}deg) rotateZ(${(d * 1.2).toFixed(2)}deg)`;
        el.style.opacity = String(Math.max(0, Math.min(1, 1 - ad * 0.15 - Math.max(0, ad - 1.6) * 0.9)));
        el.style.zIndex = String(100 - Math.round(ad * 10));
        el.style.setProperty("--shade", String(Math.min(0.75, ad * 0.5)));
      });
    };

    const drawParticles = () => {
      ctx.clearRect(0, 0, width, height);
      const boost = 1 + Math.min(8, Math.abs(velocity) * 60);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y -= p.vy * boost;
        p.x += p.drift;
        if (p.y < -30) particles[i] = spawn(false);
        ctx.beginPath();
        ctx.fillStyle = `rgba(${p.c},${p.a})`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = () => {
      frame = 0;
      if (!inView) return;
      const target = targetProgress();
      const prev = current;
      current += (target - current) * 0.1;
      if (Math.abs(target - current) < 0.0005) current = target;
      velocity = current - prev;
      layout();
      drawParticles();
      const idx = Math.round(current);
      if (idx !== lastActive) {
        lastActive = idx;
        setActive(idx);
      }
      frame = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView && !frame) frame = requestAnimationFrame(tick);
    });
    io.observe(section);
    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(frame);
        frame = 0;
      } else if (inView && !frame) frame = requestAnimationFrame(tick);
    };
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("resize", resize);
    resize();
    current = targetProgress();
    layout();

    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", resize);
    };
  }, [count]);

  const current = items[active] || items[0];

  return (
    <section ref={sectionRef} className="relative mt-24 md:mt-32" style={{ height: `calc(100vh + ${(count - 1) * SCROLL_PER_CARD * 100}vh)` }} aria-label="Selected work">
      <div className="sticky top-0 h-screen overflow-hidden">
        <div ref={stageRef} className="work-stage absolute inset-0">
          <canvas ref={canvasRef} className="pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="work-ring absolute inset-0">
            {items.map((item, i) => (
              <button
                key={item.slug}
                ref={(el) => (cardRefs.current[i] = el)}
                type="button"
                className={`work-card ${i === active ? "is-active" : ""}`}
                onClick={() => (i === active ? navigate(`/library?watch=${item.slug}`) : scrollToIndex(i))}
                data-cursor={i === active ? (item.type === "video" ? "Play" : "View") : "Go"}
                data-cursor-media
                aria-label={i === active ? `Play ${item.title}` : `Go to ${item.title}`}
                tabIndex={Math.abs(i - active) <= 1 ? 0 : -1}
              >
                <span className="work-card-edge" aria-hidden="true" />
                <span className="work-card-face">
                  {item.cover && <img src={item.cover} alt="" loading={i < 3 ? "eager" : "lazy"} decoding="async" className="absolute inset-0 h-full w-full object-cover" />}
                  <span className="work-card-shade" />
                  <span className="work-play" aria-hidden="true">
                    <svg width="10" height="12" viewBox="0 0 14 16" fill="currentColor"><path d="M0 0l14 8-14 8z" /></svg>
                    {item.type === "video" ? "Play" : "View"}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Overlay: heading, category list, counter and current project */}
        <div className="pointer-events-none absolute inset-0 container-x flex flex-col justify-between pt-28 pb-10">
          <div className="flex items-start justify-between gap-8">
            <div>
              <p className="eyebrow mb-3">Selected work</p>
              <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.02] tracking-tight">
                Frames I’m <span className="italic text-dim">proud of.</span>
              </h2>
            </div>
            <p className="font-mono text-[12px] tracking-[0.14em] text-dim tabular-nums">
              <span className="text-paper">{pad(active + 1)}</span> / {pad(count)}
            </p>
          </div>

          <div className="relative flex min-h-[3.5rem] items-end justify-between gap-8">
            <nav className="pointer-events-auto hidden lg:block [@media(max-height:760px)]:!hidden" aria-label="Work categories">
              <p className="eyebrow mb-4">What are you looking for?</p>
              <ul className="space-y-1.5 text-[14px]">
                {categories.map((c) => {
                  const on = c.name === current.category;
                  return (
                    <li key={c.name}>
                      <button type="button" onClick={() => scrollToIndex(c.first)} className={`flex items-center gap-3 transition-colors duration-300 ${on ? "text-paper" : "text-faint hover:text-paper"}`}>
                        <span className={`h-px transition-all duration-500 ${on ? "w-6 bg-amber" : "w-3 bg-faint/50"}`} />
                        {c.name}
                        <sup className="font-mono text-[9px] text-faint">{c.count}</sup>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="pointer-events-auto absolute bottom-0 left-1/2 w-full max-w-xl -translate-x-1/2 text-center" aria-live="polite">
              <p className="font-serif text-[clamp(1.25rem,1.8vw,1.6rem)] leading-tight [text-wrap:balance]">{current.title}</p>
              <p className="mt-1 text-[14px] text-dim">{meta(current)}</p>
            </div>

            <div className="pointer-events-auto ml-auto hidden lg:flex flex-col items-end gap-3 text-[14px]">
              <div className="h-px w-40 bg-line overflow-hidden">
                <div className="h-full bg-amber transition-[width] duration-500" style={{ width: `${((active + 1) / count) * 100}%` }} />
              </div>
              <Link to="/library" className="link-u text-dim hover:text-paper">Full library ({LIBRARY.length}) →</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Phones and reduced motion: a swipeable row of the same glass cards. */
function SimpleRow({ items }) {
  return (
    <section className="mt-28 md:mt-40">
      <div className="container-x mb-8 flex items-end justify-between gap-6">
        <div>
          <p className="eyebrow mb-3">Selected work · {pad(items.length)}</p>
          <h2 className="font-serif text-[clamp(2.25rem,4.6vw,4rem)] leading-[1.02] tracking-tight">
            Frames I’m <span className="italic text-dim">proud of.</span>
          </h2>
        </div>
        <Link to="/library" className="link-u text-dim hover:text-paper text-[15px] shrink-0">Library →</Link>
      </div>
      <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-[clamp(20px,4vw,48px)] pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {items.map((item) => (
          <Link key={item.slug} to={`/library?watch=${item.slug}`} className="work-card-static snap-center shrink-0 w-[82vw] max-w-[520px]">
            <span className="work-card-face">
              {item.cover && <img src={item.cover} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />}
              <span className="work-card-shade" style={{ "--shade": 0.25 }} />
            </span>
            <span className="mt-3 block text-[14px] text-dim">{meta(item)}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
