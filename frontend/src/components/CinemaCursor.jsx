import React, { useEffect, useRef, useState } from "react";

/*
 * A pointer dot trailed by a cinema camera, which is trailed by a film reel,
 * joined by a short strip of film. Runs one requestAnimationFrame loop that
 * sleeps as soon as everything settles. Mouse-only; disabled on touch
 * devices and for visitors who prefer reduced motion.
 *
 * Hover hints: add data-cursor="View" (or any short label) to an element to
 * show a labelled ring; add data-cursor-media to switch the camera's REC light on.
 */

const CAMERA_OFFSET = { x: 16, y: 14 };
const REEL_OFFSET = { x: 2, y: 26 };
const CAMERA_EASE = 0.2;
const REEL_EASE = 0.12;

const canUseCursor = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(pointer: fine)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function CinemaCursor() {
  const [enabled, setEnabled] = useState(canUseCursor);
  const layerRef = useRef(null);
  const dotRef = useRef(null);
  const cameraRef = useRef(null);
  const reelRef = useRef(null);
  const reelSpinRef = useRef(null);
  const stripRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(fine.matches && !reduced.matches);
    fine.addEventListener("change", update);
    reduced.addEventListener("change", update);
    return () => {
      fine.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;

    const root = document.documentElement;
    const layer = layerRef.current;
    const mouse = { x: -100, y: -100 };
    const cam = { x: -100, y: -100, tilt: 0 };
    const reel = { x: -100, y: -100, angle: 0 };
    let frame = 0;
    let started = false;

    const place = (el, x, y, rotate = 0) => {
      el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${rotate}deg)`;
    };

    const tick = () => {
      const camTargetX = mouse.x + CAMERA_OFFSET.x;
      const camTargetY = mouse.y + CAMERA_OFFSET.y;
      const camDx = (camTargetX - cam.x) * CAMERA_EASE;
      const camDy = (camTargetY - cam.y) * CAMERA_EASE;
      cam.x += camDx;
      cam.y += camDy;
      // Camera leans into horizontal movement, like a handheld pan
      const tiltTarget = Math.max(-16, Math.min(16, camDx * 1.4));
      cam.tilt += (tiltTarget - cam.tilt) * 0.15;

      const reelTargetX = cam.x + REEL_OFFSET.x;
      const reelTargetY = cam.y + REEL_OFFSET.y;
      const reelDx = (reelTargetX - reel.x) * REEL_EASE;
      const reelDy = (reelTargetY - reel.y) * REEL_EASE;
      reel.x += reelDx;
      reel.y += reelDy;
      // Reel rolls with the distance it travels
      reel.angle += reelDx * 4 + reelDy * 1.5;

      place(cameraRef.current, cam.x - 17, cam.y - 12, cam.tilt);
      place(reelRef.current, reel.x - 11, reel.y - 11);
      reelSpinRef.current.style.transform = `rotate(${reel.angle}deg)`;

      // Film strip: from the camera body down to the reel hub, sagging with distance
      const sx = cam.x - 8;
      const sy = cam.y + 4;
      const ex = reel.x;
      const ey = reel.y;
      const dist = Math.hypot(ex - sx, ey - sy);
      const sag = 6 + dist * 0.25;
      const strip = stripRef.current;
      strip.setAttribute("d", `M${sx} ${sy} Q${(sx + ex) / 2} ${(sy + ey) / 2 + sag} ${ex} ${ey}`);
      strip.style.strokeDashoffset = `${-reel.angle * 0.15}`;

      const settled =
        Math.abs(camTargetX - cam.x) < 0.1 &&
        Math.abs(camTargetY - cam.y) < 0.1 &&
        Math.abs(reelTargetX - reel.x) < 0.1 &&
        Math.abs(reelTargetY - reel.y) < 0.1 &&
        Math.abs(cam.tilt) < 0.05;

      frame = settled ? 0 : requestAnimationFrame(tick);
    };

    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      place(dotRef.current, mouse.x, mouse.y);
      if (!started) {
        // Start the trail at the pointer instead of flying in from the corner
        started = true;
        cam.x = reel.x = mouse.x;
        cam.y = reel.y = mouse.y;
      }
      layer.classList.add("is-visible");
      wake();
    };

    const onOver = (e) => {
      const target = e.target instanceof Element ? e.target : null;
      const labelled = target?.closest("[data-cursor]");
      const interactive = target?.closest("a, button, [role='button'], summary, label");
      const media = target?.closest("[data-cursor-media]");
      const label = labelled?.getAttribute("data-cursor") || "";

      layer.classList.toggle("is-hover", Boolean(interactive));
      layer.classList.toggle("is-label", Boolean(label));
      layer.classList.toggle("is-media", Boolean(media));
      if (label) labelRef.current.textContent = label;
    };

    const onLeave = () => layer.classList.remove("is-visible");
    const onDown = () => layer.classList.add("is-down");
    const onUp = () => layer.classList.remove("is-down");

    root.classList.add("has-cine-cursor");
    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);

    return () => {
      cancelAnimationFrame(frame);
      root.classList.remove("has-cine-cursor");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div ref={layerRef} className="cc-layer" aria-hidden="true">
      <svg className="cc-el cc-strip" width="100%" height="100%" style={{ width: "100vw", height: "100vh" }}>
        <path
          ref={stripRef}
          fill="none"
          stroke="rgba(235,229,220,0.4)"
          strokeWidth="1.25"
          strokeDasharray="3 2.5"
          strokeLinecap="round"
        />
      </svg>

      <div ref={reelRef} className="cc-el cc-icon">
        <svg ref={reelSpinRef} width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
          <circle cx="12" cy="12" r="10.5" />
          <circle cx="12" cy="12" r="1.8" />
          <circle cx="12" cy="6" r="2.3" />
          <circle cx="17.7" cy="10.15" r="2.3" />
          <circle cx="15.53" cy="16.85" r="2.3" />
          <circle cx="8.47" cy="16.85" r="2.3" />
          <circle cx="6.3" cy="10.15" r="2.3" />
        </svg>
      </div>

      <div ref={cameraRef} className="cc-el cc-icon cc-camera">
        <svg width="34" height="24" viewBox="0 0 36 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round">
          <path d="M8 7V4.5h9V7" />
          <rect x="2.5" y="7" width="19" height="13" rx="2" />
          <path d="M21.5 10.5h4v6h-4" />
          <path d="M25.5 9 33 5.5v15L25.5 17z" />
          <circle className="cc-rec" cx="6.5" cy="11" r="1.7" stroke="none" />
        </svg>
      </div>

      <div ref={dotRef} className="cc-el">
        <div className="cc-dot-inner" />
        <div className="cc-ring">
          <span ref={labelRef} />
        </div>
      </div>
    </div>
  );
}
