import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { PROFILE } from "../content/site";
import { useTimecode } from "../lib/hooks";

/*
 * The director's monitor: the hero still seen through four working views —
 * camera, motion, AI and art direction. Each view is a thin CSS/SVG overlay;
 * the active tab's progress bar drives the rotation (its animationend moves
 * to the next view), so pausing is just pausing that animation.
 */

const MODES = [
  { id: "camera", label: "Camera", sub: "Cinematography & lighting" },
  { id: "motion", label: "Motion", sub: "Editing & motion graphics" },
  { id: "ai", label: "AI", sub: "AI video & prompt engineering" },
  { id: "art", label: "Art", sub: "Creative & art direction" },
];

const PROMPT =
  "cinematic portrait of a filmmaker at the desk, tungsten key light, red practical in the background, anamorphic 2.39:1, shallow depth of field, 35mm grain --style raw";

const PALETTE = [
  { hex: "#0E0B0B", name: "Shadow" },
  { hex: "#3A2E2A", name: "Umber" },
  { hex: "#C4865F", name: "Skin" },
  { hex: "#E2672A", name: "Tungsten" },
  { hex: "#D3232C", name: "Practical" },
];

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Hero() {
  const [mode, setMode] = useState(0);
  const [cycle, setCycle] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [inView, setInView] = useState(true);
  const [visible, setVisible] = useState(true);
  const monitorRef = useRef(null);
  const timecodeRef = useTimecode();
  const [first, ...rest] = PROFILE.name.split(" ");

  useEffect(() => {
    const el = monitorRef.current;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.2 });
    if (el) io.observe(el);
    const onVisibility = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const running = inView && visible && !hovering;
  const select = (i) => {
    setMode(i);
    setCycle((c) => c + 1);
  };
  const next = () => select((mode + 1) % MODES.length);

  return (
    <section className="pt-16 md:pt-20">
      <div
        ref={monitorRef}
        className="letterbox relative h-[clamp(300px,72vw,480px)] md:h-[clamp(440px,calc(100svh-380px),700px)] bg-ink-2 [--hud-bottom:56px] md:[--hud-bottom:112px]"
        data-cursor-media
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
        aria-hidden="true"
      >
        <img
          src={PROFILE.heroImage}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-[32%_42%] hero-drift"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,rgba(15,14,13,0.6)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-[68%] bg-gradient-to-t from-ink via-ink/80 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-ink/60 [mask-image:linear-gradient(to_top,black,transparent)]" />

        {/* Always-on monitor chrome */}
        <div className="hud absolute inset-0 z-[1] p-4 md:p-7">
          <div className="flex items-start justify-between">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-rec rec-blink" /> REC
              <span className="hidden sm:inline text-paper/50">· {MODES[mode].label.toUpperCase()} VIEW</span>
            </span>
            <span ref={timecodeRef} className="tabular-nums">00:00:00:00</span>
          </div>
        </div>

        <CameraView active={mode === 0} />
        <MotionView active={mode === 1} />
        <AIView active={mode === 2} />
        <ArtView active={mode === 3} />
      </div>

      {/* Craft selector with progress, overlapping the faded bottom of the monitor */}
      <div className="container-x relative z-10 -mt-14 md:-mt-28">
        <div className="grid grid-cols-4 gap-3 md:gap-6" role="tablist" aria-label="What I do">
          {MODES.map((m, i) => (
            <button
              key={m.id}
              type="button"
              role="tab"
              aria-selected={mode === i}
              onClick={() => select(i)}
              onMouseEnter={() => setHovering(true)}
              onMouseLeave={() => setHovering(false)}
              className="group flex flex-col items-stretch justify-start self-start pt-4 md:pt-5 text-left"
            >
              <span className="relative block h-px w-full bg-line overflow-hidden">
                {mode === i && (
                  <span
                    key={cycle}
                    className="hero-progress absolute inset-0 bg-amber"
                    style={{ animationPlayState: running ? "running" : "paused" }}
                    onAnimationEnd={next}
                  />
                )}
              </span>
              <span className="mt-3 flex items-baseline gap-2">
                <span className="font-mono text-[11px] text-faint">{String(i + 1).padStart(2, "0")}</span>
                <span className={`text-[15px] transition-colors duration-300 ${mode === i ? "text-paper" : "text-dim group-hover:text-paper"}`}>{m.label}</span>
              </span>
              <span className="mt-0.5 hidden md:block text-[13px] text-faint">{m.sub}</span>
            </button>
          ))}
        </div>

        {/* Title card */}
        <div className="mt-10 md:mt-12 grid gap-8 md:grid-cols-12 md:items-end">
          <h1 className="md:col-span-7 font-serif text-[clamp(3.4rem,7.2vw,6.75rem)] leading-[0.9] tracking-[-0.02em]">
            <span className="mask-line"><span style={{ "--d": "700ms" }}>{first}</span></span>
            <span className="mask-line"><span className="italic text-dim" style={{ "--d": "820ms" }}>{rest.join(" ")}</span></span>
          </h1>

          <div className="md:col-span-5 md:pb-3 fade-up" style={{ "--d": "1000ms" }}>
            <p className="font-serif text-[clamp(1.5rem,2.3vw,2rem)] leading-snug text-paper/90 max-w-md [text-wrap:balance]">{PROFILE.headline}</p>
            <p className="mt-4 text-[15px] leading-relaxed text-dim max-w-md">
              10+ years behind cine cameras and in the edit suite — now building campaigns with motion, AI and art direction at Accenture.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3 text-[15px]">
              <Link to="/library" className="group inline-flex items-center gap-3 border border-paper/30 px-5 py-2.5 text-paper transition-colors duration-500 hover:border-paper hover:bg-paper hover:text-ink">
                Explore the library
                <span className="transition-transform duration-500 ease-cine group-hover:translate-x-1" aria-hidden="true">→</span>
              </Link>
              <Link to="/experience" className="link-u text-dim hover:text-paper">Experience</Link>
            </div>
          </div>
        </div>

        <div className="mt-10 md:mt-12 flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-line pt-5 text-[13px] text-faint fade-up" style={{ "--d": "1150ms" }}>
          <span>{PROFILE.roles.join(" · ")}</span>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-amber" /> {PROFILE.availability} · {PROFILE.location}
          </span>
        </div>
      </div>
    </section>
  );
}

function View({ active, children, className = "" }) {
  return <div className={`hero-view hud absolute inset-x-0 top-0 bottom-[var(--hud-bottom)] z-[1] ${active ? "is-active" : ""} ${className}`}>{children}</div>;
}

/* 01 — Camera: thirds grid, autofocus on the subject, exposure readout, audio meters */
function CameraView({ active }) {
  return (
    <View active={active}>
      <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,black_60%,transparent)]">
        <span className="absolute inset-y-0 left-1/3 w-px bg-paper/15" />
        <span className="absolute inset-y-0 left-2/3 w-px bg-paper/15" />
        <span className="absolute inset-x-0 top-1/3 h-px bg-paper/15" />
        <span className="absolute inset-x-0 top-2/3 h-px bg-paper/15" />
      </div>
      <div className="hero-focus absolute left-[9%] top-[22%] md:left-[12.5%] md:top-[24%] h-16 w-16 md:h-28 md:w-28">
        <span className="absolute left-0 top-0 h-3 w-3 border-l border-t" />
        <span className="absolute right-0 top-0 h-3 w-3 border-r border-t" />
        <span className="absolute bottom-0 left-0 h-3 w-3 border-b border-l" />
        <span className="absolute bottom-0 right-0 h-3 w-3 border-b border-r" />
        <span className="absolute -top-5 left-0 whitespace-nowrap text-[10px]">AF · FACE</span>
      </div>
      <div className="absolute inset-x-4 bottom-4 md:inset-x-7 md:bottom-7 flex items-end justify-between gap-6">
        <p className="flex flex-wrap gap-x-5 gap-y-1">
          <span>ƒ/2.8</span><span>1/48</span><span>ISO 800</span><span className="hidden sm:inline">5600K</span><span className="hidden md:inline">ND 0.6</span><span className="hidden md:inline text-paper/50">S-LOG3 · 4K 23.98</span>
        </p>
        <div className="hidden sm:flex items-end gap-[3px] h-6" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="hero-meter w-[3px] h-full bg-paper/70 origin-bottom" style={{ "--d": `${i * 140}ms` }} />
          ))}
        </div>
      </div>
    </View>
  );
}

/* 02 — Motion: title-safe frame, easing curve and a keyframe timeline */
function MotionView({ active }) {
  const curve = "M0 80 C 40 80, 44 4, 150 4";
  return (
    <View active={active}>
      <div className="absolute inset-x-[9%] inset-y-[17%] border border-dashed border-paper/20">
        <span className="absolute left-3 top-2 text-[10px] text-paper/60">TITLE SAFE</span>
      </div>
      <div className="absolute right-4 top-12 md:right-7 md:top-16 hidden sm:block">
        <svg width="150" height="84" viewBox="0 0 150 84" className="overflow-visible">
          <line x1="0" y1="80" x2="150" y2="80" stroke="rgba(235,229,220,.25)" />
          <line x1="0" y1="0" x2="0" y2="80" stroke="rgba(235,229,220,.25)" />
          <path d={curve} fill="none" stroke="#e3a462" strokeWidth="1.5" className="hero-draw" />
          {active && (
            <circle r="3" fill="#ebe5dc">
              <animateMotion dur="2.6s" repeatCount="indefinite" path={curve} keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines="0.22 1 0.36 1" />
            </circle>
          )}
        </svg>
        <p className="mt-2 text-[10px] text-paper/60">EASE · CUBIC-BEZIER(.22, 1, .36, 1)</p>
      </div>
      <div className="absolute inset-x-4 bottom-4 md:inset-x-7 md:bottom-7">
        <div className="mb-2 flex justify-between text-[10px] text-paper/60">
          <span>COMP · TITLE_V07</span>
          <span>POSITION · SCALE · OPACITY</span>
        </div>
        <div className="relative h-5">
          <span className="absolute inset-x-0 top-1/2 h-px bg-paper/30" />
          {[8, 30, 52, 76, 94].map((x) => (
            <span key={x} className="absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-amber" style={{ left: `${x}%` }} />
          ))}
          <span className="hero-playhead absolute inset-0">
            <span className="absolute -top-1 bottom-[-4px] left-0 w-px bg-paper" />
          </span>
        </div>
      </div>
    </View>
  );
}

/* 03 — AI: generation grid, render scan and a prompt that writes itself */
function AIView({ active }) {
  return (
    <View active={active}>
      <div className="hero-dots absolute inset-0" />
      {/* Scan line fades out before the blend so it never reads as a seam */}
      <div className="absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,black_55%,transparent_92%)]">
        <div className="hero-scan absolute inset-0">
          <span className="absolute inset-x-0 bottom-0 h-px bg-amber/80 shadow-[0_0_24px_4px_rgba(227,164,98,0.35)]" />
        </div>
      </div>
      <p className="absolute right-4 top-12 md:right-7 md:top-16 hidden sm:block text-right text-[10px] leading-relaxed text-paper/70">
        MODEL · VIDEO-GEN<br />SEED 1142 · STEPS 30 · CFG 6.5
      </p>
      <div className="absolute inset-x-4 bottom-4 md:inset-x-7 md:bottom-7 md:right-auto md:max-w-[62%] bg-ink/75 backdrop-blur-sm border border-line px-4 py-3">
        <p className="text-[10px] text-paper/50 mb-1.5">PROMPT</p>
        <p className="font-mono text-[12px] md:text-[13px] leading-relaxed text-paper normal-case tracking-normal">
          <span className="text-amber">› </span>
          <TypedText text={PROMPT} active={active} />
        </p>
      </div>
    </View>
  );
}

/* 04 — Art direction: palette pulled from the frame and golden-section guides */
function ArtView({ active }) {
  return (
    <View active={active}>
      <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,black_60%,transparent)]">
        <span className="absolute inset-y-0 left-[38.2%] w-px bg-amber/30" />
        <span className="absolute inset-y-0 left-[61.8%] w-px bg-amber/30" />
        <span className="absolute inset-x-0 top-[38.2%] h-px bg-amber/30" />
        <span className="absolute inset-x-0 top-[61.8%] h-px bg-amber/30" />
      </div>
      <ul className="absolute right-4 top-12 md:right-7 md:top-16 space-y-1.5">
        {PALETTE.map((c, i) => (
          <li key={c.hex} className="hero-swatch flex items-center justify-end gap-3" style={{ "--d": `${150 + i * 90}ms` }}>
            <span className="hidden md:inline text-[10px] text-paper/70">{c.name.toUpperCase()} · {c.hex}</span>
            <span className="h-5 w-5 md:h-6 md:w-6 border border-paper/30" style={{ background: c.hex }} />
          </li>
        ))}
      </ul>
      <div className="absolute inset-x-4 bottom-4 md:inset-x-7 md:bottom-7 flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
        <p>LUT · TUNGSTEN NOIR 02</p>
        <p className="hidden sm:block text-paper/60">MOOD · WARM KEY / COOL FILL · GOLDEN SECTION</p>
      </div>
    </View>
  );
}

function TypedText({ text, active }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) {
      setCount(0);
      return undefined;
    }
    if (prefersReducedMotion()) {
      setCount(text.length);
      return undefined;
    }
    const id = setInterval(() => {
      setCount((c) => {
        if (c >= text.length) {
          clearInterval(id);
          return c;
        }
        return c + 1;
      });
    }, 26);
    return () => clearInterval(id);
  }, [active, text]);

  return (
    <>
      {text.slice(0, count)}
      <span className="hero-caret" />
    </>
  );
}
