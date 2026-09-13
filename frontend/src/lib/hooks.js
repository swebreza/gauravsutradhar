import { useEffect, useRef } from "react";
import { PROFILE } from "../content/site";

export function useTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} — ${PROFILE.name}` : `${PROFILE.name} — Cinematographer & Visual Artist`;
  }, [title]);
}

/** Writes a running 24fps SMPTE-style timecode into a ref'd element without re-rendering. */
export function useTimecode() {
  const ref = useRef(null);
  useEffect(() => {
    const start = performance.now();
    const pad = (n) => String(n).padStart(2, "0");
    const render = () => {
      if (!ref.current) return;
      const t = (performance.now() - start) / 1000;
      const frames = Math.floor((t % 1) * 24);
      const s = Math.floor(t);
      ref.current.textContent = `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}:${pad(frames)}`;
    };
    render();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const id = setInterval(render, 1000 / 24);
    return () => clearInterval(id);
  }, []);
  return ref;
}
